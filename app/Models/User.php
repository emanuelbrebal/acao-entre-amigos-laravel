<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    public const ROLE_ORGANIZADOR = 'organizador';

    public const ROLE_COMPRADOR = 'comprador';

    // `role` fica de fora do fillable: o papel só é definido de forma explícita.
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function isOrganizador(): bool
    {
        return $this->role === self::ROLE_ORGANIZADOR;
    }

    public function isComprador(): bool
    {
        return $this->role === self::ROLE_COMPRADOR;
    }

    public function rifas(): HasMany
    {
        return $this->hasMany(Rifa::class, 'organizador_id');
    }

    public function numeros(): HasMany
    {
        return $this->hasMany(Numero::class, 'comprador_id');
    }
}
