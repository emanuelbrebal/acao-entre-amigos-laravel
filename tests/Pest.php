<?php

use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/*
| Feature: cada teste roda dentro de uma transação revertida (RefreshDatabase).
| Excluímos tests/Feature/Concurrency: lá os dados precisam estar commitados
| para que outros processos os enxerguem, então usamos DatabaseMigrations.
*/
$featureDirs = array_values(array_filter(
    array_map('basename', glob(__DIR__.'/Feature/*', GLOB_ONLYDIR) ?: []),
    fn (string $dir) => $dir !== 'Concurrency',
));

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->in('Feature/*.php', ...array_map(fn (string $dir) => "Feature/{$dir}", $featureDirs));

pest()->extend(TestCase::class)
    ->use(DatabaseMigrations::class)
    ->group('concurrency')
    ->in('Feature/Concurrency');

pest()->extend(TestCase::class)->in('Unit');
