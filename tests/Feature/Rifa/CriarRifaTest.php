<?php

use App\Actions\CriarRifa;
use App\Models\Numero;
use App\Models\Rifa;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\Support\Fabrica;

function dadosRifa(array $extra = []): array
{
    return array_merge([
        'titulo_rifa' => 'Rifa de teste',
        'preco_numeros' => '10',
        'premiacao' => 'Prêmio',
        'data_sorteio' => now()->addMonth()->toDateString(),
        'hora_sorteio' => '14:30',
        'qtd_num' => 50,
    ], $extra);
}

function dadosFormulario(array $extra = []): array
{
    return dadosRifa(['imagem' => UploadedFile::fake()->image('capa.jpg')] + $extra);
}

beforeEach(fn () => Storage::fake('public'));

it('gera exatamente os números 1..qtd_num, todos livres', function () {
    $rifa = app(CriarRifa::class)->execute(Fabrica::organizador()->id, dadosRifa(['qtd_num' => 50]));

    $numeros = Numero::where('id_rifa', $rifa->id)->orderBy('descricao')->get();

    expect($numeros)->toHaveCount(50)
        ->and($numeros->pluck('descricao')->all())->toBe(range(1, 50))
        ->and($numeros->every(fn ($n) => $n->comprado === false && $n->comprador === null))->toBeTrue();
});

it('gera 1000 números em lotes', function () {
    $rifa = app(CriarRifa::class)->execute(Fabrica::organizador()->id, dadosRifa(['qtd_num' => 1000]));

    expect(Numero::where('id_rifa', $rifa->id)->count())->toBe(1000);
});

it('não deixa rifa órfã se a criação dos números falhar (rollback)', function () {
    DB::listen(function ($query) {
        if (str_contains($query->sql, 'insert into "numero"')) {
            throw new RuntimeException('falha simulada na criação dos números');
        }
    });

    $organizador = Fabrica::organizador();

    expect(fn () => app(CriarRifa::class)->execute($organizador->id, dadosRifa()))
        ->toThrow(RuntimeException::class);

    expect(Rifa::count())->toBe(0)->and(Numero::count())->toBe(0);
});

it('organizador logado cria a rifa com os números', function () {
    $organizador = Fabrica::organizador();

    $this->actingAs($organizador)
        ->post('/rifas', dadosFormulario(['qtd_num' => 20]))
        ->assertRedirect(route('rifas.minhas'))
        ->assertSessionHas('success');

    $rifa = Rifa::sole();
    expect($rifa->organizador_id)->toBe($organizador->id)
        ->and(Numero::where('id_rifa', $rifa->id)->count())->toBe(20);
});

it('comprador recebe 403 ao criar rifa', function () {
    $comprador = Fabrica::comprador();

    $this->actingAs($comprador)
        ->post('/rifas', dadosFormulario())
        ->assertForbidden();

    expect(Rifa::count())->toBe(0);
});

it('visitante não cria rifa', function () {
    $this->post('/rifas', dadosFormulario())->assertRedirect('/login');

    expect(Rifa::count())->toBe(0);
});

it('ignora o organizador_id enviado no corpo', function () {
    $logada = Fabrica::organizador(1);
    $alheio = Fabrica::organizador(2);

    $this->actingAs($logada)
        ->post('/rifas', dadosFormulario(['organizador_id' => $alheio->id]))
        ->assertSessionHas('success');

    expect(Rifa::sole()->organizador_id)->toBe($logada->id);
});

it('rejeita qtd_num fora de 1..1000 com erro de validação', function (int $qtd) {
    $this->actingAs(Fabrica::organizador())
        ->post('/rifas', dadosFormulario(['qtd_num' => $qtd]))
        ->assertSessionHasErrors('qtd_num');

    expect(Rifa::count())->toBe(0);
})->with([0, 1001]);

it('guarda a imagem no disk public com nome gerado', function () {
    $this->actingAs(Fabrica::organizador())->post('/rifas', dadosFormulario());

    $rifa = Rifa::sole();
    expect($rifa->imagem)->toStartWith('rifas/')->and($rifa->imagem)->not->toContain('capa');
    Storage::disk('public')->assertExists($rifa->imagem);
});

it('rejeita imagem inválida ou acima de 2 MB', function (UploadedFile $arquivo) {
    $this->actingAs(Fabrica::organizador())
        ->post('/rifas', dadosRifa(['imagem' => $arquivo]))
        ->assertSessionHasErrors('imagem');

    expect(Rifa::count())->toBe(0);
})->with([
    'pdf' => fn () => UploadedFile::fake()->create('doc.pdf', 10, 'application/pdf'),
    'grande' => fn () => UploadedFile::fake()->image('g.jpg')->size(3000),
]);

it('mostra o formulário só para organizador', function () {
    $this->actingAs(Fabrica::organizador())->get('/rifas/criar')->assertOk();
    $this->actingAs(Fabrica::comprador())->get('/rifas/criar')->assertForbidden();
});
