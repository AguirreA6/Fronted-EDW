import type { MenuOption } from "../api/menu";

type Props = {
    current:    string;
    onChange:   (page: string) => void;
    menuOptions: MenuOption[];
    username:   string;
    role:       "USER" | "ADMIN";
    onSignOut:  () => void;
};

export default function SidebarMenu({
    current,
    onChange,
    menuOptions,
    username,
    role,
    onSignOut,
}: Props) {
    return (
        <div className="flex flex-col h-full min-h-screen">

            {/* Logo */}
            <div className="mb-6">
                <h2 className="text-xl font-bold">MiniPOS</h2>
            </div>

            {/* Navegación — ocupa el espacio central */}
            <nav className="flex flex-col gap-1 flex-1">
                {menuOptions.map((mo) => (
                    <button
                        key={mo.name}
                        className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            current === mo.name
                                ? "bg-black text-white"
                                : "text-gray-700 hover:bg-gray-100"
                        }`}
                        onClick={() => onChange(mo.name)}
                    >
                        {mo.label}
                    </button>
                ))}
            </nav>

            {/* Footer: info de usuario + logout */}
            <div className="border-t pt-4 mt-4 space-y-3">
                <div>
                    <p className="text-sm font-medium text-gray-800 truncate">{username}</p>
                    <span
                        className={`inline-block mt-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                            role === "ADMIN"
                                ? "bg-black text-white"
                                : "bg-gray-200 text-gray-700"
                        }`}
                    >
                        {role}
                    </span>
                </div>
                <button
                    onClick={onSignOut}
                    className="w-full text-left text-sm text-red-600 hover:text-red-800
                               px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
}