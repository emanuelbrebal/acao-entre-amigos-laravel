import { Head, usePage } from '@inertiajs/react';

import { ButtonLink } from '@/components/ui/button';
import DotsBackground from '@/components/ui/dots-background';
import Nav from '@/components/ui/nav';
import type { SharedData } from '@/types';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="landing">
            <Head title="Início" />
            <Nav user={auth.user} />
            <main>
                <section className="relative flex min-h-screen items-center justify-center px-6 py-32">
                    <DotsBackground />
                    <div className="relative flex max-w-3xl flex-col items-center gap-8 text-center">
                        <h1 className="font-display-wide text-5xl leading-none sm:text-7xl">
                            Ação entre <span className="text-accent">Amigos</span>
                        </h1>
                        <p className="max-w-xl text-lg text-landing-muted">
                            Rifas digitais com compra segura: cada número só pode ser vendido uma
                            vez.
                        </p>
                        <p className="rounded-full border-2 border-accent/40 px-4 py-2 text-sm text-landing-fg">
                            Demonstração: nenhum pagamento é real.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <ButtonLink href="/rifas">Ver rifas</ButtonLink>
                            {!auth.user && (
                                <ButtonLink href="/login" variant="ghost">
                                    Entrar
                                </ButtonLink>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
