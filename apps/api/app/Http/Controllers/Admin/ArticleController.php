<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    private function rules(?int $id = null): array
    {
        return [
            'slug' => 'required|alpha_dash|max:120|unique:articles,slug'.($id ? ",$id" : ''),
            'category' => 'required|string|max:60',
            'title_ar' => 'required|string|max:200',
            'title_en' => 'required|string|max:200',
            'excerpt_ar' => 'required|string',
            'excerpt_en' => 'required|string',
            'body_ar' => 'required|string',
            'body_en' => 'required|string',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ];
    }

    public function index(): JsonResponse
    {
        return response()->json(Article::latest()->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());
        $data['published_at'] ??= now();

        return response()->json(Article::create($data), 201);
    }

    public function update(Request $request, Article $article): JsonResponse
    {
        $article->update($request->validate($this->rules($article->id)));

        return response()->json($article);
    }

    public function destroy(Article $article): JsonResponse
    {
        $article->delete();

        return response()->json(['ok' => true]);
    }
}
