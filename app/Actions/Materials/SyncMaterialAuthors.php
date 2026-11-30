<?php

namespace App\Actions\Materials;

use App\Models\Author;
use App\Models\AuthorType;
use App\Models\Material;

class SyncMaterialAuthors
{
    /**
     * Replace the author and editor relationships for a material.
     *
     * @param  array<int, array{type: string, name: string}>  $authors
     */
    public function handle(Material $material, array $authors, ?string $editor = null): void
    {
        $material->authors()->detach();

        $authorRoleId = $this->authorTypeId('Author');

        foreach ($authors as $authorData) {
            $author = Author::firstOrCreate([
                'name' => $authorData['name'],
                'type' => $authorData['type'],
            ]);

            $material->authors()->attach($author->id, [
                'author_type_id' => $authorRoleId,
            ]);
        }

        if ($editor !== null && $editor !== '') {
            $editorAuthor = Author::firstOrCreate([
                'name' => $editor,
                'type' => 'Personal',
            ]);

            $material->authors()->attach($editorAuthor->id, [
                'author_type_id' => $this->authorTypeId('Editor'),
            ]);
        }
    }

    /**
     * Resolve a seeded author role id, creating it when missing.
     */
    private function authorTypeId(string $name): int
    {
        return AuthorType::firstOrCreate(['name' => $name])->id;
    }
}
