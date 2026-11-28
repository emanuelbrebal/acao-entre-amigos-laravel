<?php

namespace App\Policies;

use App\Models\Rifa;
use App\Models\User;

class RifaPolicy
{
    /** Só organizador cria rifa. */
    public function create(User $user): bool
    {
        return $user->isOrganizador();
    }

    /** Só o dono edita. */
    public function update(User $user, Rifa $rifa): bool
    {
        return $user->isOrganizador() && $rifa->organizador_id === $user->id;
    }

    /** Só o dono ativa. */
    public function ativar(User $user, Rifa $rifa): bool
    {
        return $this->update($user, $rifa);
    }

    /** Só o dono desativa. */
    public function desativar(User $user, Rifa $rifa): bool
    {
        return $this->update($user, $rifa);
    }
}
