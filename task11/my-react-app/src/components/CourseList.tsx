interface Course {
    id: number 
    title: string
}

export const courses: Course[] = [
    {
        id: 1,
        title: 'HTML'
    },
    {
        id: 2,
        title: 'JS'
    },
    {
        id: 3,
        title: 'TS'
    },
    {
        id: 4,
        title: 'React'
    }
]

export function CourseList() {
    if (courses.length === 0) {
        return <p>Курсов пока нет</p>
    }

    return (
        <ul>
            {courses.map((course) => (
                <li key={course.id}>{course.title}</li>
            ))}
        </ul>
    )
}