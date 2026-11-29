<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(MaterialLookupSeeder::class);

        // User::factory(10)->create();

        User::updateOrCreate(
            ['email' => 'test@gmail.com'],
            ['name' => 'Test User', 'password' => bcrypt('abc123')],
        );
    }
}
