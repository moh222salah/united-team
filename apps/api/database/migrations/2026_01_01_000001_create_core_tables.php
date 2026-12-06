<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email')->unique();
            $t->string('password');
            $t->boolean('is_admin')->default(false);
            $t->rememberToken();
            $t->timestamps();
        });

        Schema::create('personal_access_tokens', function (Blueprint $t) {
            $t->id();
            $t->morphs('tokenable');
            $t->text('name');
            $t->string('token', 64)->unique();
            $t->text('abilities')->nullable();
            $t->timestamp('last_used_at')->nullable();
            $t->timestamp('expires_at')->nullable()->index();
            $t->timestamps();
        });

        Schema::create('certificates', function (Blueprint $t) {
            $t->id();
            $t->string('number')->unique();
            $t->string('holder_name');
            $t->string('holder_name_ar')->nullable();
            $t->string('service');
            $t->string('standard');
            $t->text('scope')->nullable();
            $t->text('scope_ar')->nullable();
            $t->string('status')->default('active');
            $t->date('issued_at');
            $t->date('expires_at')->nullable();
            $t->timestamps();
        });

        Schema::create('submissions', function (Blueprint $t) {
            $t->id();
            $t->string('type')->index();
            $t->string('name');
            $t->string('email');
            $t->string('phone')->nullable();
            $t->string('company')->nullable();
            $t->text('message');
            $t->string('locale', 2)->default('en');
            $t->json('payload')->nullable();
            $t->string('status')->default('new')->index();
            $t->string('ip', 45)->nullable();
            $t->timestamps();
        });

        Schema::create('articles', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->string('category')->index();
            $t->string('title_ar');
            $t->string('title_en');
            $t->text('excerpt_ar');
            $t->text('excerpt_en');
            $t->longText('body_ar');
            $t->longText('body_en');
            $t->boolean('is_published')->default(true);
            $t->timestamp('published_at')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['articles', 'submissions', 'certificates', 'personal_access_tokens', 'users'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
