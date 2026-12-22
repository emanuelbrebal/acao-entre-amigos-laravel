<?php

namespace Database\Seeders;

use App\Actions\CriarRifa;
use App\Models\User;
use Illuminate\Database\Seeder;

class RifaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $criarRifa = new CriarRifa;
        $casaAcacia = User::where('email', 'casadaacacia@example.com')->firstOrFail()->id;
        $casaJambeiro = User::where('email', 'jamboebom@example.com')->firstOrFail()->id;

        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'Carro 0 km',
            'preco_numeros' => '10',
            'premiacao' => 'Peugeot 208 0 km',
            'data_sorteio' => now()->addDays(18)->format('Y-m-d'),
            'hora_sorteio' => '14:30',
            'imagem' => 'Peugeot-208-2025-Brasil-17.webp',
            'qtd_num' => '1000',
        ]);
        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'Moto 0 km',
            'preco_numeros' => '12',
            'premiacao' => 'Royal Enfield Hunter 350 0 km',
            'imagem' => 'Hunter-350-Branca.avif',
            'data_sorteio' => now()->addDays(25)->format('Y-m-d'),
            'hora_sorteio' => '12:30',
            'qtd_num' => '25',
        ]);
        $criarRifa->execute($casaAcacia, [
            'titulo_rifa' => 'Pintura a óleo',
            'preco_numeros' => '100',
            'premiacao' => 'Pintura a óleo de um artista local',
            'imagem' => '8db29175529600585e9c88cf43720b42-1737121271.jpg',
            'data_sorteio' => now()->addDays(32)->format('Y-m-d'),
            'hora_sorteio' => '17:30',
            'qtd_num' => '1000',
        ]);
        $criarRifa->execute($casaJambeiro, [
            'titulo_rifa' => 'Kit cozinha',
            'preco_numeros' => '5',
            'premiacao' => 'Jogo de panelas e utensílios',
            'imagem' => 'KIT00000150_1.png',
            'data_sorteio' => now()->addDays(40)->format('Y-m-d'),
            'hora_sorteio' => '22:30',
            'qtd_num' => '10',
        ]);
    }
}
