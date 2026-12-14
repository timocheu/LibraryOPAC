<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('material_categories', function (Blueprint $table): void {
            $table->foreignId('material_type_id')->nullable()->after('id')->constrained('material_types')->cascadeOnDelete();
        });

        $bookId = DB::table('material_types')->where('name', 'Book')->value('id');
        $periodicalId = DB::table('material_types')->where('name', 'Periodical Reference')->value('id');
        $researchId = DB::table('material_types')->where('name', 'Research')->value('id');

        if ($bookId) {
            DB::table('material_categories')
                ->whereIn('name', ['Fiction', 'Non-Fiction', 'Reference', 'Textbook', 'Periodical'])
                ->whereNull('material_type_id')
                ->update(['material_type_id' => $bookId]);
        }

        if ($periodicalId) {
            foreach (['Magazine', 'Newspapers', 'Journals'] as $name) {
                DB::table('material_categories')->updateOrInsert(
                    ['name' => $name],
                    ['material_type_id' => $periodicalId, 'created_at' => now(), 'updated_at' => now()],
                );
            }
        }

        if ($researchId) {
            foreach (['Thesis', 'Capstone', 'Dissertation', 'Research Paper'] as $name) {
                DB::table('material_categories')->updateOrInsert(
                    ['name' => $name],
                    ['material_type_id' => $researchId, 'created_at' => now(), 'updated_at' => now()],
                );
            }
        }

        if ($bookId) {
            DB::table('material_categories')->whereNull('material_type_id')->update(['material_type_id' => $bookId]);
        }

        Schema::table('material_categories', function (Blueprint $table): void {
            $table->dropUnique(['name']);
            $table->unique(['material_type_id', 'name']);
        });
    }

    public function down(): void
    {
        Schema::table('material_categories', function (Blueprint $table): void {
            $table->dropUnique(['material_type_id', 'name']);
            $table->dropConstrainedForeignId('material_type_id');
            $table->unique('name');
        });
    }
};
