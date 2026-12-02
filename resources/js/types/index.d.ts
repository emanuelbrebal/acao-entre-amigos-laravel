export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: 'organizador' | 'comprador';
}

export interface SharedData {
    auth: { user: AuthUser | null };
    [key: string]: unknown;
}
