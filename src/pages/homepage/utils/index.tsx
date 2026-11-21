import { HouseIcon, Grid2X2, UsersIcon } from "lucide-react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { NavItem, createNavItem } from "../config/homepage.config";

const renderNavItems = () => {
    const items: NavItem[] = [
        createNavItem("/", "Home", HouseIcon),
        createNavItem("features", "Features", Grid2X2),
        createNavItem("feedbacks", "The say", UsersIcon)
    ]

    const navItems: ReactNode[] = []

    items.forEach(({ to, label, icon: Icon }: NavItem) => {
        navItems.push(
            <li className="flex items-center justify-start gap-2">
                <Icon height={16} width={16} />
                <Link className="text-xs hover:text-primary" to={to}>{label}</Link>
            </li>
        )
    });

    return navItems;
}

export {renderNavItems}