import { http } from "./http";

export type MenuOption = {
    name: string;
    label: string;
};

export const menuApi = {
    getByRole: (roleId: number) =>
        http<MenuOption[]>(`/api/menu/${roleId}`),
};