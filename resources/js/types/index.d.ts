export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: 'organizador' | 'comprador';
}

export interface SharedData {
    auth: { user: AuthUser | null };
    demo: boolean;
    flash: { success: string | null; numeros_indisponiveis: number[] };
    [key: string]: unknown;
}
