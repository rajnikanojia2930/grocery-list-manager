import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GroceryList from './components/GroceryList';
import AddItem from './components/AddItem';

function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="mt-4">Grocery List Manager</h2>
        <Routes>
          <Route path="/" element={<GroceryList />} />
          <Route path="/add" element={<AddItem />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
