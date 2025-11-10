import React from 'react';

import './App.css';
import Imageslider from './components/Imageslider';
function App() {
  return (
    <div className="App">

      <Imageslider url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"10"}
      />

    </div>
  );
}

export default App;
