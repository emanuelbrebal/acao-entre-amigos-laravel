import { Link } from '@inertiajs/react';
import type { ComponentProps } from 'react';

type Variante = 'primary' | 'ghost' | 'contorno' | 'azul';

const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50';

const variantes: Record<Variante, string> = {
    // Verde sempre como preenchimento, texto grafite (contraste 7,4:1).
    primary: 'botao-duro border-grafite bg-accent text-grafite hover:bg-accent-hover',
    // Para superfícies escuras (landing, barra fixa).
    ghost: 'border-landing-fg/30 bg-transparent text-landing-fg hover:border-accent hover:text-accent',
    // Para superfícies claras.
    contorno: 'botao-duro border-grafite bg-branco text-grafite hover:bg-papel',
    azul: 'botao-duro border-grafite bg-azul text-branco hover:bg-azul-escuro',
};

export function classesDoBotao(variant: Variante = 'primary', extra = '') {
    return `${base} ${variantes[variant]} ${extra}`.trim();
}

type ButtonProps = ComponentProps<'button'> & { variant?: Variante };

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
    return <button type="button" className={classesDoBotao(variant, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variante };

export function ButtonLink({
    variant = 'primary',
    className = '',
    href,
    ...props
}: ButtonLinkProps) {
    return <Link href={href} className={classesDoBotao(variant, className)} {...props} />;
}
