<?php

namespace App\Actions\Materials;

use App\Models\Material;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class CreateMaterial
{
    public function __construct(private SyncMaterialAuthors $syncMaterialAuthors) {}

    /**
     * Create a material with its inventory copy and author relationships.
     *
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data): Material
    {
        return DB::transaction(function () use ($data): Material {
            $picture = $data['picture'] ?? null;

            $material = Material::create([
                'material_type_id' => $data['material_type_id'],
                'category_id' => $data['category_id'],
                'title' => $data['title'],
                'description' => $data['description'] ?? null,
                'edition' => $data['edition'] ?? null,
                'year_published' => $data['year_published'] ?? null,
                'publishing_company' => $data['publishing_company'] ?? null,
                'place_of_publication' => $data['place_of_publication'] ?? null,
                'series' => $data['series'] ?? null,
                'subject' => $data['subject'] ?? null,
                'isbn' => $data['isbn'] ?? null,
                'page_count' => $data['page_count'] ?? null,
                'file_path' => $picture instanceof UploadedFile
                    ? $picture->store('materials', 'public')
                    : null,
            ]);

            $material->copies()->create([
                'accession_no' => $data['accession_no'],
                'call_no' => $data['call_no'],
                'location_id' => $data['location_id'],
                'shelf_no' => $data['shelf_no'] ?? null,
                'status_id' => $data['status_id'],
                'is_borrowable' => $data['is_borrowable'],
            ]);

            $this->syncMaterialAuthors->handle(
                $material,
                $data['authors'],
                $data['editor'] ?? null,
            );

            return $material;
        });
    }
}
