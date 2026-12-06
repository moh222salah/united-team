<?php

namespace Tests\Feature;

use App\Models\Certificate;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_unknown_certificate_is_404(): void
    {
        $this->getJson('/api/v1/certificates/verify/NOPE')->assertNotFound()->assertJson(['valid' => false]);
    }

    public function test_active_certificate_is_valid(): void
    {
        Certificate::create(['number' => 'UTIC-T-1', 'holder_name' => 'T', 'service' => 'ISO', 'standard' => 'ISO 9001', 'status' => 'active', 'issued_at' => now()->subDay(), 'expires_at' => now()->addYear()]);
        $this->getJson('/api/v1/certificates/verify/utic-t-1')->assertOk()->assertJson(['valid' => true]);
    }

    public function test_quotation_form_validates_and_stores(): void
    {
        $this->postJson('/api/v1/forms/quotation', [])->assertStatus(422);
        $this->postJson('/api/v1/forms/quotation', ['name' => 'A', 'email' => 'a@b.co', 'service' => 'Inspection', 'message' => 'Need lifting inspection'])->assertCreated();
        $this->assertDatabaseCount('submissions', 1);
    }

    public function test_admin_routes_require_auth(): void
    {
        $this->getJson('/api/v1/admin/stats')->assertUnauthorized();
    }
}
