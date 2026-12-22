<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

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

    /**
     * URL pública da imagem. Uploads novos ficam no disk `public` (caminho com "/");
     * os arquivos antigos do seed vivem em public/img/raffles.
     */
    public function imagemUrl(): ?string
    {
        if (! $this->imagem) {
            return null;
        }

        return str_contains($this->imagem, '/')
            ? Storage::disk('public')->url($this->imagem)
            : "/img/raffles/{$this->imagem}";
    }
}
