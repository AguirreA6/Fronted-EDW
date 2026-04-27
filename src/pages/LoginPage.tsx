import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/auth";

type Tab = "login" | "register";

export default function LoginPage() {
    const { signIn } = useAuth();

    const [tab,      setTab]      = useState<Tab>("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading,  setLoading]  = useState(false);
    const [error,    setError]    = useState<string | null>(null);
    const [success,  setSuccess]  = useState<string | null>(null);

    function reset() {
        setUsername("");
        setPassword("");
        setError(null);
        setSuccess(null);
    }

    function switchTab(t: Tab) {
        setTab(t);
        reset();
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            if (tab === "login") {
                const data = await authApi.login({ username, password });
                signIn(data);               // redirige automáticamente via App
            } else {
                const data = await authApi.register({ username, password });
                signIn(data);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error inesperado");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">

                {/* Header */}
                <div className="bg-black px-8 py-7 text-center">
                    <h1 className="text-2xl font-bold text-white tracking-tight">MiniPOS</h1>
                    <p className="text-gray-400 text-sm mt-1">Gestión de actividades</p>
                </div>

                {/* Tabs */}
                <div className="flex border-b">
                    {(["login", "register"] as Tab[]).map((t) => (
                        <button
                            key={t}
                            onClick={() => switchTab(t)}
                            className={`flex-1 py-3 text-sm font-medium transition-colors ${
                                tab === t
                                    ? "border-b-2 border-black text-black"
                                    : "text-gray-400 hover:text-gray-600"
                            }`}
                        >
                            {t === "login" ? "Iniciar sesión" : "Registrarse"}
                        </button>
                    ))}
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="px-8 py-7 space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Usuario
                        </label>
                        <input
                            type="text"
                            autoComplete="username"
                            required
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                                       focus:outline-none focus:ring-2 focus:ring-black"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            autoComplete={tab === "login" ? "current-password" : "new-password"}
                            required
                            minLength={6}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                                       focus:outline-none focus:ring-2 focus:ring-black"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                        />
                        {tab === "register" && (
                            <p className="text-xs text-gray-400 mt-1">Mínimo 6 caracteres</p>
                        )}
                    </div>

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                            {error}
                        </p>
                    )}
                    {success && (
                        <p className="text-sm text-green-600 bg-green-50 rounded-lg px-3 py-2">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-black py-2.5 text-sm font-semibold
                                   text-white hover:bg-gray-800 disabled:opacity-50 transition-colors"
                    >
                        {loading
                            ? "Cargando…"
                            : tab === "login" ? "Entrar" : "Crear cuenta"}
                    </button>
                </form>

                {/* Hint de roles (útil en dev/demo) */}
                <div className="px-8 pb-6">
                    <p className="text-xs text-gray-400 text-center">
                        Roles disponibles:{" "}
                        <span className="font-medium text-gray-600">USER</span>
                        {" · "}
                        <span className="font-medium text-gray-600">ADMIN</span>
                    </p>
                </div>
            </div>
        </div>
    );
}