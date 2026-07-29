<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Course extends Model
{
    protected $fillable = [
        'title', 'slug', 'category', 'duration', 'level', 'image',
        'skills', 'color', 'badge', 'description', 'price',
        'is_published', 'sort_order',
    ];

    protected $casts = [
        'skills' => 'array',
        'is_published' => 'boolean',
        'price' => 'decimal:2',
    ];

    protected static function booted(): void
    {
        static::saving(function (Course $course) {
            if (blank($course->slug)) {
                $course->slug = static::uniqueSlug($course->title, $course->id);
            }
        });
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'course';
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
    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->title,
            'category' => $this->category,
            'duration' => $this->duration,
            'level' => $this->level,
            'image' => $this->image_url,
            'skills' => $this->skills ?? [],
            'color' => $this->color,
            'badge' => $this->badge ?? '',
            'description' => $this->description,
            'price' => $this->price,
        ];
    }

    public function getImageUrlAttribute(): ?string
    {
        return media_url($this->image);
    }
}
