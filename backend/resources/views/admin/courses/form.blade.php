@extends('admin.layout')

@php($editing = $course->exists)

@section('title', $editing ? 'Edit Course' : 'Add Course')
@section('heading', $editing ? 'Edit Course' : 'Add a New Course')
@section('subheading', $editing ? $course->title : 'Published courses appear on the website immediately')

@section('actions')
    <a href="{{ route('admin.courses.index') }}" class="btn btn-ghost">← Back to courses</a>
@endsection

@section('content')
    <form method="POST"
          action="{{ $editing ? route('admin.courses.update', $course) : route('admin.courses.store') }}"
          enctype="multipart/form-data">
        @csrf
        @if ($editing) @method('PUT') @endif

        <div class="grid" style="grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr); align-items:start;">

            <div class="card card-pad">
                <h2 style="font-size:15px; margin-bottom:18px;">Course details</h2>

                <div class="field">
                    <label for="title">Course title *</label>
                    <input id="title" class="input" name="title" value="{{ old('title', $course->title) }}"
                           placeholder="e.g. Artificial Intelligence &amp; Machine Learning" required>
                    @error('title') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field-row">
                    <div class="field">
                        <label for="category">Category *</label>
                        <input id="category" class="input" name="category" list="course-categories"
                               value="{{ old('category', $course->category) }}" placeholder="e.g. AI & ML" required>
                        <datalist id="course-categories">
                            @foreach (\App\Models\Course::query()->distinct()->pluck('category') as $cat)
                                <option value="{{ $cat }}">
                            @endforeach
                        </datalist>
                        @error('category') <div class="error">{{ $message }}</div> @enderror
                    </div>

                    <div class="field">
                        <label for="duration">Duration *</label>
                        <input id="duration" class="input" name="duration" value="{{ old('duration', $course->duration) }}"
                               placeholder="e.g. 6 Months" required>
                        @error('duration') <div class="error">{{ $message }}</div> @enderror
                    </div>

                    <div class="field">
                        <label for="level">Level *</label>
                        <select id="level" class="select" name="level" required>
                            @foreach (['Beginner', 'Intermediate', 'Advanced'] as $lvl)
                                <option value="{{ $lvl }}" @selected(old('level', $course->level) === $lvl)>{{ $lvl }}</option>
                            @endforeach
                        </select>
                        @error('level') <div class="error">{{ $message }}</div> @enderror
                    </div>
                </div>

                <div class="field">
                    <label for="skills">Skills covered</label>
                    <input id="skills" class="input" name="skills"
                           value="{{ old('skills', implode(', ', $course->skills ?? [])) }}"
                           placeholder="Python, TensorFlow, NLP, Computer Vision">
                    <div class="hint">Comma-separated. The first four show as tags on the course card.</div>
                    @error('skills') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="description">Description</label>
                    <textarea id="description" class="textarea" name="description" rows="6"
                              placeholder="What the program covers, who it is for, outcomes…">{{ old('description', $course->description) }}</textarea>
                    @error('description') <div class="error">{{ $message }}</div> @enderror
                </div>
            </div>

            <div style="display:grid; gap:18px;">
                <div class="card card-pad">
                    <h2 style="font-size:15px; margin-bottom:18px;">Publishing</h2>

                    <div class="field">
                        <label class="check">
                            <input type="checkbox" name="is_published" value="1"
                                   @checked(old('is_published', $course->is_published ?? true))>
                            Publish on the website
                        </label>
                    </div>

                    <div class="field">
                        <label for="badge">Badge</label>
                        <input id="badge" class="input" name="badge" value="{{ old('badge', $course->badge) }}"
                               placeholder="Most Popular / Trending / New">
                        <div class="hint">Leave blank for no badge.</div>
                    </div>

                    <div class="field-row">
                        <div class="field">
                            <label for="price">Price (₹)</label>
                            <input id="price" class="input" type="number" step="0.01" min="0" name="price"
                                   value="{{ old('price', $course->price) }}" placeholder="Optional">
                        </div>
                        <div class="field">
                            <label for="sort_order">Sort order</label>
                            <input id="sort_order" class="input" type="number" min="0" name="sort_order"
                                   value="{{ old('sort_order', $course->sort_order ?? 0) }}">
                            <div class="hint">Lower shows first.</div>
                        </div>
                    </div>

                    <div class="field mb-0">
                        <label for="color">Card gradient</label>
                        <select id="color" class="select" name="color">
                            @foreach ([
                                'from-blue-600 to-cyan-500' => 'Blue → Cyan',
                                'from-purple-600 to-blue-500' => 'Purple → Blue',
                                'from-cyan-500 to-teal-500' => 'Cyan → Teal',
                                'from-orange-500 to-pink-500' => 'Orange → Pink',
                                'from-red-500 to-orange-500' => 'Red → Orange',
                                'from-green-500 to-cyan-500' => 'Green → Cyan',
                            ] as $value => $label)
                                <option value="{{ $value }}" @selected(old('color', $course->color) === $value)>{{ $label }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="card card-pad">
                    <h2 style="font-size:15px; margin-bottom:18px;">Cover image</h2>

                    @if ($course->image_url)
                        <img class="thumb-lg" src="{{ $course->image_url }}" alt="" style="margin-bottom:14px;">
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
                               value="{{ old('image_url', Str::startsWith($course->image ?? '', 'http') ? $course->image : '') }}"
                               placeholder="https://images.unsplash.com/…">
                        @error('image_url') <div class="error">{{ $message }}</div> @enderror
                    </div>
                </div>
            </div>
        </div>

        <div style="margin-top:22px; display:flex; gap:10px;">
            <button type="submit" class="btn btn-primary">{{ $editing ? 'Save changes' : 'Add course' }}</button>
            <a href="{{ route('admin.courses.index') }}" class="btn btn-ghost">Cancel</a>
        </div>
    </form>
@endsection
