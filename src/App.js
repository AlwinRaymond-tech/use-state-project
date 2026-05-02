import React from "react";
import Counter from "./components/counter";
import RandomCount from "./components/randomcount";
import "./App.css";

function App() {
  return (
    <div className="app">
      <video autoPlay loop muted className="bg-video">
        <source src="/polygon-wave.mp4" type="video/mp4" />
      </video>

      <div className="content">
        <h1>React useState Projects</h1>

        <Counter />
        <RandomCount />
      </div>
    </div>
  );
}

export default App;