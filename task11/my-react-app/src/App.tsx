import { Title } from './components/Title.tsx'
import { Button } from './components/Button.tsx'
import { Card } from './components/Card.tsx'
import { CourseCard } from './components/CourseCard.tsx'
import { Cards } from './components/Cards.tsx'
import { Counter } from './components/Counter.tsx'
import { CourseList, courses } from './components/CourseList.tsx'
import { Status } from './components/Status.tsx'

function App() {
  function habdleSelect(id: number) {
    console.log('Родитель получил выбро', id)
  }

  return (
    <div>
      <Title text='aksdljhfkdslf' color='red'/>
      <Title text='aksdljhfkdslf' color='blue'/>
      <Title text='aksdljhfkdslf' color='green'/>
      <Title text='aksdljhfkdslf' color='pink'/>
      <Title text='aksdljhfkdslf' color='violet'/>
      <Button/>
      <Card title='Моё первое React + TypeScript приложение' body={'лаопырпдлоаврыплдаорыавдлопраывдлопардыаловрпдлоаыврпдлоывардп'.toUpperCase()}/>
      <Cards title='Счетчик'>
        <Counter/>
      </Cards>
      <CourseList/>
      <Status isOnline={true}/>
      
      {courses.map((course) => (
        <CourseCard key={course.id} coursee={course} onSelect={habdleSelect}/>
      ))}
    </div>
  )
}

export default App;