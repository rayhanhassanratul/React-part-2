import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };

  const handleMul = () => {
    const newMul = count * 2;
    setCount(newMul);
  };

  const counterStyle = {
    border: "2px solid blue",
  };

  return (
    <div style={counterStyle}>
      <h3>count : {count} </h3>
      <button onClick={handleAdd}> Add</button>
      <button onClick={handleMul}> multiple</button>
    </div>
  );
}
