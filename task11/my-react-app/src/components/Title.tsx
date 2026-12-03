interface TitleProps {
    text: string
    color?: string
}

export function Title({text, color = "black"}: TitleProps) {
    return <h2 style={{color}}>{text}</h2>
}