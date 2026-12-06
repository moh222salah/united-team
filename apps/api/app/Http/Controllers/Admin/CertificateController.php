<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CertificateController extends Controller
{
    private function rules(?int $id = null): array
    {
        return [
            'number' => 'required|string|max:60|unique:certificates,number'.($id ? ",$id" : ''),
            'holder_name' => 'required|string|max:200',
            'holder_name_ar' => 'nullable|string|max:200',
            'service' => 'required|string|max:80',
            'standard' => 'required|string|max:80',
            'scope' => 'nullable|string',
            'scope_ar' => 'nullable|string',
            'status' => 'required|in:active,suspended,withdrawn',
            'issued_at' => 'required|date',
            'expires_at' => 'nullable|date|after:issued_at',
        ];
    }

    public function index(): JsonResponse
    {
        return response()->json(Certificate::latest()->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());
        $data['number'] = strtoupper($data['number']);

        return response()->json(Certificate::create($data), 201);
    }

    public function update(Request $request, Certificate $certificate): JsonResponse
    {
        $data = $request->validate($this->rules($certificate->id));
        $data['number'] = strtoupper($data['number']);
        $certificate->update($data);

        return response()->json($certificate);
    }

    public function destroy(Certificate $certificate): JsonResponse
    {
        $certificate->delete();

        return response()->json(['ok' => true]);
    }
}
