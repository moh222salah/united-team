<?php

return [
    'stateful' => [],
    'guard' => [],
    'expiration' => 60 * 12,
    'token_prefix' => env('SANCTUM_TOKEN_PREFIX', 'utic_'),
    'middleware' => [],
];
