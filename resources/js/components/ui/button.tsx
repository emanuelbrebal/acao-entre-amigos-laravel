import { Link } from '@inertiajs/react';
import type { ComponentProps } from 'react';

type Variante = 'primary' | 'ghost';

const base =
    'inline-flex items-center justify-center rounded-full border-2 px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const variantes: Record<Variante, string> = {
    primary: 'border-accent bg-accent text-landing-bg hover:bg-transparent hover:text-accent',
    ghost: 'border-landing-fg/30 bg-transparent text-landing-fg hover:border-accent hover:text-accent',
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
