<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class CourseController extends Controller
{
    public function index(Request $request): View
    {
        $courses = Course::query()
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = '%'.$request->string('q').'%';
                $q->where(fn ($w) => $w->where('title', 'like', $term)->orWhere('category', 'like', $term));
            })
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return view('admin.courses.index', compact('courses'));
    }

    public function create(): View
    {
        return view('admin.courses.form', ['course' => new Course(['level' => 'Beginner', 'is_published' => true])]);
    }

    public function store(Request $request): RedirectResponse
    {
        $course = Course::create($this->validated($request));

        return redirect()->route('admin.courses.index')
            ->with('status', "Course \"{$course->title}\" was added.");
    }

    public function edit(Course $course): View
    {
        return view('admin.courses.form', compact('course'));
    }

    public function update(Request $request, Course $course): RedirectResponse
    {
        $course->update($this->validated($request, $course));

        return redirect()->route('admin.courses.index')
            ->with('status', "Course \"{$course->title}\" was updated.");
    }

    public function destroy(Course $course): RedirectResponse
    {
        $title = $course->title;
        $this->deleteUploadedImage($course->image);
        $course->delete();

        return redirect()->route('admin.courses.index')
            ->with('status', "Course \"{$title}\" was deleted.");
    }

    public function toggle(Course $course): RedirectResponse
    {
        $course->update(['is_published' => ! $course->is_published]);

        return back()->with('status', $course->is_published
            ? "\"{$course->title}\" is now live."
            : "\"{$course->title}\" was unpublished.");
    }

    private function validated(Request $request, ?Course $course = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:190'],
            'category' => ['required', 'string', 'max:100'],
            'duration' => ['required', 'string', 'max:50'],
            'level' => ['required', 'in:Beginner,Intermediate,Advanced'],
            'skills' => ['nullable', 'string', 'max:500'],
            'color' => ['nullable', 'string', 'max:100'],
            'badge' => ['nullable', 'string', 'max:50'],
            'description' => ['nullable', 'string', 'max:5000'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'image_url' => ['nullable', 'url', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
        ]);

        $skills = collect(explode(',', (string) ($data['skills'] ?? '')))
            ->map(fn ($s) => trim($s))
            ->filter()
            ->values()
            ->all();

        return [
            'title' => $data['title'],
            'category' => $data['category'],
            'duration' => $data['duration'],
            'level' => $data['level'],
            'skills' => $skills,
            'color' => $data['color'] ?: 'from-blue-600 to-cyan-500',
            'badge' => $data['badge'] ?? null,
            'description' => $data['description'] ?? null,
            'price' => $data['price'] ?? null,
            'sort_order' => $data['sort_order'] ?? 0,
            'is_published' => $request->boolean('is_published'),
            'image' => $this->resolveImage($request, $course),
        ];
    }

    private function resolveImage(Request $request, ?Course $course): ?string
    {
        if ($request->hasFile('image_file')) {
            $this->deleteUploadedImage($course?->image);

            return $request->file('image_file')->store('courses', 'public');
        }

        if ($request->filled('image_url')) {
            return $request->input('image_url');
        }

        return $course?->image;
    }

    private function deleteUploadedImage(?string $path): void
    {
        if (filled($path) && ! str_starts_with($path, 'http')) {
            Storage::disk('public')->delete($path);
        }
    }
}
