<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class BlogController extends Controller
{
    public function index(Request $request): View
    {
        $blogs = Blog::query()
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = '%'.$request->string('q').'%';
                $q->where(fn ($w) => $w->where('title', 'like', $term)->orWhere('category', 'like', $term));
            })
            ->latest('id')
            ->paginate(12)
            ->withQueryString();

        return view('admin.blogs.index', compact('blogs'));
    }

    public function create(): View
    {
        return view('admin.blogs.form', ['blog' => new Blog(['is_published' => true, 'read_time' => '5 min read'])]);
    }

    public function store(Request $request): RedirectResponse
    {
        $blog = Blog::create($this->validated($request));

        return redirect()->route('admin.blogs.index')
            ->with('status', "Post \"{$blog->title}\" was published.");
    }

    public function edit(Blog $blog): View
    {
        return view('admin.blogs.form', compact('blog'));
    }

    public function update(Request $request, Blog $blog): RedirectResponse
    {
        $blog->update($this->validated($request, $blog));

        return redirect()->route('admin.blogs.index')
            ->with('status', "Post \"{$blog->title}\" was updated.");
    }

    public function destroy(Blog $blog): RedirectResponse
    {
        $title = $blog->title;
        $this->deleteUploadedImage($blog->image);
        $blog->delete();

        return redirect()->route('admin.blogs.index')
            ->with('status', "Post \"{$title}\" was deleted.");
    }

    public function toggle(Blog $blog): RedirectResponse
    {
        $blog->update(['is_published' => ! $blog->is_published]);

        return back()->with('status', $blog->is_published
            ? "\"{$blog->title}\" is now live."
            : "\"{$blog->title}\" was moved to drafts.");
    }

    private function validated(Request $request, ?Blog $blog = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:190'],
            'category' => ['required', 'string', 'max:100'],
            'author' => ['required', 'string', 'max:100'],
            'read_time' => ['nullable', 'string', 'max:30'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['nullable', 'string'],
            'published_at' => ['nullable', 'date'],
            'image_url' => ['nullable', 'url', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
        ]);

        return [
            'title' => $data['title'],
            'category' => $data['category'],
            'author' => $data['author'],
            'read_time' => $data['read_time'] ?: '5 min read',
            'excerpt' => $data['excerpt'] ?? null,
            'content' => $data['content'] ?? null,
            'published_at' => $data['published_at'] ?? $blog?->published_at,
            'is_published' => $request->boolean('is_published'),
            'image' => $this->resolveImage($request, $blog),
        ];
    }

    private function resolveImage(Request $request, ?Blog $blog): ?string
    {
        if ($request->hasFile('image_file')) {
            $this->deleteUploadedImage($blog?->image);

            return $request->file('image_file')->store('blogs', 'public');
        }

        if ($request->filled('image_url')) {
            return $request->input('image_url');
        }

        return $blog?->image;
    }

    private function deleteUploadedImage(?string $path): void
    {
        if (filled($path) && ! str_starts_with($path, 'http')) {
            Storage::disk('public')->delete($path);
        }
    }
}
