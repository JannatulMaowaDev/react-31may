import { useState } from 'react';

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [fours, setFours] = useState(0);
  const [sixes, setSixes] = useState(0);

const handleSingle = () => {
const updatedRuns = runs + 1;
setRuns(updatedRuns);
  };

  const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
    setFours(fours + 1);
  };

  const handleSix = () => {
    const updatedRuns = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    setRuns(updatedRuns);

  };

  return (
    <div>
      <h1>Player:Bangladeshi </h1>
      {
        runs > 50 && <p>Congratulations! You have scored a half-century!  </p>
}

      <p>Score: {runs}</p>
      <p>Sixes: {sixes}</p>
      <p>Fours: {fours}</p>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}