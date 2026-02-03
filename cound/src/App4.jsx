import React, { useState, useEffect } from 'react';

const App4 = () => {
  // 1. Invoice State
  const [invoice, setInvoice] = useState({
    id: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    clientName: '',
    clientEmail: '',
    notes: '',
    taxRate: 10, // Percentage
    items: [
      { id: 1, description: 'Web Development Services', quantity: 1, price: 500 },
      { id: 2, description: 'Hosting Setup', quantity: 1, price: 150 },
    ],
  });

  // 2. Formatting Helper (Currency)
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // --- Handlers for Top Level Fields (Client Info, Tax, etc) ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInvoice((prev) => ({ ...prev, [name]: value }));
  };

  // --- Handlers for Nested Items (The List) ---
  const handleItemChange = (id, field, value) => {
    // Create a new items array
    const newItems = invoice.items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    setInvoice((prev) => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(), // simple unique id
      description: '',
      quantity: 1,
      price: 0,
    };
    setInvoice((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  // --- Calculations ---
  const calculateSubtotal = () => {
    return invoice.items.reduce((sum, item) => {
      return sum + (item.quantity * item.price || 0);
    }, 0);
  };

  const calculateTax = (subtotal) => {
    return subtotal * (invoice.taxRate / 100);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const tax = calculateTax(subtotal);
    return subtotal + tax;
  };

  // --- Print Handler ---
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="app-container">
      {/* Controls Section (Hidden during Print) */}
      <div className="no-print controls">
        <h1>Invoice Generator</h1>
        <div className="actions">
          <button onClick={handlePrint} className="btn primary">🖨️ Print / Save PDF</button>
          <button onClick={() => window.location.reload()} className="btn secondary">Reset</button>
        </div>
      </div>

      {/* The Invoice Paper */}
      <div className="invoice-paper">
        
        {/* Header */}
        <header className="invoice-header">
          <div className="company-info">
            <h1>INVOICE</h1>
            <p><strong>Your Company Name</strong></p>
            <p>123 Business Rd.</p>
            <p>City, Country</p>
            <p>email@example.com</p>
          </div>
          <div className="invoice-details">
            <div className="input-group">
              <label>Invoice #</label>
              <input name="id" value={invoice.id} onChange={handleChange} />
            </div>
            <div className="input-group">
              <label>Date</label>
              <input type="date" name="date" value={invoice.date} onChange={handleChange} />
            </div>
            <div className="input-group">
              <label>Due Date</label>
              <input type="date" name="dueDate" value={invoice.dueDate} onChange={handleChange} />
            </div>
          </div>
        </header>

        <hr />

        {/* Bill To Section */}
        <section className="bill-to">
          <h3>Bill To:</h3>
          <div className="client-inputs">
            <input
              className="client-name"
              name="clientName"
              placeholder="Client Name"
              value={invoice.clientName}
              onChange={handleChange}
            />
            <input
              className="client-email"
              name="clientEmail"
              placeholder="Client Email"
              value={invoice.clientEmail}
              onChange={handleChange}
            />
          </div>
        </section>

        {/* Items Table */}
        <section className="items-table">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th className="no-print"></th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <input
                      placeholder="Item description"
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value))}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price}
                      onChange={(e) => handleItemChange(item.id, 'price', parseFloat(e.target.value))}
                    />
                  </td>
                  <td className="row-total">
                    {formatCurrency(item.quantity * item.price)}
                  </td>
                  <td className="no-print">
                    <button className="delete-row" onClick={() => removeItem(item.id)}>×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="add-row-btn no-print" onClick={addItem}>+ Add Line Item</button>
        </section>

        {/* Totals Section */}
        <section className="totals-section">
          <div className="notes-area">
            <label>Notes:</label>
            <textarea
              name="notes"
              value={invoice.notes}
              onChange={handleChange}
              placeholder="Payment terms, thank you note, etc."
            ></textarea>
          </div>
          
          <div className="totals-calc">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>{formatCurrency(calculateSubtotal())}</span>
            </div>
            <div className="total-row">
              <span>Tax ({invoice.taxRate}%):</span>
              <span>{formatCurrency(calculateTax(calculateSubtotal()))}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total:</span>
              <span>{formatCurrency(calculateTotal())}</span>
            </div>
            <div className="input-group no-print" style={{marginTop: '10px', justifyContent: 'flex-end'}}>
              <label>Tax %:</label>
              <input
                type="number"
                name="taxRate"
                value={invoice.taxRate}
                onChange={handleChange}
                style={{width: '60px'}}
              />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default App4;

