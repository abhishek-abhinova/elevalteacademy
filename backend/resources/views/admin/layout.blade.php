<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>@yield('title', 'Dashboard') — ElevAIte Admin</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}">
</head>
<body>
<div class="shell">
    <aside class="sidebar">
        <div class="brand">
            <div class="brand-mark">EA</div>
            <div class="brand-text">ElevAIte<small>Admin Panel</small></div>
        </div>

        <div class="nav-label">Overview</div>
        <a href="{{ route('admin.dashboard') }}" class="nav-link {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}">
            Dashboard
        </a>

        <div class="nav-label">Content</div>
        <a href="{{ route('admin.courses.index') }}" class="nav-link {{ request()->routeIs('admin.courses.*') ? 'active' : '' }}">
            Courses <span class="nav-count">{{ \App\Models\Course::count() }}</span>
        </a>
        <a href="{{ route('admin.blogs.index') }}" class="nav-link {{ request()->routeIs('admin.blogs.*') ? 'active' : '' }}">
            Blog Posts <span class="nav-count">{{ \App\Models\Blog::count() }}</span>
        </a>

        <div class="nav-label">Leads</div>
        <a href="{{ route('admin.contacts.index') }}" class="nav-link {{ request()->routeIs('admin.contacts.*') ? 'active' : '' }}">
            Enquiries
            @php($newCount = \App\Models\Contact::where('status', 'new')->count())
            @if ($newCount)<span class="nav-count">{{ $newCount }} new</span>@endif
        </a>

        <div class="sidebar-footer">
            <div class="sidebar-user">
                Signed in as
                <strong>{{ auth()->user()?->name }}</strong>
                {{ auth()->user()?->email }}
            </div>
            <form method="POST" action="{{ route('admin.logout') }}">
                @csrf
                <button type="submit" class="btn btn-ghost btn-sm" style="width:100%; justify-content:center;">Log out</button>
            </form>
        </div>
    </aside>

    <div class="main">
        <header class="topbar">
            <div>
                <h1>@yield('heading', 'Dashboard')</h1>
                <p>@yield('subheading', 'ElevAIte Academy content management')</p>
            </div>
            <div>@yield('actions')</div>
        </header>

        <main class="content">
            @if (session('status'))
                <div class="alert alert-success">{{ session('status') }}</div>
            @endif
            @if ($errors->any())
                <div class="alert alert-error">
                    Please fix {{ $errors->count() }} {{ Str::plural('error', $errors->count()) }} below.
                </div>
            @endif

            @yield('content')
        </main>
    </div>
</div>
</body>
</html>
