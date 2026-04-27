import { useQuery } from "@tanstack/react-query";
import { menuApi } from "./menu";

const keys = {
    byRole: (roleId: number) => ["menu", roleId] as const,
};

export function useMenu(roleId: number) {
    return useQuery({
        queryKey: keys.byRole(roleId),
        queryFn: () => menuApi.getByRole(roleId),
        // No refetchear en foco: las opciones de menú son estables
        refetchOnWindowFocus: false,
    });
}