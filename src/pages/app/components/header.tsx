import { type ReactNode } from "react"

type HeaderProps = {
    title: string
    description?: string
    children?: ReactNode
}

export default function Header({ title, description, children }: HeaderProps) {
    return (
        <div className="header flex items-center justify-between py-2 ">
            <div className="flex items-start justify-center flex-col gap-2">
                <h2 className="text-4xl text-primary">{title}</h2>
                <span className="w-20 h-1.5 rounded mt- bg-primary"></span>
                {description && (
                    <p className="text-xl text-muted">{description}</p>
                )}
            </div>
            <div>
                {children}
            </div>
        </div>
    )
}