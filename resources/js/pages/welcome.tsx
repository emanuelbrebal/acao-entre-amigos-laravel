import { Head, Link, router, usePage } from '@inertiajs/react';

import type { SharedData } from '@/types';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Início" />
            <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6">
                <h1 className="text-4xl font-bold">Ação entre Amigos</h1>
                <p className="text-lg text-slate-600">
                    Rifas digitais com compra segura: cada número só pode ser vendido uma vez.
                </p>
                <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">
                    Demonstração: nenhum pagamento é real.
                </p>
                <nav className="flex gap-4">
                    <Link href="/rifas" className="font-medium text-indigo-700 underline">
                        Ver rifas
                    </Link>
                    {auth.user?.role === 'organizador' && (
                        <Link
                            href="/minhas-rifas"
                            className="font-medium text-indigo-700 underline"
                        >
                            Minhas rifas
                        </Link>
                    )}
                    {auth.user?.role === 'comprador' && (
                        <Link
                            href="/minhas-cotas"
                            className="font-medium text-indigo-700 underline"
                        >
                            Minhas cotas
                        </Link>
                    )}
                    {auth.user ? (
                        <>
                            <span className="text-slate-600">Olá, {auth.user.name}</span>
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="font-medium text-indigo-700 underline"
                            >
                                Sair
                            </button>
                        </>
                    ) : (
                        <Link href="/login" className="font-medium text-indigo-700 underline">
                            Entrar
                        </Link>
                    )}
                </nav>
            </main>
        </>
    );
}
