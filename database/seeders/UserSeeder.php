<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Usuários fictícios para desenvolvimento (senha: "password").
     */
    public function run(): void
    {
        User::factory()->comprador()->create([
            'name' => 'Lara Veloso',
            'email' => 'laraveloso@gmail.com',
        ]);

        User::factory()->organizador()->create([
            'name' => 'Casa da Acácia',
            'email' => 'casadaacacia@gmail.com',
        ]);

        User::factory()->organizador()->create([
            'name' => 'Casa do Jambeiro',
            'email' => 'jamboebom@gmail.com',
        ]);
    }
}
