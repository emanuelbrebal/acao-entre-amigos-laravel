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
