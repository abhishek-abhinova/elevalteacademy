@extends('admin.layout')

@section('title', 'Dashboard')
@section('heading', 'Dashboard')
@section('subheading', 'Everything happening across the academy site')

@section('actions')
    <a href="{{ route('admin.courses.create') }}" class="btn btn-primary">+ Add Course</a>
@endsection

@section('content')
    <div class="grid grid-4" style="margin-bottom:22px;">
        <div class="card stat">
            <div class="stat-label">Courses</div>
            <div class="stat-value">{{ $stats['courses'] }}</div>
            <div class="stat-sub">{{ $stats['publishedCourses'] }} live on the site</div>
            <div class="stat-accent"></div>
        </div>
        <div class="card stat">
            <div class="stat-label">Blog Posts</div>
            <div class="stat-value">{{ $stats['blogs'] }}</div>
            <div class="stat-sub">{{ $stats['publishedBlogs'] }} published</div>
            <div class="stat-accent green"></div>
        </div>
        <div class="card stat">
            <div class="stat-label">Total Enquiries</div>
            <div class="stat-value">{{ $stats['contacts'] }}</div>
            <div class="stat-sub">from the contact form</div>
            <div class="stat-accent amber"></div>
        </div>
        <div class="card stat">
            <div class="stat-label">Needs Follow-up</div>
            <div class="stat-value">{{ $stats['newContacts'] }}</div>
            <div class="stat-sub">unanswered enquiries</div>
            <div class="stat-accent amber"></div>
        </div>
    </div>

    <div class="grid grid-2">
        <div class="card">
            <div class="card-head">
                <h2>Latest Enquiries</h2>
                <a href="{{ route('admin.contacts.index') }}" class="btn btn-ghost btn-sm">View all</a>
            </div>
            @if ($recentContacts->isEmpty())
                <div class="empty"><h3>No enquiries yet</h3><p class="mb-0">Submissions from the website contact form land here.</p></div>
            @else
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>Name</th><th>Course</th><th>Status</th><th>When</th></tr></thead>
                        <tbody>
                        @foreach ($recentContacts as $contact)
                            <tr>
                                <td>
                                    <a href="{{ route('admin.contacts.show', $contact) }}" class="cell-title">{{ $contact->name }}</a>
                                    <div class="cell-sub">{{ $contact->phone }}</div>
                                </td>
                                <td class="cell-sub">{{ $contact->course ?: '—' }}</td>
                                <td>
                                    <span class="badge {{ ['new' => 'badge-amber', 'contacted' => 'badge-blue', 'closed' => 'badge-green'][$contact->status] ?? 'badge-slate' }}">
                                        {{ ucfirst($contact->status) }}
                                    </span>
                                </td>
                                <td class="cell-sub">{{ $contact->created_at->diffForHumans(short: true) }}</td>
                            </tr>
                        @endforeach
                        </tbody>
                    </table>
                </div>
            @endif
        </div>

        <div class="card">
            <div class="card-head">
                <h2>Recent Blog Posts</h2>
                <a href="{{ route('admin.blogs.create') }}" class="btn btn-ghost btn-sm">+ New post</a>
            </div>
            @if ($recentBlogs->isEmpty())
                <div class="empty"><h3>No posts yet</h3><p class="mb-0">Write your first article to fill the blog page.</p></div>
            @else
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>Title</th><th>Category</th><th>Status</th></tr></thead>
                        <tbody>
                        @foreach ($recentBlogs as $blog)
                            <tr>
                                <td>
                                    <a href="{{ route('admin.blogs.edit', $blog) }}" class="cell-title">{{ Str::limit($blog->title, 46) }}</a>
                                    <div class="cell-sub">{{ $blog->author }}</div>
                                </td>
                                <td class="cell-sub">{{ $blog->category }}</td>
                                <td>
                                    <span class="badge {{ $blog->is_published ? 'badge-green' : 'badge-slate' }}">
                                        {{ $blog->is_published ? 'Live' : 'Draft' }}
                                    </span>
                                </td>
                            </tr>
                        @endforeach
                        </tbody>
                    </table>
                </div>
            @endif
        </div>
    </div>
@endsection
