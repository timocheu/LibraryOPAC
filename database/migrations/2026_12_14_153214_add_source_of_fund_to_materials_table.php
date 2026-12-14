<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('material_copies', 'source_of_fund')) {
            Schema::table('material_copies', function (Blueprint $table): void {
                $table->string('source_of_fund')->nullable()->after('status_id');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('material_copies', 'source_of_fund')) {
            Schema::table('material_copies', function (Blueprint $table): void {
                $table->dropColumn('source_of_fund');
            });
        }
    }
};
