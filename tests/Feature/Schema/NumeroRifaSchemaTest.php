<?php

use App\Models\Instituicao;
use App\Models\Numero;
use App\Models\Rifa;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\Schema;

function rifaParaSchema(int $qtdNum = 10): Rifa
{
    $instituicao = Instituicao::create([
        'nome' => 'Instituição Schema',
        'cnpj' => '11222333000181',
        'email' => 'schema@teste.dev',
        'celular' => '82999999999',
        'endereco' => 'Rua do Schema',
        'password' => bcrypt('x'),
    ]);

    return Rifa::create([
        'titulo_rifa' => 'Rifa schema',
        'preco_numeros' => '10',
        'premiacao' => 'Prêmio',
        'data_sorteio' => now()->addMonth()->toDateString(),
        'qtd_num' => $qtdNum,
        'id_instituicao' => $instituicao->id,
    ]);
}

it('recusa dois números iguais na mesma rifa', function () {
    $rifa = rifaParaSchema();

    Numero::create(['id_rifa' => $rifa->id, 'descricao' => 5]);

    expect(fn () => Numero::create(['id_rifa' => $rifa->id, 'descricao' => 5]))
        ->toThrow(QueryException::class);
});

it('aceita o mesmo número em rifas diferentes', function () {
    $a = rifaParaSchema();
    $b = Rifa::create($a->only(['titulo_rifa', 'preco_numeros', 'premiacao', 'data_sorteio', 'qtd_num', 'id_instituicao']));

    Numero::create(['id_rifa' => $a->id, 'descricao' => 5]);
    Numero::create(['id_rifa' => $b->id, 'descricao' => 5]);

    expect(Numero::where('descricao', 5)->count())->toBe(2);
});

it('cria número livre por padrão (comprado = false)', function () {
    $rifa = rifaParaSchema();

    $numero = Numero::create(['id_rifa' => $rifa->id, 'descricao' => 1])->fresh();

    expect($numero->comprado)->toBeFalse();
});

it('rejeita qtd_num fora de 1..1000 no banco', function (int $qtd) {
    expect(fn () => rifaParaSchema($qtd))->toThrow(QueryException::class);
})->with([0, 1001]);

it('aceita os limites 1 e 1000', function (int $qtd) {
    expect(rifaParaSchema($qtd)->qtd_num)->toBe($qtd);
})->with([1, 1000]);

it('rejeita qtd_num nulo', function () {
    $rifa = rifaParaSchema();

    expect(fn () => Rifa::create(['id_instituicao' => $rifa->id_instituicao, 'qtd_num' => null]))
        ->toThrow(QueryException::class);
});

it('apaga os números junto com a rifa (cascade)', function () {
    $rifa = rifaParaSchema();
    Numero::create(['id_rifa' => $rifa->id, 'descricao' => 1]);

    $rifa->delete();

    expect(Numero::count())->toBe(0);
});

it('não tem mais a tabela pedido', function () {
    expect(Schema::hasTable('pedido'))->toBeFalse();
});
