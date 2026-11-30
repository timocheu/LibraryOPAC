<?php

namespace App\Http\Controllers;

use App\Models\Material;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MaterialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search' => trim($request->string('search')->toString()),
            'type' => $request->integer('type') ?: null,
            'status' => $request->integer('status') ?: null,
        ];

        $materials = Material::query()
            ->with([
                'materialType:id,name',
                'authors:id,name',
                'copies' => fn (HasMany $query) => $query
                    ->with('status:id,name')
                    ->orderBy('id'),
            ])
            ->when($filters['search'] !== '', function (Builder $query) use ($filters): void {
                $search = '%'.$filters['search'].'%';

                $query->where(function (Builder $query) use ($search): void {
                    $query
                        ->where('title', 'like', $search)
                        ->orWhere('isbn', 'like', $search)
                        ->orWhereHas('authors', fn (Builder $query) => $query->where('name', 'like', $search));
                });
            })
            ->when($filters['type'], fn (Builder $query, int $type) => $query->where('material_type_id', $type))
            ->when($filters['status'], fn (Builder $query, int $status) => $query->whereHas(
                'copies',
                fn (Builder $query) => $query->where('status_id', $status),
            ))
            ->orderBy('title')
            ->orderBy('id')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Material $material): array => [
                'id' => $material->id,
                'title' => $material->title,
                'authors' => $material->authors->pluck('name')->values()->all(),
                'year_published' => $material->year_published,
                'type' => $material->materialType?->name,
                'call_no' => $material->copies->first()?->call_no,
                'status' => $material->copies->first()?->status?->name,
                'copies_count' => $material->copies->count(),
            ]);

        return Inertia::render('materials/index', [
            'materials' => $materials,
            'types' => MaterialType::query()->orderBy('name')->get(['id', 'name']),
            'statuses' => MaterialStatus::query()->orderBy('name')->get(['id', 'name']),
            'filters' => $filters,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('materials/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
