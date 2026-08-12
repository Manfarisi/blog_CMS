<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request, Article $article)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'content' => 'required|string|max:1000',
        ]);

        $article->comments()->create([
            ...$validated,
            'is_approved' => false, // komentar baru butuh moderasi dulu sebelum tampil
        ]);

        return redirect()->back()->with('success', 'Komentar berhasil dikirim, menunggu moderasi.');
    }
}