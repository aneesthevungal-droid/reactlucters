import React, { useState } from 'react';

const App3 = () => {
  // 1. Initial State: An array of objects
  const [items, setItems] = useState([
    { id: 1, firstName: 'John', lastName: 'Doe', age: 25 },
    { id: 2, firstName: 'Jane', lastName: 'Smith', age: 30 },
    { id: 1, firstName: 'John', lastName: 'Doe', age: 25 },
    { id: 2, firstName: 'Jane', lastName: 'Smith', age: 30 },

  ]);

  // 2. The Handler: Updates a specific field of a specific item
  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    
    // Create a copy of the items array
    const updatedItems = [...items];
    
    // Update the specific field at the specific index
    updatedItems[index][name] = value;
    
    // Set the new state
    setItems(updatedItems);
  };

  // Helper to add a new blank row
  const handleAddItem = () => {
    const newItem = {
      id: Date.now(), // simple unique id
      firstName: '',
      lastName: '',
      age: ''
    };
    setItems([...items, newItem]);
  };

  // Helper to remove a row
  const handleRemoveItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  const handleSubmit = () => {
    console.log('Final Data:', items);
    alert('Check console for saved data!');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Edit Multiple Items</h2>
      
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* 3. Render: Map over the array to create rows */}
          {items.map((item, index) => (
            <tr key={item.id}>
              <td>
                <input
                  type="text"
                  name="firstName" // IMPORTANT: Matches state key
                  value={item.firstName}
                  onChange={(e) => handleInputChange(e, index)}
                />
              </td>
              <td>
                <input
                  type="text"
                  name="lastName" // IMPORTANT: Matches state key
                  value={item.lastName}
                  onChange={(e) => handleInputChange(e, index)}
                />
              </td>
              <td>
                <input
                  type="number"
                  name="age" // IMPORTANT: Matches state key
                  value={item.age}
                  onChange={(e) => handleInputChange(e, index)}
                />
              </td>
              <td>
                <button onClick={() => handleRemoveItem(index)} style={{ color: 'red' }}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleAddItem}>+ Add Item</button>
        <button onClick={handleSubmit} style={{ marginLeft: '10px' }}>Save All</button>
      </div>
    </div>
  );
};

export default App3;