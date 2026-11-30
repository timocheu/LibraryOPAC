<?php

namespace App\Http\Requests;

use App\Models\Material;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

class UpdateMaterialRequest extends StoreMaterialRequest
{
    /**
     * Get the uniqueness rule for the accession number, ignoring the current copy.
     */
    protected function accessionNoRule(): Unique
    {
        $material = $this->route('material');

        $copyId = $material instanceof Material
            ? $material->copies()->orderBy('id')->value('id')
            : null;

        return Rule::unique('material_copies', 'accession_no')->ignore($copyId);
    }
}
