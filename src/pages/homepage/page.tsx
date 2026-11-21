import { Link } from "react-router-dom";
import { renderNavItems } from "./utils";

import Button from "@uis/button"
import HeroSection from "./sections/hero.section"
import FeaturesSection from "./sections/features.section"
import Footer from "./sections/footer.section"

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