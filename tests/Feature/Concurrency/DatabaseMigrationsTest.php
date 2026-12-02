<?php

use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Foundation\Testing\RefreshDatabase;

// Garante a configuração do grupo `concurrency`: migrations reais (commitadas),
// nunca transação envolvente, para que processos filhos enxerguem os dados.
it('usa DatabaseMigrations e não RefreshDatabase', function () {
    $traits = class_uses_recursive($this);

    expect($traits)->toContain(DatabaseMigrations::class)
        ->and($traits)->not->toContain(RefreshDatabase::class)
        ->and(DB::transactionLevel())->toBe(0);
});
