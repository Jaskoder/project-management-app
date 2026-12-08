import {
    FolderKanban,
    Grid2X2,
    MoonIcon,
    Settings,
    SidebarCloseIcon,
    SidebarOpenIcon,
    UserIcon,
    Users2Icon,
    type LucideIcon,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { sidebarStore } from "@app/store/sidebar.store";
import { useAuth } from "@/hooks/auth.hook";
import Button, { type ButtonProps } from "@uis/button"
type NavItem = {
    icon: LucideIcon;
    label: string;
    to: string;
};

type NavSection = {
    title: string;
    items: NavItem[];
};

type IconButtonProps = ButtonProps & {
    icon: LucideIcon;
    label: string; // accessible name + tooltip
};

type NavLinkProps = {
    item: NavItem
    collapsed: boolean
}

type AvatarProps = {
    photoUrl?: string | null;
    name: string;
}

const navSections: NavSection[] = [
    {
        title: "Overview",
        items: [
            { icon: Grid2X2, label: "Dashboard", to: "/app/dashboard" },
            { icon: FolderKanban, label: "Projects", to: "/app/projects" },
        ],
    },
    {
        title: "People",
        items: [
            { icon: Users2Icon, label: "Teams", to: "/app/teams" },
            { icon: UserIcon, label: "Members", to: "/app/members" },
        ],
    },
];



function IconButton({ icon: Icon, label, className = "", ...props }: IconButtonProps) {
    return (
        <Button
            type="button"
            styleType="neutral"
            aria-label={label}
            title={label}
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${className}`}
            {...props}
        >
            <Icon className="text-muted" height={16} width={16} />
        </Button>
    );
}

function NavLinkItem({ item: { icon: Icon, label, to }, collapsed }: NavLinkProps) {

    const { pathname } = useLocation();
    const isActive = () => {
        const isTo = pathname === to || pathname.startsWith(`${to}/`);
        const isDashboard = label === "Dashboard";

        return isTo || (isDashboard && pathname === "/app")
    }
    const active =  isActive() //pathname === to || pathname.startsWith(`${to}/`) || pathname === "/app";

    return (
        <li>
            <Link
                to={to}
                title={collapsed ? label : undefined}
                aria-current={active ? "page" : undefined}
                className={`flex h-10 items-center gap-3 rounded-lg text-sm font-medium transition-colors ${collapsed ? "justify-center" : "px-3"
                    } ${active
                        ? "bg-primary-container text-primary"
                        : "text-muted hover:bg-surface-high hover:text-on-background"
                    }`}
            >
                <Icon height={18} width={18} className="shrink-0" />
                <span className={collapsed ? "sr-only" : "truncate"}>
                    {label}
                </span>
            </Link>
        </li>
    );
}

function Avatar({ photoUrl, name }: AvatarProps) {
    const initials = name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("") || "?";

    return photoUrl ? (
        <img
            src={photoUrl}
            alt=""
            className="h-8 w-8 shrink-0 rounded-full object-cover"
        />
    ) : (
        <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-container text-xs font-semibold text-primary"
        >
            {initials}
        </span>
    );
}

export default function Sidebar() {
    const { open, toogle } = sidebarStore();
    const { loading, profile } = useAuth();

    const collapsed = !open;
    const fullName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ");

    return (
        <aside className={`flex h-screen shrink-0 flex-col border-r border-line bg-surface px-3 transition-[width] duration-200 ${open ? "w-64" : "w-20"}`}>
            {/* HEADER */}
            <div className={`flex h-14 items-center ${collapsed ? "justify-center" : "justify-between"}`}>
                {open && <Link to="/app" className="px-1 text-lg font-semibold text-primary"> Parexa </Link>}
                <div className="flex items-center gap-1">
                    {open && <IconButton icon={MoonIcon} label="Toggle theme" />}
                    <IconButton
                        icon={open ? SidebarCloseIcon : SidebarOpenIcon}
                        label={open ? "Collapse sidebar" : "Expand sidebar"}
                        aria-expanded={open}
                        onClick={() => toogle()}
                    />
                </div>
            </div>

            {/* NAVIGATION */}
            <nav aria-label="Main" className="flex-1 overflow-y-auto py-2">
                {navSections.map((section, index) => (
                    <div key={section.title} className="mb-4">
                        {open ? (
                            <h2 className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted">
                                {section.title}
                            </h2>
                        ) : (
                            index > 0 && <hr className="mx-3 mb-2 border-line" />
                        )}
                        <ul className="flex flex-col gap-1">
                            {section.items.map((item) => (
                                <NavLinkItem
                                    key={item.to}
                                    item={item}
                                    collapsed={collapsed}
                                />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            {/* PROFILE */}
            <div className="border-t border-line py-3">
                <div className={`flex items-center gap-2 rounded-lg bg-surface-high p-2 ${collapsed ? "flex-col" : ""}`}>
                    {loading ? (
                        <div className="flex flex-1 items-center gap-2">
                            <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-surface-lowest" />
                            {open && (
                                <div className="h-3 w-24 animate-pulse rounded bg-surface-lowest" />
                            )}
                        </div>
                    ) : (
                        <Link
                            to="/app/profile"
                            title={collapsed ? fullName : undefined}
                            className="flex min-w-0 flex-1 items-center gap-2"
                        >
                            <Avatar
                                photoUrl={profile?.photo_url}
                                name={fullName}
                            />
                            <span className={collapsed ? "sr-only" : "min-w-0"}>
                                <span className="block truncate text-sm font-medium text-on-background">
                                    {fullName}
                                </span>
                                <span className="block truncate text-xs text-muted">
                                    {profile?.email}
                                </span>
                            </span>
                        </Link>
                    )}
                    <Link
                        to="/app/settings"
                        aria-label="Settings"
                        title="Settings"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-lowest hover:text-on-background"
                    >
                        <Settings height={16} width={16} />
                    </Link>
                </div>
            </div>
        </aside>
    );
}