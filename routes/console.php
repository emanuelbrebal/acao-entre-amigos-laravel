<?php

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

Artisan::command('demo:reset', function () {
    if (! config('demo.enabled')) {
        $this->error('APP_DEMO está desligado: nada foi apagado.');

        return 1;
    }

    DB::transaction(function () {
        DB::statement('TRUNCATE numero, rifa, users, sessions, password_reset_tokens RESTART IDENTITY CASCADE');
        $this->callSilently('db:seed', ['--class' => DatabaseSeeder::class, '--force' => true]);
    });

    $this->info('Dados da demonstração recriados.');

    return 0;
})->purpose('Apaga os dados e recria a demonstração (só com APP_DEMO=true)');
