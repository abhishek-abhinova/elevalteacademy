<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Contact;
use App\Models\Course;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function __invoke(): View
    {
        return view('admin.dashboard', [
            'stats' => [
                'courses' => Course::count(),
                'publishedCourses' => Course::published()->count(),
                'blogs' => Blog::count(),
                'publishedBlogs' => Blog::published()->count(),
                'contacts' => Contact::count(),
                'newContacts' => Contact::where('status', 'new')->count(),
            ],
            'recentContacts' => Contact::latest()->limit(6)->get(),
            'recentBlogs' => Blog::latest()->limit(5)->get(),
        ]);
    }
}
