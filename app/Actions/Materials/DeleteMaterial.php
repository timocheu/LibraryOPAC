<?php

namespace App\Actions\Materials;

use App\Models\Material;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class DeleteMaterial
{
    /**
     * Delete a material and its related records.
     */
    public function handle(Material $material): void
    {
        $filePath = $material->file_path;

        DB::transaction(fn () => $material->delete());

        if ($filePath) {
            Storage::disk('public')->delete($filePath);
        }
    }
}
