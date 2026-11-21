import GradientContainer from "../../../components/uis/gradientbg";

export default function AuthLayout({children}) {
    return (
        <div className="h-screen max-w-7xl mx-auto border-x border-line">
            <GradientContainer>
                {children}
            </GradientContainer>
        </div>
    )
}