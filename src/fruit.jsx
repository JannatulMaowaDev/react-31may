import { useState } from 'react';


export default function Fruit() {

  const [fruit, setFruit] = useState(0);

  const handleFruit = () => {
    const updatedFruit = fruit + 1;
    setFruit(updatedFruit);
  }

  return (
    <div>
      <h2>Fruit Counter</h2>
      <p>Fruit: {fruit}</p>
      <button onClick={handleFruit}>Add Fruit</button>
    </div>
  );

}