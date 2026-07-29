@extends('admin.layout')

@section('title', 'Courses')
@section('heading', 'Courses')
@section('subheading', 'Add, edit and publish the programs shown on the website')

@section('actions')
    <a href="{{ route('admin.courses.create') }}" class="btn btn-primary">+ Add Course</a>
@endsection

@section('content')
    <div class="toolbar">
        <form method="GET" action="{{ route('admin.courses.index') }}">
            <input class="input" type="search" name="q" value="{{ request('q') }}" placeholder="Search by title or category…">
            <button class="btn btn-ghost" type="submit">Search</button>
            @if (request('q'))
                <a href="{{ route('admin.courses.index') }}" class="btn btn-ghost">Clear</a>
            @endif
        </form>
    </div>

    <div class="card">
        @if ($courses->isEmpty())
            <div class="empty">
                <h3>No courses found</h3>
                <p>Add your first course to have it appear on the site instantly.</p>
                <a href="{{ route('admin.courses.create') }}" class="btn btn-primary">+ Add Course</a>
            </div>
        @else
            <div class="table-wrap">
                <table>
                    <thead>
                    <tr>
                        <th>Course</th><th>Category</th><th>Duration</th><th>Level</th>
                        <th>Status</th><th style="text-align:right;">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach ($courses as $course)
                        <tr>
                            <td>
                                <div style="display:flex; align-items:center; gap:12px;">
                                    @if ($course->image_url)
                                        <img class="thumb" src="{{ $course->image_url }}" alt="">
                                    @else
                                        <div class="thumb"></div>
                                    @endif
                                    <div>
                                        <div class="cell-title">{{ $course->title }}</div>
                                        <div class="cell-sub">
                                            {{ count($course->skills ?? []) }} skills
                                            @if ($course->badge) · <span class="badge badge-amber">{{ $course->badge }}</span>@endif
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td class="cell-sub">{{ $course->category }}</td>
                            <td class="cell-sub">{{ $course->duration }}</td>
                            <td><span class="badge badge-blue">{{ $course->level }}</span></td>
                            <td>
                                <form method="POST" action="{{ route('admin.courses.toggle', $course) }}">
                                    @csrf @method('PATCH')
                                    <button type="submit" class="badge {{ $course->is_published ? 'badge-green' : 'badge-slate' }}"
                                            style="border:none; cursor:pointer; font-family:inherit;"
                                            title="Click to {{ $course->is_published ? 'unpublish' : 'publish' }}">
                                        {{ $course->is_published ? 'Live' : 'Hidden' }}
                                    </button>
                                </form>
                            </td>
                            <td>
                                <div class="row-actions">
                                    <a href="{{ route('admin.courses.edit', $course) }}" class="btn btn-ghost btn-sm">Edit</a>
                                    <form method="POST" action="{{ route('admin.courses.destroy', $course) }}"
                                          onsubmit="return confirm('Delete “{{ $course->title }}”? This cannot be undone.');">
                                        @csrf @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </div>

    <div class="pagination">{{ $courses->links() }}</div>
@endsection
