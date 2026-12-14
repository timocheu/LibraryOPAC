<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('material_copies', function (Blueprint $table): void {
            $table->dropColumn('shelf_no');
        });
    }

    public function down(): void
    {
        Schema::table('material_copies', function (Blueprint $table): void {
            $table->string('shelf_no')->nullable()->after('location_id');
        });
    }
};
