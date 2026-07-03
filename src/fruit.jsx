
import { useState } from 'react';

export default function Fruit() {

  const [count, setCount] = useState(0);
  const [countBanana, setCountBanana] = useState(0);    
  const [countMango, setCountMango] = useState(0);

  const handleAddApple = () => { 
    setCount(count + 1);
  }
  const handleAddBanana = () => {
    setCountBanana(countBanana + 1);
  } 
  const handleAddMango = () => {
    setCountMango(countMango + 1);
  } 

  const fruitStyle = {
    color: 'green',
    fontSize: '20px',
    fontWeight: 'bold',
    border: '2px solid green',
    padding: '10px',
    margin: '10px',
    borderRadius: '5px',
  };

  return (
    <div style={fruitStyle}>
      <h2>Fruit Counter</h2>
      <p>Count Apples: {count}</p>
      <p>Count Bananas: {countBanana}</p>
      <p>Count Mangoes: {countMango}</p>
      <br></br>
      <button onClick={handleAddApple}> Add Apple</button>
      <br></br>
      <button onClick={handleAddBanana}> Add Banana</button>
      <br></br>
      <button onClick={handleAddMango}> Add Mango</button>
    </div>
  );

}