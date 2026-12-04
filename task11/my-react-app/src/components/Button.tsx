export function Button() {
    function handleClick() {
        console.log('Кнопка нажата')
    }

    return (
        <button onClick={() => {handleClick()}}>
            Кнопка
        </button>
    )
}