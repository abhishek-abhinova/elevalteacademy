<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    /** GET /api/blogs */
    public function index(Request $request): JsonResponse
    {
        $blogs = Blog::published()
            ->when($request->filled('category'), fn ($q) => $q->where('category', $request->string('category')))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit((int) $request->integer('limit', 50) ?: 50)
            ->get();

        return response()->json([
            'data' => $blogs->map->toApiArray()->values(),
            'categories' => $blogs->pluck('category')->unique()->sort()->values(),
        ]);
    }

    /** GET /api/blogs/{slug} */
    public function show(string $slug): JsonResponse
    {
        $blog = Blog::published()
            ->where(fn ($q) => $q->where('slug', $slug)->orWhere('id', $slug))
            ->firstOrFail();

        return response()->json(['data' => $blog->toApiArray(withContent: true)]);
    }
}
