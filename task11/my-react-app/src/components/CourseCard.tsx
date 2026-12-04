export interface Course {
    id: number 
    title: string  
}

interface CourseCardProps {
    coursee: Course
    onSelect: (id: number) => void
}

export function CourseCard({coursee, onSelect}: CourseCardProps) {
    return (
        <div>
            <h2>{coursee.title}</h2>
            <button onClick={() => {onSelect(coursee.id)}}>Выбрать</button>
        </div>
    )
}