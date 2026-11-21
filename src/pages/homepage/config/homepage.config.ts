import { type LucideIcon } from "lucide-react"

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

export {
    createNavItem,
    type NavItem
}