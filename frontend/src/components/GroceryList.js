import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const GroceryList = () => {
  const [items, setItems] = useState([]);
  const API = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${API}/groceries`).then(res => setItems(res.data));
  }, []);

  const toggleBought = (id) => {
    axios.put(`${API}/groceries/${id}`).then(res => {
      setItems(items.map(item => item._id === id ? res.data : item));
    });
  };

  const deleteItem = (id) => {
    axios.delete(`${API}/groceries/${id}`).then(() => {
      setItems(items.filter(item => item._id !== id));
    });
  };

  return (
    <div>
      <Link to="/add" className="btn btn-primary my-3">Add Item</Link>
      <ul className="list-group">
        {items.map(item => (
          <li key={item._id} className="list-group-item d-flex justify-content-between">
            <span style={{ textDecoration: item.bought ? 'line-through' : 'none' }}>
              {item.name}
            </span>
            <div>
              <button onClick={() => toggleBought(item._id)} className="btn btn-sm btn-success mx-1">
                {item.bought ? 'Unmark' : 'Mark as Bought'}
              </button>
              <button onClick={() => deleteItem(item._id)} className="btn btn-sm btn-danger">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GroceryList;
