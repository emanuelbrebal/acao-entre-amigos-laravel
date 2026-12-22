import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import ConfirmarCompraModal from '@/components/confirmar-compra-modal';

const base = { numeros: [3, 7, 12], preco: 12.5, onConfirmar: vi.fn(), onCancelar: vi.fn() };

describe('ConfirmarCompraModal', () => {
    it('mostra o aviso de demonstração, os números e o total correto', () => {
        render(<ConfirmarCompraModal {...base} processando={false} />);

        expect(screen.getByText('Demonstração: nenhum pagamento é real.')).toBeInTheDocument();
        expect(screen.getByText('3, 7, 12')).toBeInTheDocument();
        // 3 números x R$ 12,50
        expect(screen.getByText(/37,50/)).toBeInTheDocument();
    });

    it('desabilita os botões enquanto envia (sem duplo clique)', async () => {
        const onConfirmar = vi.fn();
        const user = userEvent.setup();
        render(<ConfirmarCompraModal {...base} onConfirmar={onConfirmar} processando />);

        const botao = screen.getByRole('button', { name: 'Enviando...' });
        expect(botao).toBeDisabled();
        await user.click(botao);
        await user.click(botao);
        expect(onConfirmar).not.toHaveBeenCalled();
    });

    it('confirma uma vez e cancela com Escape', async () => {
        const onConfirmar = vi.fn();
        const onCancelar = vi.fn();
        const user = userEvent.setup();
        render(
            <ConfirmarCompraModal
                {...base}
                onConfirmar={onConfirmar}
                onCancelar={onCancelar}
                processando={false}
            />,
        );

        await user.click(screen.getByRole('button', { name: 'Confirmar compra' }));
        expect(onConfirmar).toHaveBeenCalledTimes(1);
        await user.keyboard('{Escape}');
        expect(onCancelar).toHaveBeenCalled();
    });
});
