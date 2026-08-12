<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PublicArticleController extends Controller
{
    public function index(Request $request)
    {
        $categories = Category::withCount('articles')->get();

        $mapExcerpt = fn ($article) => [
            ...$article->toArray(),
            'excerpt' => Str::limit(strip_tags($article->content), 140),
        ];

        // Mode "cari": search atau filter kategori aktif -> tampilkan list hasil pencarian
        if ($request->search || $request->category) {
            $articles = Article::published()
                ->with(['category', 'user'])
                ->when($request->search, fn ($q, $search) => $q->where('title', 'like', "%{$search}%"))
                ->when($request->category, fn ($q, $slug) => $q->whereHas('category', fn ($qq) => $qq->where('slug', $slug)))
                ->latest('published_at')
                ->paginate(9)
                ->withQueryString();

            $articles->through($mapExcerpt);

            return Inertia::render('Public/Index', [
                'mode' => 'search',
                'categories' => $categories,
                'filters' => $request->only('search', 'category'),
                'articles' => $articles,
            ]);
        }

        // Mode "beranda": layout portal lengkap
        $recent = Article::published()->with(['category', 'user'])->latest('published_at')->take(9)->get();

        $headline = $recent->first();
        $secondary = $recent->slice(1, 2)->values();
        $topStories = $recent->take(6)->values();
        $latestStories = $recent->slice(3)->values();

        $categorySections = $categories->map(function ($category) use ($mapExcerpt) {
            $articles = Article::published()
                ->where('category_id', $category->id)
                ->with(['category', 'user'])
                ->latest('published_at')
                ->take(4)
                ->get();

            return [
                'category' => $category,
                'articles' => $articles->map($mapExcerpt)->values(),
            ];
        })->filter(fn ($section) => $section['articles']->count() > 0)->values();

        return Inertia::render('Public/Index', [
            'mode' => 'home',
            'categories' => $categories,
            'filters' => $request->only('search', 'category'),
            'headline' => $headline ? $mapExcerpt($headline) : null,
            'secondary' => $secondary->map($mapExcerpt)->values(),
            'topStories' => $topStories->values(),
            'latestStories' => $latestStories->map($mapExcerpt)->values(),
            'categorySections' => $categorySections,
        ]);
    }

    public function show(Article $article)
{
    abort_unless($article->status === 'published', 404);

    $related = Article::published()
        ->where('category_id', $article->category_id)
        ->where('id', '!=', $article->id)
        ->with('category')
        ->latest('published_at')
        ->take(3)
        ->get();

    return Inertia::render('Public/Show', [
        'article' => $article->load(['category', 'user', 'tags', 'comments' => function ($query) {
            $query->where('is_approved', true)->latest();
        }]),
        'related' => $related,
    ]);
}
}