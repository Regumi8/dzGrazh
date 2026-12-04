interface StatusProps {
    isOnline: boolean 
}

export function Status({isOnline}: StatusProps) {
    return (
        <p>{isOnline ? 'В сети' : 'Не в сети'}</p>
    )
}