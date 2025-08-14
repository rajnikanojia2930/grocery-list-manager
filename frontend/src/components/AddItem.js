import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddItem = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const API = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/groceries`, { name });
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label>Item Name</label>
        <input type="text" className="form-control" value={name}
               onChange={(e) => setName(e.target.value)} required />
      </div>
      <button type="submit" className="btn btn-success">Add</button>
    </form>
  );
};

export default AddItem;
