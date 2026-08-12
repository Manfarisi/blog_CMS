<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Category;
use App\Models\Comment;
use App\Models\Tag;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $articlesQuery = $user->isAdmin()
            ? Article::query()
            : Article::where('user_id', $user->id);

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_articles' => (clone $articlesQuery)->count(),
                'published_articles' => (clone $articlesQuery)->where('status', 'published')->count(),
                'draft_articles' => (clone $articlesQuery)->where('status', 'draft')->count(),
                'pending_comments' => Comment::where('is_approved', false)->count(),
                'total_categories' => Category::count(),
                'total_tags' => Tag::count(),
            ],
            'recentArticles' => (clone $articlesQuery)
                ->with(['category', 'user'])
                ->latest()
                ->take(5)
                ->get(),
            'pendingComments' => Comment::where('is_approved', false)
                ->with('article:id,title,slug')
                ->latest()
                ->take(5)
                ->get(),
            'weeklyTrend' => $this->getWeeklyTrend($articlesQuery),
        ]);
    }

    private function getWeeklyTrend($articlesQuery): array
    {
        $days = collect(range(6, 0))->map(fn ($i) => Carbon::today()->subDays($i));

        $articleCounts = (clone $articlesQuery)
            ->where('created_at', '>=', Carbon::today()->subDays(6))
            ->get()
            ->groupBy(fn ($article) => $article->created_at->format('Y-m-d'));

        $commentCounts = Comment::where('created_at', '>=', Carbon::today()->subDays(6))
            ->get()
            ->groupBy(fn ($comment) => $comment->created_at->format('Y-m-d'));

        return $days->map(function ($day) use ($articleCounts, $commentCounts) {
            $key = $day->format('Y-m-d');

            return [
                'date' => $day->translatedFormat('d M'),
                'artikel' => $articleCounts->get($key, collect())->count(),
                'komentar' => $commentCounts->get($key, collect())->count(),
            ];
        })->values()->all();
    }
}