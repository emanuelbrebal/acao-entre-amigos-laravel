import { Link, router } from '@inertiajs/react';

import { ButtonLink } from '@/components/ui/button';
import type { AuthUser } from '@/types';

export default function Nav({ user }: { user: AuthUser | null }) {
    const link =
        'rounded-full px-3 py-2 text-sm font-medium text-landing-fg hover:text-accent focus-visible:outline-2 focus-visible:outline-accent';

    return (
        <header className="fixed inset-x-0 top-4 z-20 flex justify-center px-4">
            <nav
                aria-label="Principal"
                className="nav-glass flex w-full max-w-3xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-5"
            >
                <Link
                    href="/"
                    className="font-display-wide text-lg text-landing-fg focus-visible:outline-2 focus-visible:outline-accent"
                >
                    Ação entre Amigos
                </Link>
                <div className="flex items-center gap-1">
                    <a href="/#como-funciona" className={`${link} hidden md:inline-block`}>
                        Como funciona
                    </a>
                    <a href="/#por-dentro" className={`${link} hidden md:inline-block`}>
                        Por dentro
                    </a>
                    {user && (
                        <Link href="/rifas" className={link}>
                            Rifas
                        </Link>
                    )}
                    {user?.role === 'organizador' && (
                        <Link href="/minhas-rifas" className={link}>
                            Minhas rifas
                        </Link>
                    )}
                    {user?.role === 'comprador' && (
                        <Link href="/minhas-cotas" className={link}>
                            Minhas cotas
                        </Link>
                    )}
                    {user ? (
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            className={link}
                        >
                            Sair
                        </button>
                    ) : (
                        <ButtonLink href="/login" className="px-5 py-2 text-sm">
                            Entrar
                        </ButtonLink>
                    )}
                </div>
            </nav>
        </header>
    );
}
