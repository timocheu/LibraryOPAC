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
        $this->call(MaterialSeeder::class);

        // User::factory(10)->create();

        User::updateOrCreate(
            ['email' => 'test@gmail.com'],
            [
                'user_id' => 'ADMIN-0001',
                'name' => 'Test User',
                'password' => bcrypt('test123'),
                'role' => 'admin',
                'status' => 'active',
                'email_verified_at' => now(),
            ],
        );
    }
}
