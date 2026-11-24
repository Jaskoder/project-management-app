import { type LucideIcon } from "lucide-react"
import { View } from "../config/profile.config"

type OptionProps = {
    title : string,
    description : string,
    icon : LucideIcon | null,
    onClick : () => void
}

export default function Option({ title, description, icon: Icon, onClick }: OptionProps) {
    return (
        <div className="bg-surface-lowest h-20 rounded py-2 px-4 my-1 w-full cursor-pointer" onClick={onClick}>
            <div className="mb-1">
                {Icon && <Icon />}
                <h3>{title}</h3>
            </div>
            <p className="text-muted text-sm">
                {description}
            </p>
        </div>
    )
}