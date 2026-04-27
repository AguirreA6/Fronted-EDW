import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";
import type { AuthResponse } from "../api/auth";

// ── Tipos ──────────────────────────────────────────────────────────────────

type AuthUser = {
    username: string;
    role:     "USER" | "ADMIN";
    roleId:   number;
};

type AuthContextValue = {
    user:    AuthUser | null;
    isAuth:  boolean;
    signIn:  (data: AuthResponse) => void;
    signOut: () => void;
};

// ── Helpers de sesión ──────────────────────────────────────────────────────

const SESSION_KEY = "auth_user";

function saveSession(data: AuthResponse): AuthUser {
    sessionStorage.setItem("token", data.token);
    const user: AuthUser = {
        username: data.username,
        role:     data.role,
        roleId:   data.roleId,
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
}

function clearSession() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem(SESSION_KEY);
}

function loadSession(): AuthUser | null {
    try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
        return null;
    }
}

// ── Contexto ───────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(loadSession);

    const signIn = useCallback((data: AuthResponse) => {
        setUser(saveSession(data));
    }, []);

    const signOut = useCallback(() => {
        clearSession();
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuth: user !== null, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return ctx;
}