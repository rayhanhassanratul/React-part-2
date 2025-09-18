import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handlesingles = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };

  const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
  };

  const handleSix = () => {
    const updatedRuns = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    setRuns(updatedRuns);
  };
  const handletriple = () => {
    const updatedRuns = runs + 3;
    setRuns(updatedRuns);
  };
  const handledouble = () => {
    const updatedRuns = runs + 2;
    setRuns(updatedRuns);
  };

  return (
    <div>
      <h3>Player : Bangla Batsman</h3>
      <h1>Score : {runs}</h1>
      {runs > 50 && <p>your score 50+</p>}
      {runs > 100 && <p>your score 100+</p>}
      <p>six: {sixes} </p>
      <button onClick={handlesingles}>Singles</button>
      <button onClick={handledouble}>Double</button>
      <button onClick={handletriple}>Triple</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
