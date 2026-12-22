import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import Field from '@/components/field';
import Ticket from '@/components/ui/ticket';
import AppLayout, { TituloPagina } from '@/layouts/app-layout';
import type { SharedData } from '@/types';

export default function CriarRifa({ max_numeros }: { max_numeros: number }) {
    const { demo } = usePage<SharedData>().props;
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
        <AppLayout largura="estreita">
            <Head title="Criar rifa" />
            <TituloPagina
                acao={
                    <Link
                        href="/minhas-rifas"
                        className="botao-duro inline-flex min-h-11 items-center rounded-pill border-2 border-grafite bg-branco px-4 text-sm font-semibold text-grafite"
                    >
                        Minhas rifas
                    </Link>
                }
            >
                Criar rifa
            </TituloPagina>
            <Ticket
                as="div"
                canhoto={<p className="text-sm font-semibold text-grafite">Novo bilhete</p>}
            >
                <form onSubmit={enviar} className="flex flex-col gap-4 p-5" noValidate>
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
                    {demo ? (
                        <p className="text-sm text-tinta-suave">
                            Na demonstração a rifa é criada sem imagem.
                        </p>
                    ) : (
                        <Field
                            label="Imagem do prêmio (até 2 MB)"
                            name="imagem"
                            type="file"
                            accept="image/*"
                            onChange={(e) => form.setData('imagem', e.target.files?.[0] ?? null)}
                            error={form.errors.imagem}
                            required
                        />
                    )}
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="botao-duro min-h-11 rounded-pill border-2 border-grafite bg-accent px-6 font-semibold text-grafite hover:bg-accent-hover disabled:opacity-60"
                    >
                        Criar rifa
                    </button>
                </form>
            </Ticket>
        </AppLayout>
    );
}
