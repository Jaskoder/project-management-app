import { Link } from "react-router-dom";
import Button from "../../../components/uis/button";
import HeroIllustration from "../components/hero.illustration";
import GradientContainer from "@/components/uis/gradientbg";

export default function HeroSection() {
    return (
        <div className="hero relative min-h-170 flex items-center justify-between p-10 overflow-hidden bg-background border-b border-b-line">
            <GradientContainer>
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
            </GradientContainer>
            <HeroIllustration />
        </div>
    )
}