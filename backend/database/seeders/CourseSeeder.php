<?php

namespace Database\Seeders;

use App\Models\Course;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CourseSeeder extends Seeder
{
    /** Mirrors the original src/data/data.js course list. */
    public function run(): void
    {
        $courses = [
            [
                'title' => 'Artificial Intelligence & Machine Learning',
                'category' => 'AI & ML',
                'duration' => '6 Months',
                'level' => 'Intermediate',
                'image' => 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
                'skills' => ['Python', 'TensorFlow', 'Neural Networks', 'NLP', 'Computer Vision'],
                'color' => 'from-blue-600 to-cyan-500',
                'badge' => 'Most Popular',
            ],
            [
                'title' => 'Data Science & Analytics',
                'category' => 'Data Science',
                'duration' => '5 Months',
                'level' => 'Beginner',
                'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
                'skills' => ['Python', 'SQL', 'Power BI', 'Statistics', 'Tableau'],
                'color' => 'from-purple-600 to-blue-500',
                'badge' => 'Trending',
            ],
            [
                'title' => 'Cloud Computing (AWS & Azure)',
                'category' => 'Cloud',
                'duration' => '4 Months',
                'level' => 'Intermediate',
                'image' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
                'skills' => ['AWS', 'Azure', 'DevOps', 'Docker', 'Kubernetes'],
                'color' => 'from-cyan-500 to-teal-500',
                'badge' => 'High Demand',
            ],
            [
                'title' => 'Generative AI & Prompt Engineering',
                'category' => 'Generative AI',
                'duration' => '3 Months',
                'level' => 'Beginner',
                'image' => 'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=600&q=80',
                'skills' => ['ChatGPT', 'LangChain', 'RAG', 'Fine-tuning', 'LLMs'],
                'color' => 'from-orange-500 to-pink-500',
                'badge' => 'New',
            ],
            [
                'title' => 'Cyber Security & Ethical Hacking',
                'category' => 'Cyber Security',
                'duration' => '5 Months',
                'level' => 'Advanced',
                'image' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
                'skills' => ['Penetration Testing', 'SIEM', 'SOC', 'Kali Linux', 'CISSP'],
                'color' => 'from-red-500 to-orange-500',
                'badge' => null,
            ],
            [
                'title' => 'Business Analytics & Strategy',
                'category' => 'Business Analytics',
                'duration' => '4 Months',
                'level' => 'Intermediate',
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
                'skills' => ['Excel', 'Power BI', 'SQL', 'Strategy', 'Forecasting'],
                'color' => 'from-green-500 to-cyan-500',
                'badge' => null,
            ],
        ];

        foreach ($courses as $i => $course) {
            Course::updateOrCreate(
                ['slug' => Str::slug($course['title'])],
                $course + ['sort_order' => $i, 'is_published' => true]
            );
        }
    }
}
