import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import Field from '@/components/field';
import AuthLayout from '@/layouts/auth-layout';
import type { SharedData } from '@/types';

type Papel = 'comprador' | 'organizador';

const PAPEIS: { valor: Papel; titulo: string; descricao: string }[] = [
    { valor: 'comprador', titulo: 'Quero comprar números', descricao: 'Participo de rifas.' },
    { valor: 'organizador', titulo: 'Quero organizar rifas', descricao: 'Crio e gerencio rifas.' },
];

export default function Register({ papel }: { papel?: Papel | null }) {
    const { demo } = usePage<SharedData>().props;
    const form = useForm<{
        name: string;
        email: string;
        role: Papel | '';
        password: string;
        password_confirmation: string;
    }>({
        name: '',
        email: '',
        role: papel ?? '',
        password: '',
        password_confirmation: '',
    });

    const enviar = (e: FormEvent) => {
        e.preventDefault();
        form.post('/registro', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    };

    if (demo) {
        return (
            <AuthLayout title="Criar conta">
                <Head title="Criar conta" />
                <p className="text-tinta-suave">
                    Na demonstração o cadastro fica desligado. Use os botões da{' '}
                    <Link href="/#entrar" className="font-medium text-azul underline">
                        página inicial
                    </Link>{' '}
                    para entrar.
                </p>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout title="Criar conta">
            <Head title="Criar conta" />
            <form onSubmit={enviar} className="flex flex-col gap-4" noValidate>
                <fieldset className="flex flex-col gap-2">
                    <legend className="text-sm font-medium">Como você vai usar o app?</legend>
                    {PAPEIS.map((p) => (
                        <label key={p.valor} className="flex items-start gap-2 text-sm">
                            <input
                                type="radio"
                                name="role"
                                value={p.valor}
                                checked={form.data.role === p.valor}
                                onChange={() => form.setData('role', p.valor)}
                            />
                            <span>
                                <strong>{p.titulo}</strong>
                                <br />
                                <span className="text-tinta-suave">{p.descricao}</span>
                            </span>
                        </label>
                    ))}
                    {form.errors.role && (
                        <p role="alert" className="text-sm text-erro">
                            {form.errors.role}
                        </p>
                    )}
                </fieldset>
                <Field
                    label="Nome"
                    name="name"
                    autoComplete="name"
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    error={form.errors.name}
                    required
                />
                <Field
                    label="E-mail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    error={form.errors.email}
                    required
                />
                <Field
                    label="Senha (mínimo 8 caracteres)"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                    error={form.errors.password}
                    required
                />
                <Field
                    label="Confirmar senha"
                    name="password_confirmation"
                    type="password"
                    autoComplete="new-password"
                    value={form.data.password_confirmation}
                    onChange={(e) => form.setData('password_confirmation', e.target.value)}
                    error={form.errors.password_confirmation}
                    required
                />
                <button
                    type="submit"
                    disabled={form.processing}
                    className="botao-duro min-h-11 rounded-pill border-2 border-grafite bg-accent px-6 font-semibold text-grafite hover:bg-accent-hover disabled:opacity-60"
                >
                    Criar conta
                </button>
            </form>
            <p className="text-sm text-tinta-suave">
                Já tem conta?{' '}
                <Link href="/login" className="font-medium text-azul underline">
                    Entrar
                </Link>
            </p>
        </AuthLayout>
    );
}
