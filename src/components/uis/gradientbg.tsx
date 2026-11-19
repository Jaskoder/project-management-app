import { ReactNode } from "react";

type Props = {
    className? : string
    children? : ReactNode
}

export default function GradientContainer({className, children} : Props) {

    const fullClassName = "min-h-160 relative p-10 overflow-hidden bg-background".concat(" ", className || "");
    return (
        <div className={fullClassName}>

            <div className="pointer-events-none absolute inset-0 
        bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] 
        bg-[size:64px_64px]
        [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_40%,transparent_100%)] opacity-60">
            </div>

            <div className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]">
            </div>
            {children}
        </div>
    )
}