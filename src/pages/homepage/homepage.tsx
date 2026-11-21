import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import { HouseIcon, Grid2X2, UsersIcon } from "lucide-react";
import { HeroSection, FeaturesSection, Footer } from "../components";

import Button from "../../components/uis/button";

type NavItem = {
    to: string
    label: string
    icon: LucideIcon
}

const createNavItem = (to: string, label: string, icon: LucideIcon): NavItem => {
    return {
        to,
        label,
        icon
    }
}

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

export default function HomePage() {
    return (
        <div className="homepage min-h-screen max-w-7xl mx-auto border-r border-l border-solid border-line">
            <div className="nav-bar flex items-center justify-between p-4 h-16 border-b  border-b-line">
                <div className="logo">
                    <a href="#" className="text-primary font-semibold text-xl">Parexa</a>
                </div>
                <div className="nav-list flex items-center justify-center gap-4">
                    {renderNavItems()}
                </div>
                <div className="actions">
                    <Button styleType="primary" className="w-32">
                        <Link to={"/auth/signin"}>
                            Sign in
                        </Link>
                    </Button>
                </div>
            </div>
            <HeroSection />
            <FeaturesSection />
            <Footer />
        </div>
    )
}