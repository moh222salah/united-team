<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Submission extends Model
{
    protected $fillable = ['type', 'name', 'email', 'phone', 'company', 'message', 'locale', 'payload', 'status', 'ip'];

    protected function casts(): array
    {
        return ['payload' => 'array'];
    }
}
