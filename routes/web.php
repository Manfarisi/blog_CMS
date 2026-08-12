<?php

use App\Http\Controllers\Admin\CommentController as AdminCommentController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PublicArticleController;
use App\Http\Controllers\TagController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Models\Article;
use App\Models\Category;

Route::get('/sitemap.xml', function () {
    $articles = Article::published()->select('slug', 'updated_at')->get();
    $categories = Category::all();

    $urls = collect([
        ['loc' => url('/'), 'lastmod' => now()->toAtomString()],
    ]);

    foreach ($categories as $category) {
        $urls->push([
            'loc' => url('/?category=' . $category->slug),
            'lastmod' => $category->updated_at->toAtomString(),
        ]);
    }

    foreach ($articles as $article) {
        $urls->push([
            'loc' => url('/artikel/' . $article->slug),
            'lastmod' => $article->updated_at->toAtomString(),
        ]);
    }

    $xml = view('sitemap', ['urls' => $urls])->render();

    return response($xml, 200)->header('Content-Type', 'text/xml');
})->name('sitemap');

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::get('/', [PublicArticleController::class, 'index'])->name('home');
Route::get('/artikel/{article:slug}', [PublicArticleController::class, 'show'])->name('public.article.show');
Route::post('/artikel/{article}/comments', [CommentController::class, 'store'])->name('comments.store');

Route::middleware('auth')->group(function () {
    Route::resource('articles', ArticleController::class);

    Route::middleware(['admin'])->group(function () {
        Route::resource('categories', CategoryController::class)->except(['create', 'edit', 'show']);
        Route::resource('tags', TagController::class)->except(['create', 'edit', 'show']);

        Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
        Route::post('/users', [AdminUserController::class, 'store'])->name('users.store');
        Route::put('/users/{user}', [AdminUserController::class, 'update'])->name('users.update');
        Route::delete('/users/{user}', [AdminUserController::class, 'destroy'])->name('users.destroy');
    });


    Route::post('/editor/upload-image', function (\Illuminate\Http\Request $request) {
        $request->validate([
            'image' => 'required|image|max:4096', // maks 4MB
        ]);

        $path = $request->file('image')->store('editor-images', 'public');

        return response()->json([
            'url' => \Illuminate\Support\Facades\Storage::url($path),
        ]);
    })->name('editor.upload-image');

    Route::get('/comments', [AdminCommentController::class, 'index'])->name('comments.index');
    Route::patch('/comments/{comment}/approve', [AdminCommentController::class, 'approve'])->name('comments.approve');
    Route::patch('/comments/{comment}/reject', [AdminCommentController::class, 'reject'])->name('comments.reject');
    Route::delete('/comments/{comment}', [AdminCommentController::class, 'destroy'])->name('comments.destroy');


    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
