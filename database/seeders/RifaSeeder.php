<?php

namespace Database\Seeders;

use App\Actions\CriarRifa;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class RifaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $criarRifa = new CriarRifa;
        $casaAcacia = User::where('email', 'casadaacacia@gmail.com')->firstOrFail()->id;
        $casaJambeiro = User::where('email', 'jamboebom@gmail.com')->firstOrFail()->id;

        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'carro 0km',
            'preco_numeros' => '10',
            'premiacao' => 'peugeot 208 0km',
            'data_sorteio' => Carbon::createFromFormat('d/m/Y', '16/04/2025')->format('Y-m-d'),
            'hora_sorteio' => '14:30',
            'imagem' => 'Peugeot-208-2025-Brasil-17.webp',
            'qtd_num' => '1000',
        ]);
        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'moto 0km',
            'preco_numeros' => '12',
            'premiacao' => 'royal enfield hunter 350cc 0km',
            'imagem' => 'Hunter-350-Branca.avif',
            'data_sorteio' => Carbon::createFromFormat('d/m/Y', '16/04/2025')->format('Y-m-d'),
            'hora_sorteio' => '12:30',
            'qtd_num' => '25',
        ]);
        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'pintura a óleo',
            'preco_numeros' => '100',
            'premiacao' => 'pintura a óleo feito pelo artista: Askdsao',
            'imagem' => '8db29175529600585e9c88cf43720b42-1737121271.jpg',
            'data_sorteio' => Carbon::createFromFormat('d/m/Y', '27/04/2025')->format('Y-m-d'),
            'hora_sorteio' => '17:30',
            'qtd_num' => '1000',
        ]);
        $criarRifa->execute($casaJambeiro, [
            'titulo_rifa' => 'Kit cozinha',
            'preco_numeros' => '5',
            'premiacao' => 'Jogo de panela e utensilios',
            'imagem' => 'KIT00000150_1.png',
            'data_sorteio' => Carbon::createFromFormat('d/m/Y', '22/04/2025')->format('Y-m-d'),
            'hora_sorteio' => '22:30',
            'qtd_num' => '10',
        ]);
    }
}
