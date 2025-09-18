import { useState } from "react";
import "./App.css";
import "./counter";
import Counter from "./counter";
import Batsman from "./batsman";

function App() {
  function handleClick() {
    alert("i am clicked");
  }

  const clickME3 = () => {
    alert("click 3 done");
  };

  const clickME4 = () => {
    alert("click 4 done");
  };

  const add5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>
      <Counter></Counter>
      <Batsman></Batsman>

      {/* option 1 */}
      <button onClick={handleClick}>Click me </button>
      {/* option 2 */}
      <button
        onClick={function clickME2() {
          alert("clicked 2");
        }}
      >
        Click me 2
      </button>
      {/* option 3 */}
      <button onClick={clickME3}>Click me 3 </button>
      {/* option 4 */}
      <button onClick={clickME4}>Click me 4</button>
      {/* inline shortcut version */}
      <button onClick={() => alert("inline click 4 done")}>
        Click me 4 inline
      </button>
      {/* add 5 */}
      <button
        onClick={() => {
          add5(8);
        }}
      >
        add 5{" "}
      </button>
    </>
  );
}

export default App;
