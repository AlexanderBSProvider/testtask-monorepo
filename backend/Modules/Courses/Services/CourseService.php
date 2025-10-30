<?php

namespace Modules\Courses\Services;

use Modules\Courses\Repositories\CourseRepository;
use Modules\Courses\Models\Course;

class CourseService
{
    private CourseRepository $repo;

    public function __construct(CourseRepository $repo)
    {
        $this->repo = $repo;
    }

    public function create(array $data): Course
    {
        return $this->repo->create($data);
    }

    public function getById($id): Course
    {
        return $this->repo->find($id);
    }

    public function update($id, array $data): Course
    {
        return $this->repo->update($id, $data);
    }
}
