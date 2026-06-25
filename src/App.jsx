import Counter from './Counter'
import Batsman from './Batsman'
import fruit from './fruit'
import './App.css'

function App() {
 
function handleClick() {
  alert('Button clicked!')
}

  const handleClick3 = () =>{
    alert('Button 3 clicked!')
  }

  const handleAdd5 = (num) => {
    const result = num + 5;
    alert (result);
  };

  return (
    <>
      <h1>Get started</h1> 
      
<Counter />
      <Batsman />
      <fruit />


      <button onClick={handleClick}>Click me</button>
      <br></br>
        <button onClick={function handleClick2() {
          alert('Button 2 clicked!')
      }}>Click me 2</button>
      <br></br>
      <button onClick={handleClick3}>Click me 3</button>
      <br></br>
      <button onClick={() => alert('Button 4 clicked!')}>Click me 4</button>
      <br></br>
      <button onClick={() => handleAdd5(10)}>Add 5 to 10</button>
    </>
  )
}

export default App
