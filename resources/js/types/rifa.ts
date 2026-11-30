export interface RifaResumo {
    id: number;
    titulo: string;
    preco: number;
    data_sorteio: string | null;
    imagem: string | null;
    total: number;
    livres: number;
}

export interface PaginaLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Paginado<T> {
    data: T[];
    links: PaginaLink[];
    current_page: number;
    last_page: number;
    total: number;
}

export type EstadoNumero = 'livre' | 'vendido' | 'meu';

export interface NumeroRifa {
    numero: number;
    status: EstadoNumero;
}

export interface RifaDetalhe {
    id: number;
    titulo: string;
    premiacao: string;
    preco: number;
    data_sorteio: string | null;
    hora_sorteio: string | null;
    imagem: string | null;
    total: number;
    ativado: boolean;
    organizador: string;
}

export interface CotasDaRifa {
    rifa_id: number;
    titulo: string;
    ativa: boolean;
    data_sorteio: string | null;
    total: number;
    numeros: number[];
    chance: number;
}

export interface MinhaRifa {
    id: number;
    titulo: string;
    ativa: boolean;
    preco: number;
    total: number;
    vendidos: number;
    arrecadado: number;
}
