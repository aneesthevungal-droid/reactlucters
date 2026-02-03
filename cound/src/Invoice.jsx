import React, { useState } from 'react';
import { Plus, Trash2, Download, Send, Calculator } from 'lucide-react';

export default function InvoiceApp() {
  const [invoices, setInvoices] = useState([]);
  const [currentView, setCurrentView] = useState('list');
  const [editingInvoice, setEditingInvoice] = useState(null);

  const createNewInvoice = () => {
    const newInvoice = {
      id: Date.now(),
      invoiceNumber: `INV-${String(invoices.length + 1).padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      from: {
        name: '',
        email: '',
        address: '',
        phone: ''
      },
      to: {
        name: '',
        email: '',
        address: '',
        phone: ''
      },
      items: [
        { id: 1, description: '', quantity: 1, rate: 0 }
      ],
      notes: '',
      tax: 0
    };
    setEditingInvoice(newInvoice);
    setCurrentView('edit');
  };

  const saveInvoice = () => {
    if (invoices.find(inv => inv.id === editingInvoice.id)) {
      setInvoices(invoices.map(inv => inv.id === editingInvoice.id ? editingInvoice : inv));
    } else {
      setInvoices([...invoices, editingInvoice]);
    }
    setCurrentView('list');
    setEditingInvoice(null);
  };

  const deleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  const editInvoice = (invoice) => {
    setEditingInvoice({ ...invoice });
    setCurrentView('edit');
  };

  const addItem = () => {
    setEditingInvoice({
      ...editingInvoice,
      items: [...editingInvoice.items, { id: Date.now(), description: '', quantity: 1, rate: 0 }]
    });
  };

  const removeItem = (id) => {
    setEditingInvoice({
      ...editingInvoice,
      items: editingInvoice.items.filter(item => item.id !== id)
    });
  };

  const updateItem = (id, field, value) => {
    setEditingInvoice({
      ...editingInvoice,
      items: editingInvoice.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    });
  };

  const calculateSubtotal = (items) => {
    return items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  };

  const calculateTotal = (items, tax) => {
    const subtotal = calculateSubtotal(items);
    return subtotal + (subtotal * tax / 100);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      fontFamily: '"Outfit", sans-serif',
      color: '#e2e8f0'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '40px',
          boxShadow: '0 20px 60px rgba(99, 102, 241, 0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            pointerEvents: 'none'
          }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1 style={{
              margin: 0,
              fontSize: '48px',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Invoice Manager</h1>
            <p style={{
              margin: '10px 0 0',
              fontSize: '18px',
              color: '#e0e7ff',
              fontWeight: '300'
            }}>Professional invoicing made simple</p>
          </div>
        </div>

        {currentView === 'list' && (
          <div>
            {/* Action Bar */}
            <div style={{
              background: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '32px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              border: '1px solid rgba(148, 163, 184, 0.1)'
            }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '600' }}>Your Invoices</h2>
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '14px' }}>
                  {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'} created
                </p>
              </div>
              <button
                onClick={createNewInvoice}
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '14px 28px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(99, 102, 241, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.3)';
                }}
              >
                <Plus size={20} />
                New Invoice
              </button>
            </div>

            {/* Invoice List */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
              gap: '24px'
            }}>
              {invoices.length === 0 ? (
                <div style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  padding: '80px 20px',
                  background: 'rgba(30, 41, 59, 0.4)',
                  borderRadius: '16px',
                  border: '2px dashed rgba(148, 163, 184, 0.2)'
                }}>
                  <Calculator size={64} style={{ color: '#475569', marginBottom: '20px' }} />
                  <h3 style={{ color: '#94a3b8', fontWeight: '500', margin: '0 0 8px' }}>No invoices yet</h3>
                  <p style={{ color: '#64748b', margin: 0 }}>Click "New Invoice" to create your first invoice</p>
                </div>
              ) : (
                invoices.map(invoice => (
                  <div
                    key={invoice.id}
                    style={{
                      background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(51, 65, 85, 0.6) 100%)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: '16px',
                      padding: '28px',
                      border: '1px solid rgba(148, 163, 184, 0.1)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.3)';
                      e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                      <div>
                        <div style={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '20px',
                          fontWeight: '600',
                          color: '#818cf8',
                          marginBottom: '4px'
                        }}>
                          {invoice.invoiceNumber}
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8' }}>
                          {new Date(invoice.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#f0abfc',
                        fontFamily: '"JetBrains Mono", monospace'
                      }}>
                        ${calculateTotal(invoice.items, invoice.tax).toFixed(2)}
                      </div>
                    </div>

                    <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                      <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>BILL TO</div>
                      <div style={{ fontSize: '16px', fontWeight: '500', color: '#e2e8f0' }}>
                        {invoice.to.name || 'No client name'}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          editInvoice(invoice);
                        }}
                        style={{
                          flex: 1,
                          background: 'rgba(99, 102, 241, 0.2)',
                          color: '#818cf8',
                          border: '1px solid rgba(99, 102, 241, 0.3)',
                          borderRadius: '8px',
                          padding: '10px',
                          fontSize: '14px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = 'rgba(99, 102, 241, 0.3)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)';
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteInvoice(invoice.id);
                        }}
                        style={{
                          background: 'rgba(239, 68, 68, 0.2)',
                          color: '#f87171',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: '8px',
                          padding: '10px 16px',
                          fontSize: '14px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = 'rgba(239, 68, 68, 0.3)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {currentView === 'edit' && editingInvoice && (
          <div style={{
            background: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '40px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            {/* Invoice Header */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '40px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#818cf8', marginBottom: '8px', letterSpacing: '0.05em' }}>
                  INVOICE NUMBER
                </label>
                <input
                  type="text"
                  value={editingInvoice.invoiceNumber}
                  onChange={(e) => setEditingInvoice({ ...editingInvoice, invoiceNumber: e.target.value })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '10px',
                    padding: '12px 16px',
                    fontSize: '16px',
                    color: '#e2e8f0',
                    fontFamily: '"JetBrains Mono", monospace',
                    outline: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#818cf8'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.2)'}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#818cf8', marginBottom: '8px', letterSpacing: '0.05em' }}>
                    DATE
                  </label>
                  <input
                    type="date"
                    value={editingInvoice.date}
                    onChange={(e) => setEditingInvoice({ ...editingInvoice, date: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '10px',
                      padding: '12px 16px',
                      fontSize: '14px',
                      color: '#e2e8f0',
                      outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#818cf8', marginBottom: '8px', letterSpacing: '0.05em' }}>
                    DUE DATE
                  </label>
                  <input
                    type="date"
                    value={editingInvoice.dueDate}
                    onChange={(e) => setEditingInvoice({ ...editingInvoice, dueDate: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '10px',
                      padding: '12px 16px',
                      fontSize: '14px',
                      color: '#e2e8f0',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* From/To Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '40px' }}>
              {/* From */}
              <div style={{
                background: 'rgba(15, 23, 42, 0.4)',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid rgba(148, 163, 184, 0.1)'
              }}>
                <h3 style={{ margin: '0 0 20px', fontSize: '14px', fontWeight: '600', color: '#f0abfc', letterSpacing: '0.05em' }}>FROM</h3>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={editingInvoice.from.name}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    from: { ...editingInvoice.from, name: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={editingInvoice.from.email}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    from: { ...editingInvoice.from, email: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <textarea
                  placeholder="Address"
                  value={editingInvoice.from.address}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    from: { ...editingInvoice.from, address: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '60px',
                    fontFamily: 'inherit'
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={editingInvoice.from.phone}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    from: { ...editingInvoice.from, phone: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    outline: 'none'
                  }}
                />
              </div>

              {/* To */}
              <div style={{
                background: 'rgba(15, 23, 42, 0.4)',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid rgba(148, 163, 184, 0.1)'
              }}>
                <h3 style={{ margin: '0 0 20px', fontSize: '14px', fontWeight: '600', color: '#f0abfc', letterSpacing: '0.05em' }}>BILL TO</h3>
                <input
                  type="text"
                  placeholder="Client Name"
                  value={editingInvoice.to.name}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    to: { ...editingInvoice.to, name: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <input
                  type="email"
                  placeholder="client@email.com"
                  value={editingInvoice.to.email}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    to: { ...editingInvoice.to, email: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <textarea
                  placeholder="Address"
                  value={editingInvoice.to.address}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    to: { ...editingInvoice.to, address: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '60px',
                    fontFamily: 'inherit'
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={editingInvoice.to.phone}
                  onChange={(e) => setEditingInvoice({
                    ...editingInvoice,
                    to: { ...editingInvoice.to, phone: e.target.value }
                  })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '15px',
                    color: '#e2e8f0',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Items */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ margin: '0 0 20px', fontSize: '14px', fontWeight: '600', color: '#f0abfc', letterSpacing: '0.05em' }}>ITEMS</h3>
              <div style={{
                background: 'rgba(15, 23, 42, 0.4)',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                overflow: 'hidden'
              }}>
                {/* Table Header */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 100px 120px 120px 50px',
                  gap: '16px',
                  padding: '16px 20px',
                  background: 'rgba(99, 102, 241, 0.1)',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#94a3b8',
                  letterSpacing: '0.05em'
                }}>
                  <div>DESCRIPTION</div>
                  <div>QTY</div>
                  <div>RATE</div>
                  <div>AMOUNT</div>
                  <div></div>
                </div>

                {/* Items */}
                {editingInvoice.items.map((item, index) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '2fr 100px 120px 120px 50px',
                      gap: '16px',
                      padding: '16px 20px',
                      borderBottom: index < editingInvoice.items.length - 1 ? '1px solid rgba(148, 163, 184, 0.05)' : 'none',
                      alignItems: 'center'
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Item description"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid rgba(148, 163, 184, 0.15)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        fontSize: '15px',
                        color: '#e2e8f0',
                        outline: 'none'
                      }}
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid rgba(148, 163, 184, 0.15)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        fontSize: '15px',
                        color: '#e2e8f0',
                        outline: 'none',
                        fontFamily: '"JetBrains Mono", monospace'
                      }}
                    />
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid rgba(148, 163, 184, 0.15)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        fontSize: '15px',
                        color: '#e2e8f0',
                        outline: 'none',
                        fontFamily: '"JetBrains Mono", monospace'
                      }}
                    />
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#818cf8',
                      fontFamily: '"JetBrains Mono", monospace'
                    }}>
                      ${(item.quantity * item.rate).toFixed(2)}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      disabled={editingInvoice.items.length === 1}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: editingInvoice.items.length === 1 ? '#475569' : '#f87171',
                        cursor: editingInvoice.items.length === 1 ? 'not-allowed' : 'pointer',
                        padding: '8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={(e) => {
                        if (editingInvoice.items.length > 1) {
                          e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                        }
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                {/* Add Item Button */}
                <div style={{ padding: '16px 20px' }}>
                  <button
                    onClick={addItem}
                    style={{
                      background: 'rgba(99, 102, 241, 0.15)',
                      color: '#818cf8',
                      border: '1px dashed rgba(99, 102, 241, 0.3)',
                      borderRadius: '8px',
                      padding: '12px 20px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.25)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)';
                    }}
                  >
                    <Plus size={18} />
                    Add Item
                  </button>
                </div>
              </div>
            </div>

            {/* Totals */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '32px'
            }}>
              <div style={{ flex: 1, maxWidth: '400px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#818cf8', marginBottom: '8px', letterSpacing: '0.05em' }}>
                  NOTES
                </label>
                <textarea
                  placeholder="Additional notes or payment terms..."
                  value={editingInvoice.notes}
                  onChange={(e) => setEditingInvoice({ ...editingInvoice, notes: e.target.value })}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '10px',
                    padding: '12px 16px',
                    fontSize: '14px',
                    color: '#e2e8f0',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '100px',
                    fontFamily: 'inherit'
                  }}
                />
              </div>

              <div style={{
                background: 'rgba(15, 23, 42, 0.4)',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                minWidth: '320px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '15px' }}>
                  <span style={{ color: '#94a3b8' }}>Subtotal</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: '500', color: '#e2e8f0' }}>
                    ${calculateSubtotal(editingInvoice.items).toFixed(2)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                  <span style={{ color: '#94a3b8', fontSize: '15px' }}>Tax (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={editingInvoice.tax}
                    onChange={(e) => setEditingInvoice({ ...editingInvoice, tax: parseFloat(e.target.value) || 0 })}
                    style={{
                      width: '80px',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(148, 163, 184, 0.15)',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontSize: '15px',
                      color: '#e2e8f0',
                      outline: 'none',
                      fontFamily: '"JetBrains Mono", monospace',
                      textAlign: 'right'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '18px', fontWeight: '600', color: '#f0abfc' }}>Total</span>
                  <span style={{ fontSize: '32px', fontWeight: '700', color: '#f0abfc', fontFamily: '"JetBrains Mono", monospace' }}>
                    ${calculateTotal(editingInvoice.items, editingInvoice.tax).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setCurrentView('list');
                  setEditingInvoice(null);
                }}
                style={{
                  background: 'rgba(148, 163, 184, 0.1)',
                  color: '#94a3b8',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '12px',
                  padding: '14px 28px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(148, 163, 184, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(148, 163, 184, 0.1)';
                }}
              >
                Cancel
              </button>
              <button
                onClick={saveInvoice}
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '14px 32px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(99, 102, 241, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.3)';
                }}
              >
                Save Invoice
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}