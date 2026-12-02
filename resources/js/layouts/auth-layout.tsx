import { Link } from '@inertiajs/react';
import { FlaskConical } from 'lucide-react';
import type { PropsWithChildren } from 'react';

import Ticket from '@/components/ui/ticket';

export default function AuthLayout({ title, children }: PropsWithChildren<{ title: string }>) {
    return (
        <div className="superficie-escura min-h-screen bg-grafite">
            <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 px-4 py-12">
                <Link
                    href="/"
                    className="font-display-wide self-start text-xl text-papel hover:text-accent"
                >
                    Ação entre Amigos
                </Link>
                <Ticket
                    as="div"
                    canhoto={
                        <p className="flex items-center gap-2 text-xs font-semibold text-grafite">
                            <FlaskConical aria-hidden="true" className="size-4" />
                            Demonstração · dados fictícios
                        </p>
                    }
                >
                    <div className="flex flex-col gap-6 p-6 [&_:focus-visible]:outline-azul">
                        <h1 className="font-display-wide text-3xl leading-none text-grafite">
                            {title}
                        </h1>
                        {children}
                    </div>
                </Ticket>
            </main>
        </div>
    );
}
