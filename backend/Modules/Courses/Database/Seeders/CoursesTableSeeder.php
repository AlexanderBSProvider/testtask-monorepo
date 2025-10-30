<?php

namespace Modules\Courses\Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CoursesTableSeeder extends Seeder
{
    public function run()
    {
        // Insert a sample course referencing category_id = 1 (seeded by CategoriesTableSeeder)
        DB::table('courses')->insertOrIgnore([
            [
                'title' => 'Intro to Testing',
                'description' => 'Sample seeded course',
                'price' => 0,
                'status' => 'draft',
                'category_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
