import { Link, router } from '@inertiajs/react';
import { Ticket } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import type { AuthUser } from '@/types';

export default function Nav({ user }: { user: AuthUser | null }) {
    const link =
        'inline-flex min-h-11 items-center rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap sm:px-3 text-landing-fg hover:text-accent focus-visible:outline-2 focus-visible:outline-accent';

    return (
        <header className="fixed inset-x-0 top-4 z-20 flex justify-center px-4">
            <nav
                aria-label="Principal"
                className="nav-glass flex w-full max-w-3xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-5"
            >
                <Link
                    href="/"
                    className="font-display-wide flex min-h-11 shrink-0 items-center gap-2 text-lg whitespace-nowrap text-landing-fg focus-visible:outline-2 focus-visible:outline-accent"
                >
                    <Ticket aria-hidden="true" className="size-6 text-accent" />
                    <span className={user ? 'sr-only sm:not-sr-only' : ''}>Ação entre Amigos</span>
                </Link>
                <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
                    <a href="/#como-funciona" className={`${link} max-md:hidden`}>
                        Como funciona
                    </a>
                    <a href="/#por-dentro" className={`${link} max-md:hidden`}>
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
