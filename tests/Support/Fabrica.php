<?php

namespace Tests\Support;

use App\Actions\CriarRifa;
use App\Models\Rifa;
use App\Models\User;

/** Criação de dados de teste. */
class Fabrica
{
    public static function organizador(int $n = 1): User
    {
        return User::factory()->organizador()->create([
            'name' => "Organizador {$n}",
            'email' => "organizador{$n}@teste.dev",
        ]);
    }

    public static function comprador(int $n = 1): User
    {
        return User::firstWhere('email', "comprador{$n}@teste.dev")
            ?? User::factory()->comprador()->create([
                'name' => "Comprador {$n}",
                'email' => "comprador{$n}@teste.dev",
            ]);
    }

    /** Rifa criada pela Action real, com todos os números 1..qtd livres. */
    public static function rifa(int $qtdNum = 100, array $extra = [], ?User $organizador = null): Rifa
    {
        $organizador ??= User::firstWhere('email', 'organizador1@teste.dev') ?? self::organizador(1);

        $rifa = app(CriarRifa::class)->execute($organizador->id, array_merge([
            'titulo_rifa' => 'Rifa de teste',
            'preco_numeros' => '10',
            'premiacao' => 'Prêmio',
            'data_sorteio' => now()->addMonth()->toDateString(),
            'hora_sorteio' => '14:30',
            'qtd_num' => $qtdNum,
        ], $extra));

        return $rifa->fresh();
    }
}
