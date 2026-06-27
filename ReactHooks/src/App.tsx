import { useEffect, useState } from 'react';

interface DemoProps {}

export default function Demo({}: DemoProps) {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('count');

    if (savedCount === null) {
      return 0;
    }

    return Number(savedCount);
  });

  useEffect(() => {
    console.log('The count is:', count);

    localStorage.setItem('count', String(count));

    return () => {
      console.log('I am being cleaned up!');
    };
  }, [count]);

  return (
    <>
      <div className="tutorial">
        <h1>Count: {count}</h1>
        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
      </div>
    </>
  );
}