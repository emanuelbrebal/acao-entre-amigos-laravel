<?php

/*
| Processo filho usado pelo ParallelRunner.
| Uso: php tests/Support/worker.php <payload json em base64>
|
| Boota a aplicação, espera a barreira (timestamp t0) para que todos os
| processos larguem juntos e executa o alvo. Imprime uma linha "RESULT:{json}".
*/

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

require __DIR__.'/../../vendor/autoload.php';

$payload = json_decode(base64_decode($argv[1]), true);

$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

$result = ['ok' => false, 'exception' => null, 'message' => null];

try {
    // Prepara tudo ANTES da barreira.
    $target = $payload['target'];
    $args = $payload['args'];

    $run = match ($target) {
        // Rota real POST /buy-raffle-numbers pelo kernel HTTP (middleware, request, controller e Action).
        // Action direta: sem HTTP, mede só a transação + lock.
        'action' => function () use ($args) {
            $user = \App\Models\Usuarios::findOrFail($args['usuario_id']);
            app(\App\Actions\ComprarNumeros::class)->execute($user, $args['rifa_id'], $args['numeros']);
        },
        'http' => function () use ($app, $args) {
            $user = \App\Models\Usuarios::findOrFail($args['usuario_id']);
            Auth::guard('usuarios')->setUser($user);
            $request = Request::create('/buy-raffle-numbers', 'POST', [
                'id_rifa' => $args['rifa_id'],
                'selecionados' => implode(', ', $args['numeros']),
            ]);
            $app->make(HttpKernel::class)->handle($request);

            if (! session()->has('success')) {
                $erros = session('errors')?->all() ?? [];
                throw new RuntimeException('compra recusada: '.implode(' | ', $erros));
            }
        },
        default => throw new InvalidArgumentException("alvo desconhecido: {$target}"),
    };

    // Barreira: espera ativa até t0.
    while (microtime(true) < $payload['t0']) {
        usleep(100);
    }

    $run();
    $result['ok'] = true;
} catch (Throwable $e) {
    $result['exception'] = get_class($e);
    $result['message'] = $e->getMessage();
}

echo 'RESULT:'.json_encode($result)."\n";
