// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './component/Home';
import Dynamic from './component/Dynamic';
import NewTask from './component/NewTask';



function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dynamic" element={<Dynamic />} />
          <Route path="/newtask" element={<NewTask />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;