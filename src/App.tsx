import { useState } from "react";
import "./App.css";

// Páginas
import DepartamentPage    from "./pages/DepartamentPage";
import CustomersPage      from "./pages/CustomersPage";
import TestMenuOptionPage from "./pages/TestMenuOptionPage";
import AboutPage          from "./pages/AboutPage";
import LoginPage          from "./pages/LoginPage";

// Layout y navegación
import MainLayout  from "./layouts/MainLayout";
import SidebarMenu from "./components/SidebarMenu";

// Auth
import { useAuth } from "./context/AuthContext";

// Hook de menú dinámico
import { useMenu } from "./api/menu.queries";

// ── Renderizado de contenido por página ────────────────────────────────────

function renderContent(page: string) {
    switch (page) {
        case "activities":  return <CustomersPage />;
        case "departments": return <DepartamentPage />;
        case "tmo":         return <TestMenuOptionPage />;
        case "about":       return <AboutPage />;
        default:            return <CustomersPage />;
    }
}

// ── App principal (usuario autenticado) ────────────────────────────────────

function AuthenticatedApp() {
    const { user, signOut }                      = useAuth();
    const [page, setPage]                        = useState("activities");
    const { data: menuOptions = [], isLoading }  = useMenu(user!.roleId);

    return (
        <MainLayout
            sidebar={
                isLoading
                    ? <p className="text-sm text-gray-400 p-4">Cargando menú…</p>
                    : <SidebarMenu
                          current={page}
                          onChange={setPage}
                          menuOptions={menuOptions}
                          username={user!.username}
                          role={user!.role}
                          onSignOut={signOut}
                      />
            }
            content={renderContent(page)}
        />
    );
}

// ── Raíz ───────────────────────────────────────────────────────────────────

export default function App() {
    const { isAuth } = useAuth();
    return isAuth ? <AuthenticatedApp /> : <LoginPage />;
}
