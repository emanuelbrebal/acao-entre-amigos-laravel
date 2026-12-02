import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import Field from '@/components/field';

export default function CriarRifa({ max_numeros }: { max_numeros: number }) {
    const form = useForm<{
        titulo_rifa: string;
        premiacao: string;
        preco_numeros: string;
        qtd_num: string;
        data_sorteio: string;
        hora_sorteio: string;
        imagem: File | null;
    }>({
        titulo_rifa: '',
        premiacao: '',
        preco_numeros: '',
        qtd_num: '',
        data_sorteio: '',
        hora_sorteio: '',
        imagem: null,
    });

    const enviar = (e: FormEvent) => {
        e.preventDefault();
        form.post('/rifas', { forceFormData: true });
    };

    return (
        <>
            <Head title="Criar rifa" />
            <main className="mx-auto max-w-lg px-6 py-10">
                <Link href="/minhas-rifas" className="text-sm text-indigo-700 underline">
                    Minhas rifas
                </Link>
                <h1 className="mt-2 text-2xl font-bold">Criar rifa</h1>
                <form onSubmit={enviar} className="mt-6 flex flex-col gap-4" noValidate>
                    <Field
                        label="Título"
                        name="titulo_rifa"
                        value={form.data.titulo_rifa}
                        onChange={(e) => form.setData('titulo_rifa', e.target.value)}
                        error={form.errors.titulo_rifa}
                        required
                    />
                    <Field
                        label="Prêmio"
                        name="premiacao"
                        value={form.data.premiacao}
                        onChange={(e) => form.setData('premiacao', e.target.value)}
                        error={form.errors.premiacao}
                        required
                    />
                    <Field
                        label="Preço por número (R$)"
                        name="preco_numeros"
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={form.data.preco_numeros}
                        onChange={(e) => form.setData('preco_numeros', e.target.value)}
                        error={form.errors.preco_numeros}
                        required
                    />
                    <Field
                        label={`Quantidade de números (1 a ${max_numeros})`}
                        name="qtd_num"
                        type="number"
                        min="1"
                        max={max_numeros}
                        value={form.data.qtd_num}
                        onChange={(e) => form.setData('qtd_num', e.target.value)}
                        error={form.errors.qtd_num}
                        required
                    />
                    <Field
                        label="Data do sorteio"
                        name="data_sorteio"
                        type="date"
                        value={form.data.data_sorteio}
                        onChange={(e) => form.setData('data_sorteio', e.target.value)}
                        error={form.errors.data_sorteio}
                        required
                    />
                    <Field
                        label="Hora do sorteio"
                        name="hora_sorteio"
                        type="time"
                        value={form.data.hora_sorteio}
                        onChange={(e) => form.setData('hora_sorteio', e.target.value)}
                        error={form.errors.hora_sorteio}
                        required
                    />
                    <Field
                        label="Imagem do prêmio (até 2 MB)"
                        name="imagem"
                        type="file"
                        accept="image/*"
                        onChange={(e) => form.setData('imagem', e.target.files?.[0] ?? null)}
                        error={form.errors.imagem}
                        required
                    />
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white disabled:opacity-60"
                    >
                        Criar rifa
                    </button>
                </form>
            </main>
        </>
    );
}
