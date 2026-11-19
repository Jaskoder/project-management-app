import { ReactNode } from "react"

type ButtonType = "primary" | "secondary" | "tertiary" | "neutral" | "primary-outline" | "secondary-outline"

type ButtonProps = {
    type: ButtonType
    children: ReactNode
    className?: string
}

const getThemeFor = (type: ButtonType): string => {
    const buttonTypesClassNames = {
        "primary": "bg-primary text-white hover:bg-primary/80 active:scale-[0.99]",
        "secondary": "",
        "tertiary": ""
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

export const Button = ({ className, type, children, ...props }: ButtonProps) => {

    const themeClassName = getThemeFor(type);
    const fullClassNAme = themeClassName.concat(" ", className);
    console.log(fullClassNAme)

    return (
        <BaseButton className={`${fullClassNAme}`} {...props}>
            {children}
        </BaseButton>
    )
}

export default Button