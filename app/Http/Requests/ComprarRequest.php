<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ComprarRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Só comprador compra; organizador recebe 403.
        return $this->user()?->isComprador() ?? false;
    }

    public function rules(): array
    {
        return [
            'numeros' => ['required', 'array', 'min:1'],
            'numeros.*' => ['integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'numeros.required' => 'Selecione ao menos uma cota.',
            'numeros.array' => 'Selecione ao menos uma cota.',
            'numeros.min' => 'Selecione ao menos uma cota.',
            'numeros.*.integer' => 'As cotas selecionadas devem ser números inteiros.',
        ];
    }
}
