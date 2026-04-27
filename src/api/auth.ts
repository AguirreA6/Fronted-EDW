import { API_URL } from "./http";

export type AuthResponse = {
    token:    string;
    username: string;
    role:     "USER" | "ADMIN";
    roleId:   number;
};

export type LoginDto = {
    username: string;
    password: string;
};

export type RegisterDto = {
    username: string;
    password: string;
};

async function post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${API_URL}${path}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(body),
    });
    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `HTTP ${res.status}`);
    }
    return res.json() as Promise<T>;
}

export const authApi = {
    login:    (dto: LoginDto)    => post<AuthResponse>("/api/auth/login",    dto),
    register: (dto: RegisterDto) => post<AuthResponse>("/api/auth/register", dto),
};