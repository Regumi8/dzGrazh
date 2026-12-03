import { useState } from 'react'
import { Counter } from './Counter.tsx'


interface CardProps {
    title: string 
    body: string 
}

export function Card({title, body}: CardProps) {
    const [isVisible, setIsVisible] = useState(false)
    return (
        <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center', 
            marginTop: '50px',
            overflow: 'hidden', 
            wordBreak: 'break-word'
        }}>
            <button style={{color: 'black', width: '200px', marginBottom: '10px'}} onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Удалить' : 'Создать'}
            </button>
            {isVisible ? (
                <article style={{
                    width: '200px', 
                    height: '400px', 
                    borderRadius: '10px',
                    border: '1px solid black',
                    padding: '10px',
                    boxSizing: 'border-box',
                    backgroundColor: '#1e1e1e',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'}}>
                    <header style={{}}>
                        <h2 style={{ fontSize: '18px', margin: '0 0 10px 0' }}>{title}</h2>
                        <p style={{ fontSize: '14px', margin: 0 }}>{body}</p>
                    </header>
                    <Counter/>
                </article>
            ) : null}
        </div>
    )
}