import { Title } from './components/Title.tsx'
import { Button } from './components/Button.tsx'
import { Card } from './components/Card.tsx'

function App() {

  return (
    <div>
      <Title text='aksdljhfkdslf' color='red'/>
      <Title text='aksdljhfkdslf' color='blue'/>
      <Title text='aksdljhfkdslf' color='green'/>
      <Title text='aksdljhfkdslf' color='pink'/>
      <Title text='aksdljhfkdslf' color='violet'/>
      <Button label='Сохранить'/>
      <Button label='Удалить' variant='danger'/>
      <Card title='Моё первое React + TypeScript приложение' body={'лаопырпдлоаврыплдаорыавдлопраывдлопардыаловрпдлоаыврпдлоывардп'.toUpperCase()}/>
    </div>
  );
}

export default App;
