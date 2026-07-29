<?php

namespace Database\Seeders;

use App\Models\Blog;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class BlogSeeder extends Seeder
{
    /** Mirrors the original src/data/data.js blog list. */
    public function run(): void
    {
        $posts = [
            [
                'title' => 'Top 10 AI Skills That Will Define Careers in 2025',
                'category' => 'Artificial Intelligence',
                'read_time' => '5 min read',
                'author' => 'Dr. Arjun Mehta',
                'image' => 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
                'published_at' => Carbon::parse('2025-01-15'),
                'excerpt' => 'Discover the most in-demand AI skills that top companies are hiring for and how to build them effectively.',
            ],
            [
                'title' => 'How Generative AI is Reshaping the Job Market',
                'category' => 'Generative AI',
                'read_time' => '7 min read',
                'author' => 'Priya Krishnan',
                'image' => 'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=600&q=80',
                'published_at' => Carbon::parse('2025-01-10'),
                'excerpt' => 'An in-depth analysis of how GenAI tools are creating new roles while transforming existing ones across industries.',
            ],
            [
                'title' => 'Cloud Computing Career Path: From Beginner to Architect',
                'category' => 'Cloud Computing',
                'read_time' => '6 min read',
                'author' => 'Vikram Singh',
                'image' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
                'published_at' => Carbon::parse('2025-01-05'),
                'excerpt' => 'A complete roadmap for building a successful cloud computing career with the right certifications and skills.',
            ],
        ];

        foreach ($posts as $post) {
            Blog::updateOrCreate(
                ['slug' => Str::slug($post['title'])],
                $post + [
                    'is_published' => true,
                    'content' => $post['excerpt']."\n\nFull article content can be edited from the admin panel.",
                ]
            );
        }
    }
}
