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
     * @param  array<int, array{name: string, type?: string|null}>  $authors
     */
    public function handle(Material $material, array $authors, ?string $editor = null): void
    {
        $material->authors()->detach();

        $authorRoleId = $this->authorTypeId('Author');

        foreach ($authors as $authorData) {
            $name = trim((string) ($authorData['name'] ?? ''));

            if ($name === '') {
                continue;
            }

            $type = trim((string) ($authorData['type'] ?? 'Personal'));
            $type = in_array($type, ['Personal', 'Corporate'], true) ? $type : 'Personal';

            $author = Author::query()->firstOrCreate([
                'name' => $name,
                'type' => $type,
            ]);

            $material->authors()->attach($author->id, [
                'author_type_id' => $authorRoleId,
            ]);
        }

        if ($editor !== null && $editor !== '') {
            $editorAuthor = Author::query()->firstOrCreate([
                'name' => $editor,
                'type' => 'Personal',
            ]);

            $material->authors()->attach($editorAuthor->id, [
                'author_type_id' => $this->authorTypeId('Editor'),
            ]);
        }
    }

    /**
     * Resolve a seeded author role id, creating it
     * if the lookup table is missing the role.
     */
    private function authorTypeId(string $name): int
    {
        $authorType = AuthorType::query()->firstOrCreate(['name' => $name]);

        return $authorType->id;
    }
}
