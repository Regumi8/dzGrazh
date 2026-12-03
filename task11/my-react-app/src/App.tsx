import { useState } from 'react';

function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Моё первое React + TypeScript приложение</h1>
      <p>Вы кликнули {clicks} раз</p>
      <button onClick={() => setClicks(clicks + 1)} disabled={clicks >= 10}>Кликни меня!</button>
      {clicks >= 10 && <p>Достигнут максимум</p>}
      <button onClick={() => setClicks(0)}>Сбросить</button>
    </div>
  );
}

export default App;
