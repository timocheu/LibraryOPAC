<?php

namespace App\Actions\Materials;

use App\Models\Material;
use App\Models\MaterialStatus;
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
                'publication_month' => $data['publication_month'] ?? null,
                'publishing_company' => $data['publishing_company'] ?? null,
                'place_of_publication' => $data['place_of_publication'] ?? null,
                'series' => $data['series'] ?? null,
                'subject' => $data['subject'] ?? null,
                'source_of_fund' => $data['source_of_fund'] ?? null,
                'isbn' => $data['isbn'] ?? null,
                'issn' => $data['issn'] ?? null,
                'issue_number' => $data['issue_number'] ?? null,
                'volume_number' => $data['volume_number'] ?? null,
                'summary' => $data['summary'] ?? null,
                'abstract' => $data['abstract'] ?? null,
                'notes' => $data['notes'] ?? null,
                'page_count' => $data['page_count'] ?? null,
                'page_size' => $data['page_size'] ?? null,
                'dimensions' => $data['dimensions'] ?? null,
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
                'status_id' => $data['status_id'],
                'source_of_fund' => $data['source_of_fund'],
                'is_borrowable' => $this->isBorrowable((int) $data['status_id']),
            ];

            if ($copy) {
                $copy->update($copyData);
            } else {
                $material->copies()->create($copyData);
            }

            $this->syncMaterialAuthors->handle(
                $material,
                $data['authors'] ?? [],
                $data['editor'] ?? null,
            );

            return $material->refresh();
        });
    }

    private function isBorrowable(int $statusId): bool
    {
        $status = MaterialStatus::query()->whereKey($statusId)->value('name');

        return strtolower((string) $status) === 'available';
    }
}
