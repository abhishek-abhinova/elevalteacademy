<?php

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

if (! function_exists('media_url')) {
    /**
     * Resolve a stored image reference to a public URL.
     * Accepts either a full external URL (e.g. an Unsplash link) or a
     * path on the "public" disk written by an admin upload.
     */
    function media_url(?string $path): ?string
    {
        if (blank($path)) {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://', '//', 'data:'])) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }
}
