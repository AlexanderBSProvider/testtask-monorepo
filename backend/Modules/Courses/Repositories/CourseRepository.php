<?php

namespace Modules\Courses\Repositories;

use Modules\Courses\Models\Course;

class CourseRepository
{
    public function create(array $data): Course
    {
        return Course::create($data);
    }

    public function find($id): Course
    {
        return Course::findOrFail($id);
    }

    public function update($id, array $data): Course
    {
        $course = Course::findOrFail($id);
        $course->update($data);
        return $course;
    }
}
