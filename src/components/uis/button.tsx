import { ButtonHTMLAttributes, HtmlHTMLAttributes, ReactNode } from "react"

type ButtonType = "primary" | "secondary" | "tertiary" | "neutral" | "primary-outline" | "secondary-outline"

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    styleType?: ButtonType
    children?: ReactNode
    className?: string
}

const getThemeFor = (type: ButtonType): string => {
    const buttonTypesClassNames: Record<ButtonType, string> = {
        "primary": "bg-primary text-white hover:bg-primary/80 active:scale-[0.99]",
        "secondary": "bg-secondary text-white hover:bg-secondary/80 active:scale-[0.99]",
        "tertiary": "bg-tertiary text-white hover:bg-tertiary/80 active:scale-[0.99]",
        "neutral": "text-white hover:bg-neutral/80 active:scale-[0.99]",
        "primary-outline": "bg-transparent border border-primary text-primary hover:bg-primary/10",
        "secondary-outline": "bg-transparent border border-secondary text-secondary hover:bg-secondary/10",
    }
    return buttonTypesClassNames[type]
}

export const BaseButton = ({ className, children, ...props }) => {
    return (
        <button className={`${className} h-10 p-2 text-xs rounded`} {...props}>
            {children}
        </button>
    )
}

export const Button = ({ className, styleType, children, ...props }: ButtonProps) => {

    const themeClassName = getThemeFor(styleType) || "";
    const fullClassNAme = themeClassName.concat(" ", className);

    return (
        <BaseButton className={`${fullClassNAme}`} {...props}>
            {children}
        </BaseButton>
    )
}

export default Button