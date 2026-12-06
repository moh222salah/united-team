<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Certificate;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@united-team.sa')],
            ['name' => 'UTIC Admin', 'password' => env('ADMIN_PASSWORD', 'ChangeMe!2026'), 'is_admin' => true]
        );

        // DEMO certificates only — replace with real records from the dashboard.
        foreach ([
            ['UTIC-DEMO-0001', 'Demo Industrial Co.', 'شركة العرض الصناعية', 'ISO Certification', 'ISO 9001:2015', 'Quality management system for manufacturing.', 'نظام إدارة الجودة للتصنيع.'],
            ['UTIC-DEMO-0002', 'Demo Lifting Services', 'خدمات الرفع التجريبية', 'Inspection', 'ISO/IEC 17020', 'Inspection of lifting equipment.', 'فحص معدات الرفع.'],
        ] as [$n, $h, $har, $s, $std, $sc, $scar]) {
            Certificate::updateOrCreate(['number' => $n], [
                'holder_name' => $h, 'holder_name_ar' => $har, 'service' => $s, 'standard' => $std,
                'scope' => $sc, 'scope_ar' => $scar, 'status' => 'active',
                'issued_at' => now()->subMonths(2)->toDateString(), 'expires_at' => now()->addYears(3)->toDateString(),
            ]);
        }

        foreach ([
            ['certification-rules', 'trust', 'Certification Rules', 'قواعد منح الشهادات', 'The rules that govern how UTIC grants, maintains, suspends and withdraws certificates.', 'القواعد التي تنظّم منح الشهادات والحفاظ عليها وتعليقها وسحبها.'],
            ['standards-regulations', 'standards', 'Standards & Regulations', 'المعايير واللوائح', 'An overview of the international standards and Saudi regulations behind our services.', 'نظرة على المعايير الدولية واللوائح السعودية التي تستند إليها خدماتنا.'],
            ['product-certification-process', 'process', 'Product Certification Process', 'مراحل إصدار شهادة المنتج', 'From application and evaluation to decision and surveillance.', 'من تقديم الطلب والتقييم حتى القرار والمتابعة.'],
            ['client-rights-obligations', 'trust', 'Client Rights & Obligations', 'حقوق العملاء والتزاماتهم', 'What clients can expect from UTIC and what UTIC expects from clients.', 'ما يتوقعه العميل من UTIC وما تتوقعه UTIC من العميل.'],
        ] as [$slug, $cat, $te, $ta, $ee, $ea]) {
            Article::updateOrCreate(['slug' => $slug], [
                'category' => $cat, 'title_en' => $te, 'title_ar' => $ta, 'excerpt_en' => $ee, 'excerpt_ar' => $ea,
                'body_en' => $ee."\n\nEdit this article from the dashboard.", 'body_ar' => $ea."\n\nعدّل هذا المقال من لوحة التحكم.",
                'is_published' => true, 'published_at' => now(),
            ]);
        }
    }
}
