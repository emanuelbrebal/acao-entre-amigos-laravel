import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function AuthLayout({ title, children }: PropsWithChildren<{ title: string }>) {
    return (
        <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 px-6 py-12">
            <Link href="/" className="text-sm font-medium text-indigo-700 underline">
                Ação entre Amigos
            </Link>
            <h1 className="text-2xl font-bold">{title}</h1>
            {children}
        </main>
    );
}
