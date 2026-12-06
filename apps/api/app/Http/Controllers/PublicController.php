<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Certificate;
use App\Models\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PublicController extends Controller
{
    public function verify(string $number): JsonResponse
    {
        $cert = Certificate::where('number', strtoupper(trim($number)))->first();

        if (! $cert) {
            return response()->json(['valid' => false], 404);
        }

        return response()->json([
            'valid' => $cert->effectiveStatus() === 'active',
            'status' => $cert->effectiveStatus(),
            'number' => $cert->number,
            'holder_name' => $cert->holder_name,
            'holder_name_ar' => $cert->holder_name_ar,
            'service' => $cert->service,
            'standard' => $cert->standard,
            'scope' => $cert->scope,
            'scope_ar' => $cert->scope_ar,
            'issued_at' => $cert->issued_at?->toDateString(),
            'expires_at' => $cert->expires_at?->toDateString(),
        ]);
    }

    public function articles(Request $request): JsonResponse
    {
        $q = Article::where('is_published', true)->orderByDesc('published_at');
        if ($request->filled('category')) {
            $q->where('category', $request->string('category'));
        }

        return response()->json($q->get(['slug', 'category', 'title_ar', 'title_en', 'excerpt_ar', 'excerpt_en', 'published_at']));
    }

    public function article(string $slug): JsonResponse
    {
        return response()->json(Article::where('is_published', true)->where('slug', $slug)->firstOrFail());
    }

    public function submit(Request $request, string $type): JsonResponse
    {
        abort_unless(in_array($type, ['quotation', 'contact', 'partner', 'career'], true), 404);

        // Honeypot: bots fill the hidden "website" field.
        if ($request->filled('website')) {
            return response()->json(['ok' => true], 201);
        }

        $rules = [
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:160',
            'phone' => 'nullable|string|max:40',
            'company' => 'nullable|string|max:160',
            'message' => 'required|string|min:10|max:4000',
            'locale' => ['nullable', Rule::in(['ar', 'en'])],
        ];
        $extra = match ($type) {
            'quotation' => ['service' => 'required|string|max:120', 'industry' => 'nullable|string|max:120', 'sites' => 'nullable|string|max:255'],
            'partner' => ['partnership_type' => 'nullable|string|max:120'],
            'career' => ['position' => 'required|string|max:160', 'cv_url' => 'nullable|url|max:255'],
            default => [],
        };
        $data = $request->validate($rules + $extra);

        Submission::create([
            'type' => $type,
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'company' => $data['company'] ?? null,
            'message' => $data['message'],
            'locale' => $data['locale'] ?? 'en',
            'payload' => array_diff_key($data, array_flip(['name', 'email', 'phone', 'company', 'message', 'locale'])),
            'ip' => $request->ip(),
        ]);

        return response()->json(['ok' => true], 201);
    }
}
