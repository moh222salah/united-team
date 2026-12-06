<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Certificate;
use App\Models\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'submissions_new' => Submission::where('status', 'new')->count(),
            'submissions_total' => Submission::count(),
            'by_type' => Submission::selectRaw('type, count(*) as total')->groupBy('type')->pluck('total', 'type'),
            'certificates' => Certificate::count(),
            'articles' => Article::count(),
        ]);
    }

    public function submissions(Request $request): JsonResponse
    {
        $q = Submission::latest();
        foreach (['type', 'status'] as $f) {
            if ($request->filled($f)) {
                $q->where($f, $request->string($f));
            }
        }

        return response()->json($q->paginate(20));
    }

    public function updateSubmission(Request $request, Submission $submission): JsonResponse
    {
        $data = $request->validate(['status' => 'required|in:new,in_review,quoted,closed']);
        $submission->update($data);

        return response()->json($submission);
    }
}
