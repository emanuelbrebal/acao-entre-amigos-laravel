<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class ComprarNumerosRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Só comprador (guard `usuarios`) compra; instituição recebe 403.
        return Auth::guard('usuarios')->check();
    }

    /**
     * O formulário envia `selecionados` como texto ("1, 2, 3") vindo de innerText.
     * Convertemos em `numeros` (array de inteiros). Qualquer coisa que não seja
     * uma lista de inteiros (ex.: "Nenhuma cota selecionada.") vira lista vazia
     * e cai na regra `required`.
     */
    protected function prepareForValidation(): void
    {
        $partes = array_filter(
            array_map('trim', explode(',', (string) $this->input('selecionados', ''))),
            fn (string $parte) => $parte !== '',
        );

        $todosInteiros = $partes !== [] && count(array_filter($partes, fn ($p) => ctype_digit($p))) === count($partes);

        $this->merge([
            'numeros' => $todosInteiros ? array_map('intval', array_values($partes)) : [],
        ]);
    }

    public function rules(): array
    {
        return [
            'id_rifa' => ['required', 'integer', 'min:1'],
            'numeros' => ['required', 'array', 'min:1'],
            'numeros.*' => ['integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'id_rifa.required' => 'A rifa é obrigatória.',
            'id_rifa.integer' => 'A rifa informada é inválida.',
            'numeros.required' => 'Selecione ao menos uma cota.',
            'numeros.min' => 'Selecione ao menos uma cota.',
            'numeros.*.integer' => 'As cotas selecionadas devem ser números inteiros.',
        ];
    }
}
