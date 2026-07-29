<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    /** GET /api/courses */
    public function index(Request $request): JsonResponse
    {
        $courses = Course::published()
            ->when($request->filled('category'), fn ($q) => $q->where('category', $request->string('category')))
            ->when($request->filled('search'), function ($q) use ($request) {
                $term = '%'.$request->string('search').'%';
                $q->where(fn ($w) => $w->where('title', 'like', $term)->orWhere('category', 'like', $term));
            })
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'data' => $courses->map->toApiArray()->values(),
            'categories' => $courses->pluck('category')->unique()->sort()->values(),
        ]);
    }

    /** GET /api/courses/{slug} */
    public function show(string $slug): JsonResponse
    {
        $course = Course::published()
            ->where(fn ($q) => $q->where('slug', $slug)->orWhere('id', $slug))
            ->firstOrFail();

        return response()->json(['data' => $course->toApiArray()]);
    }
}
