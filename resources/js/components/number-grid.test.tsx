import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import NumberGrid from '@/components/number-grid';
import { useSelecao } from '@/hooks/use-selecao';
import type { NumeroRifa } from '@/types/rifa';

const numeros: NumeroRifa[] = Array.from({ length: 30 }, (_, i) => ({
    numero: i + 1,
    status: i + 1 === 2 ? 'vendido' : i + 1 === 3 ? 'meu' : 'livre',
}));

function Demo() {
    const { selecionados, alternar, limiteAtingido } = useSelecao(20);
    return (
        <div>
            <NumberGrid numeros={numeros} selecionados={selecionados} onToggle={alternar} />
            <p>{selecionados.size} selecionados</p>
            {limiteAtingido && <p role="alert">Limite de 20 cotas atingido</p>}
        </div>
    );
}

describe('NumberGrid', () => {
    it('seleciona e desmarca um número livre', async () => {
        const user = userEvent.setup();
        render(<Demo />);
        const botao = screen.getByRole('button', { name: 'Número 1' });

        expect(botao).toHaveAttribute('aria-pressed', 'false');
        await user.click(botao);
        expect(botao).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByText('1 selecionados')).toBeInTheDocument();

        await user.click(botao);
        expect(botao).toHaveAttribute('aria-pressed', 'false');
        expect(screen.getByText('0 selecionados')).toBeInTheDocument();
    });

    it('número vendido ou seu não é clicável', async () => {
        const user = userEvent.setup();
        render(<Demo />);

        const vendido = screen.getByRole('button', { name: 'Número 2, vendido' });
        const seu = screen.getByRole('button', { name: 'Número 3, seu' });
        expect(vendido).toBeDisabled();
        expect(seu).toBeDisabled();

        await user.click(vendido);
        expect(screen.getByText('0 selecionados')).toBeInTheDocument();
    });

    it('limita a seleção a 20 números', async () => {
        const user = userEvent.setup();
        render(<Demo />);

        for (let n = 4; n <= 30; n++) {
            await user.click(screen.getByRole('button', { name: `Número ${n}` }));
        }

        expect(screen.getByText('20 selecionados')).toBeInTheDocument();
        expect(screen.getByRole('alert')).toHaveTextContent('Limite de 20');
    });

    it('funciona só com teclado (Tab e Enter/Espaço)', async () => {
        const user = userEvent.setup();
        render(<Demo />);

        await user.tab();
        expect(screen.getByRole('button', { name: 'Número 1' })).toHaveFocus();
        await user.keyboard('{Enter}');
        expect(screen.getByText('1 selecionados')).toBeInTheDocument();

        await user.tab(); // pula o vendido (desabilitado) e vai ao 4
        expect(screen.getByRole('button', { name: 'Número 4' })).toHaveFocus();
        await user.keyboard(' ');
        expect(screen.getByText('2 selecionados')).toBeInTheDocument();
    });
});
