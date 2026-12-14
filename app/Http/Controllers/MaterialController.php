<?php

namespace App\Http\Controllers;

use App\Actions\Materials\CreateMaterial;
use App\Actions\Materials\DeleteMaterial;
use App\Actions\Materials\UpdateMaterial;
use App\Http\Requests\StoreMaterialRequest;
use App\Http\Requests\UpdateMaterialRequest;
use App\Models\Author;
use App\Models\AuthorType;
use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCategory;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class MaterialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $typeParam = $request->query('type');
        $activeType = null;
        $typeId = null;

        if (is_string($typeParam) && trim($typeParam) !== '') {
            $typeParam = trim($typeParam);

            if (ctype_digit($typeParam)) {
                $typeId = (int) $typeParam;
                $activeType = MaterialType::query()->find($typeId, ['id', 'name']);
            } else {
                $activeType = MaterialType::query()
                    ->whereRaw('LOWER(name) = ?', [strtolower($typeParam)])
                    ->first(['id', 'name']);
                $typeId = $activeType?->id;
            }
        }

        $filters = [
            'search' => trim($request->string('search')->toString()),
            'type' => $typeId,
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
                        ->orWhere('issn', 'like', $search)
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
            'activeType' => $activeType?->only(['id', 'name']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request): Response
    {
        $typeParam = $request->query('type');
        $selectedType = null;

        if (is_string($typeParam) && trim($typeParam) !== '') {
            $typeParam = trim($typeParam);

            $selectedType = ctype_digit($typeParam)
                ? MaterialType::query()->find((int) $typeParam, ['id', 'name'])
                : MaterialType::query()
                    ->whereRaw('LOWER(name) = ?', [strtolower($typeParam)])
                    ->first(['id', 'name']);
        }

        return Inertia::render('materials/create', [
            'types' => MaterialType::query()->orderBy('name')->get(['id', 'name']),
            'categories' => MaterialCategory::query()->orderBy('name')->get(['id', 'name']),
            'locations' => Location::query()->orderBy('name')->get(['id', 'name']),
            'statuses' => MaterialStatus::query()->orderBy('name')->get(['id', 'name']),
            'selectedType' => $selectedType?->only(['id', 'name']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreMaterialRequest $request, CreateMaterial $createMaterial): RedirectResponse
    {
        $createMaterial->handle($request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Material added.'),
        ]);

        return to_route('materials.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Material $material): Response
    {
        $material->load([
            'materialType',
            'category',
            'educationalLevels',
            'authors',
            'copies' => fn (HasMany $query) => $query
                ->with(['location', 'status'])
                ->orderBy('id'),
        ]);

        $authorRoleId = AuthorType::where('name', 'Author')->value('id');
        $editorRoleId = AuthorType::where('name', 'Editor')->value('id');

        $authors = $material->authors
            ->filter(fn (Author $author): bool => $author->pivot->author_type_id === $authorRoleId)
            ->map(fn (Author $author): array => [
                'name' => $author->name,
                'type' => $author->type,
            ])
            ->values()
            ->all();

        $editor = $material->authors
            ->first(fn (Author $author): bool => $author->pivot->author_type_id === $editorRoleId)
            ?->name;

        return Inertia::render('materials/show', [
            'material' => [
                'id' => $material->id,
                'title' => $material->title,
                'description' => $material->description,
                'subject' => $material->subject,
                'source_of_fund' => $material->source_of_fund,
                'type' => $material->materialType?->name,
                'category' => $material->category?->name,
                'authors' => $authors,
                'editor' => $editor,
                'edition' => $material->edition,
                'year_published' => $material->year_published,
                'publishing_company' => $material->publishing_company,
                'place_of_publication' => $material->place_of_publication,
                'series' => $material->series,
                'isbn' => $material->isbn,
                'issn' => $material->issn,
                'issue_number' => $material->issue_number,
                'volume_number' => $material->volume_number,
                'summary' => $material->summary,
                'page_count' => $material->page_count,
                'picture_url' => $material->file_path
                    ? Storage::disk('public')->url($material->file_path)
                    : null,
                'programs' => $material->educationalLevels->pluck('name')->values()->all(),
                'copies' => $material->copies
                    ->map(fn ($copy): array => [
                        'id' => $copy->id,
                        'accession_no' => $copy->accession_no,
                        'call_no' => $copy->call_no,
                        'location' => $copy->location?->name,
                        'status' => $copy->status?->name,
                        'is_borrowable' => $copy->is_borrowable,
                    ])
                    ->values()
                    ->all(),
            ],
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Material $material): Response
    {
        $material->load([
            'authors',
            'copies' => fn (HasMany $query) => $query->orderBy('id'),
        ]);

        $authorRoleId = AuthorType::where('name', 'Author')->value('id');
        $editorRoleId = AuthorType::where('name', 'Editor')->value('id');

        $authors = $material->authors
            ->filter(fn (Author $author): bool => $author->pivot->author_type_id === $authorRoleId)
            ->map(fn (Author $author): array => [
                'name' => $author->name,
                'type' => $author->type,
            ])
            ->values()
            ->all();

        $editor = $material->authors
            ->first(fn (Author $author): bool => $author->pivot->author_type_id === $editorRoleId)
            ?->name;

        $copy = $material->copies->first();

        return Inertia::render('materials/edit', [
            'material' => [
                'id' => $material->id,
                'material_type_id' => $material->material_type_id,
                'category_id' => $material->category_id,
                'title' => $material->title,
                'description' => $material->description,
                'authors' => $authors,
                'editor' => $editor,
                'edition' => $material->edition,
                'year_published' => $material->year_published,
                'publishing_company' => $material->publishing_company,
                'place_of_publication' => $material->place_of_publication,
                'series' => $material->series,
                'subject' => $material->subject,
                'source_of_fund' => $material->source_of_fund,
                'isbn' => $material->isbn,
                'issn' => $material->issn,
                'issue_number' => $material->issue_number,
                'volume_number' => $material->volume_number,
                'summary' => $material->summary,
                'page_count' => $material->page_count,
                'picture_url' => $material->file_path
                    ? Storage::disk('public')->url($material->file_path)
                    : null,
                'copy' => $copy ? [
                    'id' => $copy->id,
                    'accession_no' => $copy->accession_no,
                    'call_no' => $copy->call_no,
                    'location_id' => $copy->location_id,
                    'status_id' => $copy->status_id,
                    'is_borrowable' => $copy->is_borrowable,
                ] : null,
            ],
            'types' => MaterialType::query()->orderBy('name')->get(['id', 'name']),
            'categories' => MaterialCategory::query()->orderBy('name')->get(['id', 'name']),
            'locations' => Location::query()->orderBy('name')->get(['id', 'name']),
            'statuses' => MaterialStatus::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateMaterialRequest $request, Material $material, UpdateMaterial $updateMaterial): RedirectResponse
    {
        $updateMaterial->handle($material, $request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Material updated.'),
        ]);

        return to_route('materials.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Material $material, DeleteMaterial $deleteMaterial): RedirectResponse
    {
        $deleteMaterial->handle($material);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Material deleted.'),
        ]);

        return to_route('materials.index');
    }
}
