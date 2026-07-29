<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Admin Login — ElevAIte Academy</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}">
</head>
<body>
<div class="login-wrap">
    <div class="login-card">
        <div class="login-brand"><div class="brand-mark">EA</div></div>
        <h1>ElevAIte Admin</h1>
        <p class="sub">Sign in to manage courses, blog posts and enquiries.</p>

        @if ($errors->any())
            <div class="alert alert-error">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('admin.login') }}">
            @csrf
            <div class="field">
                <label for="email">Email address</label>
                <input id="email" class="input" type="email" name="email"
                       value="{{ old('email') }}" required autofocus autocomplete="username">
            </div>

            <div class="field">
                <label for="password">Password</label>
                <input id="password" class="input" type="password" name="password"
                       required autocomplete="current-password">
            </div>

            <div class="field">
                <label class="check">
                    <input type="checkbox" name="remember" value="1"> Keep me signed in
                </label>
            </div>

            <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">Sign in</button>
        </form>

        @if (app()->environment('local'))
            <div class="login-hint">
                Seeded account — <strong>admin@elevaiteacademy.in</strong> / <strong>password</strong>
            </div>
        @endif
    </div>
</div>
</body>
</html>
