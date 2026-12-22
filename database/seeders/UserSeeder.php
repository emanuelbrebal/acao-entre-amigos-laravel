<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Usuários fictícios (senha: "password"). Sem factory: o Faker é
     * dependência de desenvolvimento e não existe na imagem de produção.
     */
    public function run(): void
    {
        $contas = [
            ['Lara Veloso', 'laraveloso@example.com', User::ROLE_COMPRADOR],
            ['Casa da Acácia', 'casadaacacia@example.com', User::ROLE_ORGANIZADOR],
            ['Casa do Jambeiro', 'jamboebom@example.com', User::ROLE_ORGANIZADOR],
        ];

        foreach ($contas as [$nome, $email, $papel]) {
            User::forceCreate(['name' => $nome, 'email' => $email, 'password' => 'password', 'role' => $papel]);
        }
    }
}
