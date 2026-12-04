import type { ReactNode } from 'react'

interface CardsProps {
    title: string 
    children: ReactNode
}

export function Cards({title, children}: CardsProps) {
    return (
        <div style={{border: '1px solid red'}}>
            <h2 style={{border: '1px solid green'}}>{title}</h2>
            {children}
        </div>
    )
}