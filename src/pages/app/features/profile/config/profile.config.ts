import { type LucideIcon } from "lucide-react";

export type ProfileOption = {
    title: string;
    description: string;
    view: View;
    icon?: LucideIcon | null;
};

export type View = null | string;

const createProfileOption = (
    title: string,
    description: string,
    view: string,
    icon: LucideIcon | null = null
): ProfileOption => {
    return { title, description, view, icon };
};

export const profileOptions: ProfileOption[] = [
    createProfileOption("Names and Ids", "View and edit your names, username", "names"),
    createProfileOption("Password & Security", "Update your credentials and secure your account", "security")
];
