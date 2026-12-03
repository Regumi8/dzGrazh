import { useState } from 'react';

export function Counter() {
  const [clicks, setClicks] = useState(0);

  return (
    <div style={{ padding: '10px', textAlign: 'center' }}>
      <p>Вы кликнули {clicks} раз</p>
      <button style={{color: 'black'}} onClick={() => setClicks(clicks + 1)} disabled={clicks >= 10}>Кликни меня!</button>
      {clicks >= 10 && <p>Достигнут максимум</p>}
      <button style={{color: 'black'}} onClick={() => setClicks(clicks - 1)} disabled={clicks == 0}>Кликнуть - 1</button>
      <button style={{color: 'black'}} onClick={() => setClicks(0)} disabled={clicks == 0}>Сбросить</button>
    </div>
  );
}
