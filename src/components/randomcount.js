import React, { useState } from "react";

function RandomCount() {
  const [number, setNumber] = useState(null);

  function generateNumber() {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  }

  function resetNumber() {
    setNumber(null);
  }

  return (
    <div>
      <h2>Project 2: Random Number Generator</h2>

      {number === null ? (
        <p>No number generated yet</p>
      ) : (
        <h1>{number}</h1>
      )}

      <button onClick={generateNumber}>
        Generate Random Number
      </button>

      <button onClick={resetNumber}>
        Reset
      </button>
    </div>
  );
}

export default RandomCount;