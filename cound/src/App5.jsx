import React, { useState } from 'react';
function App5(){
    return(<>
    <InlineEdit/>
    <AdvancedTable/>
    
    </>)
}

const InlineEdit = ({ value, onSave, type = "text" }) => {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  // Handle switching to edit mode
  const handleDoubleClick = () => {
    setEditing(true);
  };

  // Handle saving data
  const handleBlur = () => {
    setEditing(false);
    onSave(tempValue); // Send new value to parent
  };

  // Handle "Enter" key to save
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setEditing(false);
      onSave(tempValue);
    }
  };

  return (
    <div onDoubleClick={handleDoubleClick} style={{ cursor: 'pointer', padding: '5px', border: editing ? '1px solid blue' : '1px solid transparent' }}>
      {editing ? (
        <input
          type={type}
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          autoFocus
          style={{ width: '100%', boxSizing: 'border-box' }}
        />
      ) : (
        <span>{value}</span>
      )}
    </div>
  );
};

// --- Usage in Parent Component ---
const AdvancedTable = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob', role: 'User' },
  ]);

  const updateField = (id, field, newValue) => {
    setUsers(users.map(u => u.id === id ? { ...u, [field]: newValue } : u));
    console.log(`Saved ID ${id}: ${field} = ${newValue}`);
  };

  return (
    <table border="1" cellPadding="10">
      <thead><tr><th>Name (Double Click)</th><th>Role</th></tr></thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>
              <InlineEdit 
                value={user.name} 
                onSave={(val) => updateField(user.id, 'name', val)} 
              />
            </td>
            <td>{user.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default App5;