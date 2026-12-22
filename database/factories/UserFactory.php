<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<User> */
class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'password' => 'password',
            'role' => User::ROLE_COMPRADOR,
        ];
    }

    public function organizador(): static
    {
        return $this->state(fn () => ['role' => User::ROLE_ORGANIZADOR]);
    }

    public function comprador(): static
    {
        return $this->state(fn () => ['role' => User::ROLE_COMPRADOR]);
    }
}
