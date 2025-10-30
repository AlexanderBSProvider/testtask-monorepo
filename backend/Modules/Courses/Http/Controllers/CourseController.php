<?php

namespace Modules\Courses\Http\Controllers;

use App\Http\Controllers\Controller;
use Modules\Courses\Http\Requests\StoreCourseRequest;
use Modules\Courses\Http\Requests\UpdateCourseRequest;
use Modules\Courses\Services\CourseService;
use Illuminate\Http\JsonResponse;

class CourseController extends Controller
{
    private CourseService $service;

    public function __construct(CourseService $service)
    {
        $this->service = $service;
    }

    public function store(StoreCourseRequest $request): JsonResponse
    {
        $course = $this->service->create($request->validated());
        return response()->json($course, 201);
    }

    public function show($id): JsonResponse
    {
        $course = $this->service->getById($id);
        return response()->json($course);
    }

    public function update(UpdateCourseRequest $request, $id): JsonResponse
    {
        $course = $this->service->update($id, $request->validated());
        return response()->json($course);
    }
}
