<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rifa extends Model
{
    protected $table = 'rifa';

    protected $casts = [
        'data_sorteio' => 'date',
        'ativado' => 'boolean',
    ];

    protected $fillable = [
        'titulo_rifa',
        'preco_numeros',
        'premiacao',
        'data_sorteio',
        'hora_sorteio',
        'qtd_num',
        'imagem',
        'id_usuario_vencedor',
        'organizador_id',
    ];

    public function numeros()
    {
        return $this->hasMany(Numero::class, 'id_rifa');
    }

    public function user_vencedor()
    {
        return $this->belongsTo(User::class, 'id_usuario_vencedor');
    }

    public function organizador()
    {
        return $this->belongsTo(User::class, 'organizador_id');
    }
}
