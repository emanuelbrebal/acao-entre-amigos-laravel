import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import Field from '@/components/field';
import AuthLayout from '@/layouts/auth-layout';

export default function Login({ papel }: { papel?: string | null }) {
    const form = useForm({ email: '', password: '', remember: false });

    const enviar = (e: FormEvent) => {
        e.preventDefault();
        form.post('/login', { onFinish: () => form.reset('password') });
    };

    return (
        <AuthLayout title="Entrar">
            <Head title="Entrar" />
            <form onSubmit={enviar} className="flex flex-col gap-4" noValidate>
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
                    label="Senha"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                    error={form.errors.password}
                    required
                />
                <label className="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox"
                        checked={form.data.remember}
                        onChange={(e) => form.setData('remember', e.target.checked)}
                    />
                    Manter conectado
                </label>
                <button
                    type="submit"
                    disabled={form.processing}
                    className="botao-duro min-h-11 rounded-pill border-2 border-grafite bg-accent px-6 font-semibold text-grafite hover:bg-accent-hover disabled:opacity-60"
                >
                    Entrar
                </button>
            </form>
            <p className="text-sm text-tinta-suave">
                Ainda não tem conta?{' '}
                <Link
                    href={papel ? `/registro?papel=${encodeURIComponent(papel)}` : '/registro'}
                    className="font-medium text-azul underline"
                >
                    Cadastre-se
                </Link>
            </p>
        </AuthLayout>
    );
}
