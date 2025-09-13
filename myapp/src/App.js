import React from 'react';
import './App.css';
import Counter from './Counter.js';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to the Counter App</h1>
        <p>Click the buttons to increase or decrease the count.</p>
        <h1>React Counter (Class Component)</h1>
        <Counter />
      </header>
    </div>
  );
}

export default App;
