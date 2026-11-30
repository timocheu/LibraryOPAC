<?php

namespace App\Actions\Materials;

use App\Models\Material;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class UpdateMaterial
{
    public function __construct(private SyncMaterialAuthors $syncMaterialAuthors) {}

    /**
     * Update a material, its primary copy, and its author relationships.
     *
     * @param  array<string, mixed>  $data
     */
    public function handle(Material $material, array $data): Material
    {
        return DB::transaction(function () use ($material, $data): Material {
            $materialData = [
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
            ];

            $picture = $data['picture'] ?? null;

            if ($picture instanceof UploadedFile) {
                if ($material->file_path) {
                    Storage::disk('public')->delete($material->file_path);
                }

                $materialData['file_path'] = $picture->store('materials', 'public');
            }

            $material->update($materialData);

            $copy = $material->copies()->orderBy('id')->first();

            $copyData = [
                'accession_no' => $data['accession_no'],
                'call_no' => $data['call_no'],
                'location_id' => $data['location_id'],
                'shelf_no' => $data['shelf_no'] ?? null,
                'status_id' => $data['status_id'],
                'is_borrowable' => $data['is_borrowable'],
            ];

            if ($copy) {
                $copy->update($copyData);
            } else {
                $material->copies()->create($copyData);
            }

            $this->syncMaterialAuthors->handle(
                $material,
                $data['authors'],
                $data['editor'] ?? null,
            );

            return $material->refresh();
        });
    }
}
