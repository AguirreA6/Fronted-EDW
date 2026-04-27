export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

/** Lee el token guardado en sessionStorage (lo escribe AuthContext al hacer login). */
function getToken(): string | null {
    return sessionStorage.getItem("token");
}

export async function http<T>(path: string, options?: RequestInit): Promise<T> {
    const token = getToken();

    const res = await fetch(`${API_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options?.headers ?? {}),
        },
        ...options,
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `HTTP ${res.status}`);
    }

    if (res.status === 204) return undefined as T;

    return res.json() as Promise<T>;
}