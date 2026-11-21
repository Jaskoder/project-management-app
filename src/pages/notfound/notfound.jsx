import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import GradientContainer from "../../components/uis/gradientbg";

export default function NotFoundPage() {
    return (
        <GradientContainer className="flex items-center justify-center">
            <div className="overflow-hidden flex flex-col items-center justify-center gap-4 relative z-10">
                <div className="animate-spin">
                    <Compass height={48} width={48} />
                </div>
                <h2 className="text-muted text-8xl font-semibold">
                    404
                </h2>
                <p className="text-md">
                    Looks like you got lost, click <Link to={"/"} className="text-primary-container">Here</Link> to find your way back
                </p>
            </div>
        </GradientContainer>
    )
}