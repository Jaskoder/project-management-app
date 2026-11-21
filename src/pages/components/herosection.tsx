import { Link } from "react-router-dom";
import Button from "../../components/uis/button";
import HeroIllustration from "./heroillustration";

export default function HeroSection() {
    return (
        <div className="hero relative min-h-170 flex items-center justify-between p-10 overflow-hidden bg-background border-b border-b-line">

            {/* MOTIF GRILLE - avec ta couleur line */}
            <div className="pointer-events-none absolute inset-0 
        bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] 
        bg-[size:64px_64px]
        [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_40%,transparent_100%)] opacity-60">
            </div>

            {/* HALO VERT - avec ton primary */}
            <div className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]">
            </div>

            <div className="text relative z-10">
                <h1 className="hero-heading text-on-background">
                    <span className="particule">Here is <br /></span>
                    <span className="app-name text-primary">Parexa</span>
                </h1>
                <p className="text-xl max-w-lg pt-4 text-on-muted">
                    A software that eases your projects management process. Create teams and members, add teams to projects, watch every detail in your path to completing your projects
                </p>
                <div className="pt-8" >
                    <Button styleType="primary" className="w-44">
                        <Link to={"/app"}>
                            Get started
                        </Link>
                    </Button>
                </div>
            </div>
            <HeroIllustration/>
        </div>
    )
}