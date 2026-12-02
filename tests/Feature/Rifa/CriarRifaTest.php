<?php

use App\Actions\CriarRifa;
use App\Models\Instituicao;
use App\Models\Numero;
use App\Models\Rifa;
use App\Models\Usuarios;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

function novaInstituicao(string $cnpj = '12345678000199'): Instituicao
{
    return Instituicao::create([
        'nome' => "Instituição {$cnpj}",
        'cnpj' => $cnpj,
        'email' => "{$cnpj}@teste.dev",
        'celular' => '82999999999',
        'endereco' => 'Rua da Instituição',
        'password' => bcrypt('x'),
    ]);
}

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

afterEach(function () {
    // O controller move a imagem para public/img/raffles; limpa o que os testes criaram.
    foreach (Rifa::pluck('imagem') as $imagem) {
        if ($imagem && file_exists(public_path("img/raffles/{$imagem}"))) {
            unlink(public_path("img/raffles/{$imagem}"));
        }
    }
});

it('gera exatamente os números 1..qtd_num, todos livres', function () {
    $rifa = app(CriarRifa::class)->execute(novaInstituicao()->id, dadosRifa(['qtd_num' => 50]));

    $numeros = Numero::where('id_rifa', $rifa->id)->orderBy('descricao')->get();

    expect($numeros)->toHaveCount(50)
        ->and($numeros->pluck('descricao')->all())->toBe(range(1, 50))
        ->and($numeros->every(fn ($n) => $n->comprado === false && $n->comprador === null))->toBeTrue();
});

it('gera 1000 números em lotes', function () {
    $rifa = app(CriarRifa::class)->execute(novaInstituicao()->id, dadosRifa(['qtd_num' => 1000]));

    expect(Numero::where('id_rifa', $rifa->id)->count())->toBe(1000);
});

it('não deixa rifa órfã se a criação dos números falhar (rollback)', function () {
    DB::listen(function ($query) {
        if (str_contains($query->sql, 'insert into "numero"')) {
            throw new RuntimeException('falha simulada na criação dos números');
        }
    });

    $instituicao = novaInstituicao();

    expect(fn () => app(CriarRifa::class)->execute($instituicao->id, dadosRifa()))
        ->toThrow(RuntimeException::class);

    expect(Rifa::count())->toBe(0)->and(Numero::count())->toBe(0);
});

it('instituição logada cria a rifa com os números', function () {
    $instituicao = novaInstituicao();

    $this->actingAs($instituicao, 'instituicao')
        ->post('/create-raffle/store', dadosFormulario(['qtd_num' => 20]))
        ->assertRedirect(route('redirecionarHome'))
        ->assertSessionHas('success');

    $rifa = Rifa::sole();
    expect($rifa->id_instituicao)->toBe($instituicao->id)
        ->and(Numero::where('id_rifa', $rifa->id)->count())->toBe(20);
});

it('usuário comprador recebe 403 ao criar rifa', function () {
    $comprador = Usuarios::create([
        'nome' => 'Comprador', 'cpf' => '00000000001', 'email' => 'c@teste.dev',
        'password' => bcrypt('x'), 'celular' => '82999999999', 'endereco' => 'Rua C',
    ]);

    $this->actingAs($comprador, 'usuarios')
        ->post('/create-raffle/store', dadosFormulario())
        ->assertForbidden();

    expect(Rifa::count())->toBe(0);
});

it('visitante não cria rifa', function () {
    $this->post('/create-raffle/store', dadosFormulario())->assertRedirect('/login');

    expect(Rifa::count())->toBe(0);
});

it('ignora o id_instituicao enviado no corpo', function () {
    $logada = novaInstituicao('11111111000111');
    $alheia = novaInstituicao('22222222000122');

    $this->actingAs($logada, 'instituicao')
        ->post('/create-raffle/store', dadosFormulario(['id_instituicao' => $alheia->id]))
        ->assertSessionHas('success');

    expect(Rifa::sole()->id_instituicao)->toBe($logada->id);
});

it('rejeita qtd_num fora de 1..1000 com erro de validação', function (int $qtd) {
    $this->actingAs(novaInstituicao(), 'instituicao')
        ->post('/create-raffle/store', dadosFormulario(['qtd_num' => $qtd]))
        ->assertSessionHasErrors('qtd_num');

    expect(Rifa::count())->toBe(0);
})->with([0, 1001]);
