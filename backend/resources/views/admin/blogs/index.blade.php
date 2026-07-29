@extends('admin.layout')

@section('title', 'Blog Posts')
@section('heading', 'Blog Posts')
@section('subheading', 'Articles shown on the website blog page')

@section('actions')
    <a href="{{ route('admin.blogs.create') }}" class="btn btn-primary">+ New Post</a>
@endsection

@section('content')
    <div class="toolbar">
        <form method="GET" action="{{ route('admin.blogs.index') }}">
            <input class="input" type="search" name="q" value="{{ request('q') }}" placeholder="Search posts…">
            <button class="btn btn-ghost" type="submit">Search</button>
            @if (request('q'))
                <a href="{{ route('admin.blogs.index') }}" class="btn btn-ghost">Clear</a>
            @endif
        </form>
    </div>

    <div class="card">
        @if ($blogs->isEmpty())
            <div class="empty">
                <h3>No posts found</h3>
                <p>Publish your first article to fill the blog section.</p>
                <a href="{{ route('admin.blogs.create') }}" class="btn btn-primary">+ New Post</a>
            </div>
        @else
            <div class="table-wrap">
                <table>
                    <thead>
                    <tr>
                        <th>Post</th><th>Category</th><th>Author</th>
                        <th>Published</th><th>Status</th><th style="text-align:right;">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach ($blogs as $blog)
                        <tr>
                            <td>
                                <div style="display:flex; align-items:center; gap:12px;">
                                    @if ($blog->image_url)
                                        <img class="thumb" src="{{ $blog->image_url }}" alt="">
                                    @else
                                        <div class="thumb"></div>
                                    @endif
                                    <div>
                                        <div class="cell-title">{{ Str::limit($blog->title, 60) }}</div>
                                        <div class="cell-sub">{{ $blog->read_time }}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="cell-sub">{{ $blog->category }}</td>
                            <td class="cell-sub">{{ $blog->author }}</td>
                            <td class="cell-sub">{{ optional($blog->published_at)->format('M j, Y') ?: '—' }}</td>
                            <td>
                                <form method="POST" action="{{ route('admin.blogs.toggle', $blog) }}">
                                    @csrf @method('PATCH')
                                    <button type="submit" class="badge {{ $blog->is_published ? 'badge-green' : 'badge-slate' }}"
                                            style="border:none; cursor:pointer; font-family:inherit;"
                                            title="Click to {{ $blog->is_published ? 'move to drafts' : 'publish' }}">
                                        {{ $blog->is_published ? 'Live' : 'Draft' }}
                                    </button>
                                </form>
                            </td>
                            <td>
                                <div class="row-actions">
                                    <a href="{{ route('admin.blogs.edit', $blog) }}" class="btn btn-ghost btn-sm">Edit</a>
                                    <form method="POST" action="{{ route('admin.blogs.destroy', $blog) }}"
                                          onsubmit="return confirm('Delete “{{ $blog->title }}”? This cannot be undone.');">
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

    <div class="pagination">{{ $blogs->links() }}</div>
@endsection
