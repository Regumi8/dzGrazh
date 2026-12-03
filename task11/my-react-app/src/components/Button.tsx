interface ButtonProps {
    label: string
    variant?: 'primary' | 'danger'
}

export function Button({label, variant = 'primary'}: ButtonProps) {
    const background = variant === 'primary' ? 'blue' : 'red'

    return (
        <button style={{background}}>
            {label}
        </button>
    )
}