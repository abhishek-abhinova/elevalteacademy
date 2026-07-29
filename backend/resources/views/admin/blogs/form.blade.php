@extends('admin.layout')

@php($editing = $blog->exists)

@section('title', $editing ? 'Edit Post' : 'New Post')
@section('heading', $editing ? 'Edit Post' : 'Write a New Post')
@section('subheading', $editing ? $blog->title : 'Published posts appear on the website blog page')

@section('actions')
    <a href="{{ route('admin.blogs.index') }}" class="btn btn-ghost">← Back to posts</a>
@endsection

@section('content')
    <form method="POST"
          action="{{ $editing ? route('admin.blogs.update', $blog) : route('admin.blogs.store') }}"
          enctype="multipart/form-data">
        @csrf
        @if ($editing) @method('PUT') @endif

        <div class="grid" style="grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr); align-items:start;">

            <div class="card card-pad">
                <h2 style="font-size:15px; margin-bottom:18px;">Article</h2>

                <div class="field">
                    <label for="title">Title *</label>
                    <input id="title" class="input" name="title" value="{{ old('title', $blog->title) }}"
                           placeholder="e.g. Top 10 AI Skills That Will Define Careers in 2026" required>
                    @error('title') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field-row">
                    <div class="field">
                        <label for="category">Category *</label>
                        <input id="category" class="input" name="category" list="blog-categories"
                               value="{{ old('category', $blog->category) }}" placeholder="e.g. Artificial Intelligence" required>
                        <datalist id="blog-categories">
                            @foreach (\App\Models\Blog::query()->distinct()->pluck('category') as $cat)
                                <option value="{{ $cat }}">
                            @endforeach
                        </datalist>
                        @error('category') <div class="error">{{ $message }}</div> @enderror
                    </div>

                    <div class="field">
                        <label for="author">Author *</label>
                        <input id="author" class="input" name="author"
                               value="{{ old('author', $blog->author ?? auth()->user()->name) }}" required>
                        @error('author') <div class="error">{{ $message }}</div> @enderror
                    </div>

                    <div class="field">
                        <label for="read_time">Read time</label>
                        <input id="read_time" class="input" name="read_time"
                               value="{{ old('read_time', $blog->read_time) }}" placeholder="5 min read">
                    </div>
                </div>

                <div class="field">
                    <label for="excerpt">Excerpt</label>
                    <textarea id="excerpt" class="textarea" name="excerpt" rows="3"
                              placeholder="A short summary shown on the blog cards…">{{ old('excerpt', $blog->excerpt) }}</textarea>
                    @error('excerpt') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field mb-0">
                    <label for="content">Content</label>
                    <textarea id="content" class="textarea" name="content" rows="16"
                              placeholder="Full article body…">{{ old('content', $blog->content) }}</textarea>
                    @error('content') <div class="error">{{ $message }}</div> @enderror
                </div>
            </div>

            <div style="display:grid; gap:18px;">
                <div class="card card-pad">
                    <h2 style="font-size:15px; margin-bottom:18px;">Publishing</h2>

                    <div class="field">
                        <label class="check">
                            <input type="checkbox" name="is_published" value="1"
                                   @checked(old('is_published', $blog->is_published ?? true))>
                            Publish on the website
                        </label>
                    </div>

                    <div class="field mb-0">
                        <label for="published_at">Publish date</label>
                        <input id="published_at" class="input" type="date" name="published_at"
                               value="{{ old('published_at', optional($blog->published_at)->format('Y-m-d')) }}">
                        <div class="hint">Leave blank to use today's date.</div>
                        @error('published_at') <div class="error">{{ $message }}</div> @enderror
                    </div>
                </div>

                <div class="card card-pad">
                    <h2 style="font-size:15px; margin-bottom:18px;">Cover image</h2>

                    @if ($blog->image_url)
                        <img class="thumb-lg" src="{{ $blog->image_url }}" alt="" style="margin-bottom:14px;">
                    @endif

                    <div class="field">
                        <label for="image_file">Upload an image</label>
                        <input id="image_file" class="input" type="file" name="image_file" accept="image/*">
                        <div class="hint">JPG/PNG/WebP, up to 4 MB.</div>
                        @error('image_file') <div class="error">{{ $message }}</div> @enderror
                    </div>

                    <div class="field mb-0">
                        <label for="image_url">…or paste an image URL</label>
                        <input id="image_url" class="input" name="image_url"
                               value="{{ old('image_url', Str::startsWith($blog->image ?? '', 'http') ? $blog->image : '') }}"
                               placeholder="https://images.unsplash.com/…">
                        @error('image_url') <div class="error">{{ $message }}</div> @enderror
                    </div>
                </div>
            </div>
        </div>

        <div style="margin-top:22px; display:flex; gap:10px;">
            <button type="submit" class="btn btn-primary">{{ $editing ? 'Save changes' : 'Publish post' }}</button>
            <a href="{{ route('admin.blogs.index') }}" class="btn btn-ghost">Cancel</a>
        </div>
    </form>
@endsection
