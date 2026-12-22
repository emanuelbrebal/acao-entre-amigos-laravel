<?php

it('a landing não envia X-Robots-Tag noindex', function () {
    $this->get('/')->assertOk()->assertHeaderMissing('X-Robots-Tag');
});

it('as demais rotas respondem noindex', function (string $rota) {
    $this->get($rota)->assertHeader('X-Robots-Tag', 'noindex');
})->with(['/login', '/registro', '/rifas']);

it('o HTML inicial traz as tags Open Graph sem JavaScript', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('<html lang="pt-BR">', false)
        ->assertSee('property="og:title"', false)
        ->assertSee('property="og:image" content="'.url('/og.png').'"', false)
        ->assertSee('name="twitter:card" content="summary_large_image"', false)
        ->assertSee('rel="canonical" href="'.url('/').'"', false)
        ->assertSee('name="theme-color"', false)
        ->assertSee('name="description"', false);
});

it('og.png tem 1200x630 e menos de 300 KB', function () {
    $caminho = public_path('og.png');
    expect(file_exists($caminho))->toBeTrue();
    expect(filesize($caminho))->toBeLessThan(300 * 1024);
    [$largura, $altura] = getimagesize($caminho);
    expect([$largura, $altura])->toBe([1200, 630]);
});

it('robots.txt libera só a raiz', function () {
    $conteudo = file_get_contents(public_path('robots.txt'));
    expect($conteudo)->toContain('Allow: /$')->toContain('Disallow: /');
});
