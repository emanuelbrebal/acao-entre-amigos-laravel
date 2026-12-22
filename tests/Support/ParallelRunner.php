<?php

namespace Tests\Support;

use RuntimeException;
use Symfony\Component\Process\Process;

/**
 * Dispara N processos PHP reais (tests/Support/worker.php) que largam juntos
 * numa barreira de tempo. Reutilizável pelos testes de concorrência.
 */
class ParallelRunner
{
    /**
     * @param  array<int, array{target: string, args: array}>  $jobs
     * @param  float  $bootSeconds  folga para todos os processos bootarem antes da largada
     * @return array<int, array{ok: bool, exception: ?string, message: ?string}>
     */
    public static function run(array $jobs, float $bootSeconds = 2.0): array
    {
        $t0 = microtime(true) + $bootSeconds;

        $env = [
            'APP_ENV' => 'testing',
            'DB_CONNECTION' => config('database.default'),
            'DB_DATABASE' => config('database.connections.'.config('database.default').'.database'),
            'SESSION_DRIVER' => 'array',
            'CACHE_STORE' => 'array',
            'QUEUE_CONNECTION' => 'sync',
        ];

        $processes = [];
        foreach ($jobs as $i => $job) {
            $payload = base64_encode(json_encode($job + ['t0' => $t0]));
            $process = new Process(
                [PHP_BINARY, base_path('tests/Support/worker.php'), $payload],
                base_path(),
                $env,
            );
            $process->setTimeout(60);
            $process->start();
            $processes[$i] = $process;
        }

        $results = [];
        foreach ($processes as $i => $process) {
            $process->wait();
            $results[$i] = self::parse($process);
        }

        return $results;
    }

    private static function parse(Process $process): array
    {
        foreach (array_reverse(explode("\n", trim($process->getOutput()))) as $line) {
            if (str_starts_with($line, 'RESULT:')) {
                return json_decode(substr($line, 7), true);
            }
        }

        throw new RuntimeException(
            "Processo filho sem resultado (exit {$process->getExitCode()}).\nSTDOUT: {$process->getOutput()}\nSTDERR: {$process->getErrorOutput()}"
        );
    }
}
