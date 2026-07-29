<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Blog extends Model
{
    protected $fillable = [
        'title', 'slug', 'category', 'author', 'read_time',
        'image', 'excerpt', 'content', 'is_published', 'published_at',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::saving(function (Blog $blog) {
            if (blank($blog->slug)) {
                $blog->slug = static::uniqueSlug($blog->title, $blog->id);
            }
            if ($blog->is_published && blank($blog->published_at)) {
                $blog->published_at = now();
            }
        });
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'post';
        $slug = $base;
        $i = 2;

        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->whereKeyNot($ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    /** Shape sent to the React frontend — matches src/data/data.js. */
    public function toApiArray(bool $withContent = false): array
    {
        $data = [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->title,
            'category' => $this->category,
            'author' => $this->author,
            'readTime' => $this->read_time,
            'image' => $this->image_url,
            'excerpt' => $this->excerpt,
            'date' => optional($this->published_at ?? $this->created_at)->format('M j, Y'),
        ];

        if ($withContent) {
            $data['content'] = $this->content;
        }

        return $data;
    }

    public function getImageUrlAttribute(): ?string
    {
        return media_url($this->image);
    }
}
