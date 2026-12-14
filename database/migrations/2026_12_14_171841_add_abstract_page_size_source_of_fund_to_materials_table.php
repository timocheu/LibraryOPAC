<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('materials', function (Blueprint $table): void {
            if (! Schema::hasColumn('materials', 'page_size')) {
                $table->string('page_size')->nullable()->after('page_count');
            }

            if (! Schema::hasColumn('materials', 'source_of_fund')) {
                $table->string('source_of_fund')->nullable()->after('subject');
            }

            if (! Schema::hasColumn('materials', 'abstract')) {
                $table->text('abstract')->nullable()->after('summary');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('materials', function (Blueprint $table): void {
            $columns = array_values(array_filter([
                Schema::hasColumn('materials', 'abstract') ? 'abstract' : null,
                Schema::hasColumn('materials', 'source_of_fund') ? 'source_of_fund' : null,
                Schema::hasColumn('materials', 'page_size') ? 'page_size' : null,
            ]));

            if ($columns !== []) {
                $table->dropColumn($columns);
            }
        });
    }
};
