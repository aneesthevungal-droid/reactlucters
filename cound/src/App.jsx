import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function handelCound(){
    setCount(count +1)
    setCount(count +1)
    setCount(count +1)

  }
  
  return (
    <>
     {/* import React, { useState } from 'react';
import { Trash2, Edit, Plus, X, Check } from 'lucide-react';

export default function CRUDApp() {
  const [items, setItems] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' }
  ]);
  
  const [formData, setFormData] = useState({ name: '', email: '', role: '' });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    if (formData.name && formData.email && formData.role) {
      setItems([...items, { ...formData, id: Date.now() }]);
      resetForm();
    }
  };

  const handleUpdate = () => {
    setItems(items.map(item => 
      item.id === editId ? { ...formData, id: editId } : item
    ));
    resetForm();
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEdit = (item) => {
    setFormData({ name: item.name, email: item.email, role: item.role });
    setEditId(item.id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', role: '' });
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                <Plus size={20} /> Add User
              </button>
            )}
          </div>

          {showForm && (
            <div className="bg-gray-50 p-6 rounded-lg mb-6 border-2 border-indigo-200">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">
                {editId ? 'Edit User' : 'Add New User'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="text"
                  name="role"
                  placeholder="Role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={editId ? handleUpdate : handleCreate}
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  <Check size={18} /> {editId ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={resetForm}
                  className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
                >
                  <X size={18} /> Cancel
                </button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-800">{item.name}</td>
                    <td className="px-6 py-4 text-gray-600">{item.email}</td>
                    <td className="px-6 py-4 text-gray-600">{item.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(item)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {items.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No users found. Add your first user to get started!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} */}
    </>
  )
}

function InviceApp(){

  //giv me react invois app with input feald

  return(
    <>
    {/* import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Printer, Save, Upload, FileText, DollarSign, Percent, Calculator } from 'lucide-react';

export default function PerfectInvoiceApp() {
  const [invoices, setInvoices] = useState([]);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // list, create, edit, preview
  
  const [invoiceData, setInvoiceData] = useState({
    id: null,
    invoiceNumber: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'unpaid', // unpaid, paid, overdue, cancelled
    currency: 'USD',
    companyName: '',
    companyAddress: '',
    companyCity: '',
    companyZip: '',
    companyPhone: '',
    companyEmail: '',
    companyWebsite: '',
    companyTaxId: '',
    clientName: '',
    clientCompany: '',
    clientAddress: '',
    clientCity: '',
    clientZip: '',
    clientPhone: '',
    clientEmail: '',
    paymentTerms: '30',
    notes: '',
    terms: 'Payment is due within 30 days',
    taxRate: 10,
    discountType: 'none', // none, percentage, fixed
    discountValue: 0,
    shipping: 0
  });

  const [items, setItems] = useState([
    { id: 1, description: '', quantity: 1, rate: 0, taxable: true, amount: 0 }
  ]);

  const [logo, setLogo] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('invoices');
    if (saved) {
      setInvoices(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (invoices.length > 0) {
      localStorage.setItem('invoices', JSON.stringify(invoices));
    }
  }, [invoices]);

  const handleInputChange = (field, value) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updatedItem.amount = (parseFloat(updatedItem.quantity) || 0) * (parseFloat(updatedItem.rate) || 0);
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', quantity: 1, rate: 0, taxable: true, amount: 0 }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.amount || 0), 0);
  };

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal();
    if (invoiceData.discountType === 'percentage') {
      return subtotal * (parseFloat(invoiceData.discountValue) || 0) / 100;
    } else if (invoiceData.discountType === 'fixed') {
      return parseFloat(invoiceData.discountValue) || 0;
    }
    return 0;
  };

  const calculateTaxableAmount = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    return subtotal - discount;
  };

  const calculateTax = () => {
    return calculateTaxableAmount() * (parseFloat(invoiceData.taxRate) || 0) / 100;
  };

  const calculateTotal = () => {
    return calculateTaxableAmount() + calculateTax() + (parseFloat(invoiceData.shipping) || 0);
  };

  const generateInvoiceNumber = () => {
    const prefix = 'INV';
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${year}${month}-${random}`;
  };

  const createNewInvoice = () => {
    setInvoiceData({
      ...invoiceData,
      id: Date.now(),
      invoiceNumber: generateInvoiceNumber(),
      invoiceDate: new Date().toISOString().split('T')[0]
    });
    setItems([{ id: 1, description: '', quantity: 1, rate: 0, taxable: true, amount: 0 }]);
    setViewMode('create');
  };

  const saveInvoice = () => {
    const invoice = {
      ...invoiceData,
      items: [...items],
      subtotal: calculateSubtotal(),
      discount: calculateDiscount(),
      tax: calculateTax(),
      total: calculateTotal(),
      createdAt: new Date().toISOString()
    };

    if (currentInvoice) {
      setInvoices(invoices.map(inv => inv.id === currentInvoice.id ? invoice : inv));
    } else {
      setInvoices([...invoices, invoice]);
    }
    
    setViewMode('list');
    setCurrentInvoice(null);
  };

  const editInvoice = (invoice) => {
    setInvoiceData(invoice);
    setItems(invoice.items);
    setCurrentInvoice(invoice);
    setViewMode('edit');
  };

  const deleteInvoice = (id) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      setInvoices(invoices.filter(inv => inv.id !== id));
    }
  };

  const previewInvoice = (invoice) => {
    setInvoiceData(invoice);
    setItems(invoice.items);
    setCurrentInvoice(invoice);
    setViewMode('preview');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'unpaid': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    JPY: '¥'
  };

  const renderInvoiceList = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">My Invoices</h2>
        <button
          onClick={createNewInvoice}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 font-semibold"
        >
          <Plus size={20} /> New Invoice
        </button>
      </div>

      {invoices.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <FileText size={64} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No invoices yet</h3>
          <p className="text-gray-500 mb-6">Create your first invoice to get started</p>
          <button
            onClick={createNewInvoice}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Create Invoice
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {invoices.map(invoice => (
            <div key={invoice.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{invoice.invoiceNumber}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}>
                      {invoice.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-1"><strong>Client:</strong> {invoice.clientName || invoice.clientCompany}</p>
                  <p className="text-gray-600 mb-1"><strong>Date:</strong> {invoice.invoiceDate}</p>
                  <p className="text-gray-600"><strong>Due:</strong> {invoice.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">
                    {currencySymbols[invoice.currency]}{invoice.total.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => previewInvoice(invoice)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                >
                  View
                </button>
                <button
                  onClick={() => editInvoice(invoice)}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteInvoice(invoice.id)}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderInvoiceForm = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">
          {currentInvoice ? 'Edit Invoice' : 'Create Invoice'}
        </h2>
        <div className="flex gap-3">
          <button
            onClick={() => setViewMode('list')}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          >
            Cancel
          </button>
          <button
            onClick={saveInvoice}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
          >
            <Save size={20} /> Save Invoice
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Logo Upload */}
        {/* <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Company Logo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {logo && <img src={logo} alt="Logo" className="mt-3 h-16 object-contain" />}
        </div>

        {/* Invoice Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Invoice Number</label>
            <input
              type="text"
              value={invoiceData.invoiceNumber}
              onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Invoice Date</label>
            <input
              type="date"
              value={invoiceData.invoiceDate}
              onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Due Date</label>
            <input
              type="date"
              value={invoiceData.dueDate}
              onChange={(e) => handleInputChange('dueDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
            <select
              value={invoiceData.status}
              onChange={(e) => handleInputChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="unpaid">Unpaid</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Currency</label>
            <select
              value={invoiceData.currency}
              onChange={(e) => handleInputChange('currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Payment Terms</label>
            <select
              value={invoiceData.paymentTerms}
              onChange={(e) => handleInputChange('paymentTerms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="15">Net 15</option>
              <option value="30">Net 30</option>
              <option value="45">Net 45</option>
              <option value="60">Net 60</option>
            </select>
          </div>
        </div>

        {/* From and To */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">From (Your Company):</h3>
            <input type="text" placeholder="Company Name" value={invoiceData.companyName} onChange={(e) => handleInputChange('companyName', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Address" value={invoiceData.companyAddress} onChange={(e) => handleInputChange('companyAddress', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="City, State" value={invoiceData.companyCity} onChange={(e) => handleInputChange('companyCity', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="ZIP Code" value={invoiceData.companyZip} onChange={(e) => handleInputChange('companyZip', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="tel" placeholder="Phone" value={invoiceData.companyPhone} onChange={(e) => handleInputChange('companyPhone', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="email" placeholder="Email" value={invoiceData.companyEmail} onChange={(e) => handleInputChange('companyEmail', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Website" value={invoiceData.companyWebsite} onChange={(e) => handleInputChange('companyWebsite', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Tax ID / VAT" value={invoiceData.companyTaxId} onChange={(e) => handleInputChange('companyTaxId', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Bill To (Client):</h3>
            <input type="text" placeholder="Client Name" value={invoiceData.clientName} onChange={(e) => handleInputChange('clientName', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Company Name" value={invoiceData.clientCompany} onChange={(e) => handleInputChange('clientCompany', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Address" value={invoiceData.clientAddress} onChange={(e) => handleInputChange('clientAddress', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="City, State" value={invoiceData.clientCity} onChange={(e) => handleInputChange('clientCity', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="ZIP Code" value={invoiceData.clientZip} onChange={(e) => handleInputChange('clientZip', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="tel" placeholder="Phone" value={invoiceData.clientPhone} onChange={(e) => handleInputChange('clientPhone', e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="email" placeholder="Email" value={invoiceData.clientEmail} onChange={(e) => handleInputChange('clientEmail', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        {/* Items */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Invoice Items</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold text-gray-700 border">Description</th>
                  <th className="text-center p-3 font-semibold text-gray-700 border w-24">Qty</th>
                  <th className="text-right p-3 font-semibold text-gray-700 border w-32">Rate</th>
                  <th className="text-center p-3 font-semibold text-gray-700 border w-20">Tax</th>
                  <th className="text-right p-3 font-semibold text-gray-700 border w-32">Amount</th>
                  <th className="text-center p-3 font-semibold text-gray-700 border w-16"></th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border">
                    <td className="p-2 border">
                      <input
                        type="text"
                        placeholder="Item description"
                        value={item.description}
                        onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                        className="w-full px-2 py-1 text-center border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.rate}
                        onChange={(e) => handleItemChange(item.id, 'rate', e.target.value)}
                        className="w-full px-2 py-1 text-right border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>
                    <td className="p-2 border text-center">
                      <input
                        type="checkbox"
                        checked={item.taxable}
                        onChange={(e) => handleItemChange(item.id, 'taxable', e.target.checked)}
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="p-2 border text-right font-semibold">
                      {currencySymbols[invoiceData.currency]}{item.amount.toFixed(2)}
                    </td>
                    <td className="p-2 border text-center">
                      <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={addItem} className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center gap-2">
            <Plus size={18} /> Add Item
          </button>
        </div>

        {/* Calculations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <Percent size={16} /> Tax Rate (%)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={invoiceData.taxRate}
                onChange={(e) => handleInputChange('taxRate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Discount Type</label>
              <select
                value={invoiceData.discountType}
                onChange={(e) => handleInputChange('discountType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="none">No Discount</option>
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            {invoiceData.discountType !== 'none' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Discount Value {invoiceData.discountType === 'percentage' ? '(%)' : `(${currencySymbols[invoiceData.currency]})`}
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={invoiceData.discountValue}
                  onChange={(e) => handleInputChange('discountValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <DollarSign size={16} /> Shipping Cost
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={invoiceData.shipping}
                onChange={(e) => handleInputChange('shipping', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <Calculator size={20} className="text-gray-700" />
              <h4 className="text-lg font-bold text-gray-800">Summary</h4>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Subtotal:</span>
                <span>{currencySymbols[invoiceData.currency]}{calculateSubtotal().toFixed(2)}</span>
              </div>
              {invoiceData.discountType !== 'none' && (
                <div className="flex justify-between py-2 border-b text-red-600">
                  <span className="font-semibold">Discount:</span>
                  <span>-{currencySymbols[invoiceData.currency]}{calculateDiscount().toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Tax ({invoiceData.taxRate}%):</span>
                <span>{currencySymbols[invoiceData.currency]}{calculateTax().toFixed(2)}</span>
              </div>
              {parseFloat(invoiceData.shipping) > 0 && (
                <div className="flex justify-between py-2 border-b">
                  <span className="font-semibold">Shipping:</span>
                  <span>{currencySymbols[invoiceData.currency]}{parseFloat(invoiceData.shipping).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-800">
                <span className="text-xl font-bold">Total:</span>
                <span className="text-xl font-bold text-blue-600">
                  {currencySymbols[invoiceData.currency]}{calculateTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notes and Terms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
            <textarea
              value={invoiceData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Additional notes or thank you message"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Terms & Conditions</label>
            <textarea
              value={invoiceData.terms}
              onChange={(e) => handleInputChange('terms', e.target.value)}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Payment terms and conditions"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreview = () => (
    <div className="space-y-6 print:space-y-0">
      <div className="flex justify-between items-center print:hidden">
        <h2 className="text-3xl font-bold text-gray-800">Invoice Preview</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setViewMode('list')}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          >
            Back to List
          </button>
          <button
            onClick={() => editInvoice(currentInvoice)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Edit
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
          >
            <Printer size={20} /> Print
          </button>
        </div>
      </div>

      <div className="bg-white shadow-2xl rounded-lg overflow-hidden print:shadow-none">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 print:bg-blue-800">
          <div className="flex justify-between items-start">
            <div>
              {logo && <img src={logo} alt="Logo" className="h-16 mb-4" />}
              <h1 className="text-4xl font-bold">INVOICE</h1>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold mb-2">{invoiceData.invoiceNumber}</p>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(invoiceData.status)} inline-block`}>
                {invoiceData.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 print:p-12">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-sm text-gray-600 mb-1">Invoice Date</p>
              <p className="font-semibold">{invoiceData.invoiceDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Due Date</p>
              <p className="font-semibold">{invoiceData.dueDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">From:</h3>
              <p className="font-semibold">{invoiceData.companyName}</p>
              <p className="text-gray-600">{invoiceData.companyAddress}</p>
              <p className="text-gray-600">{invoiceData.companyCity} {invoiceData.companyZip}</p>
              <p className="text-gray-600">{invoiceData.companyPhone}</p>
              <p className="text-gray-600">{invoiceData.companyEmail}</p>
              {invoiceData.companyWebsite && <p className="text-gray-600">{invoiceData.companyWebsite}</p>}
              {invoiceData.companyTaxId && <p className="text-gray-600">Tax ID: {invoiceData.companyTaxId}</p>}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Bill To:</h3>
              <p className="font-semibold">{invoiceData.clientName}</p>
              {invoiceData.clientCompany && <p className="font-semibold">{invoiceData.clientCompany}</p>}
              <p className="text-gray-600">{invoiceData.clientAddress}</p>
              <p className="text-gray-600">{invoiceData.clientCity} {invoiceData.clientZip}</p>
              <p className="text-gray-600">{invoiceData.clientPhone}</p>
              <p className="text-gray-600">{invoiceData.clientEmail}</p>
            </div>
          </div>

          <div className="mb-8 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 print:bg-gray-200">
                  <th className="text-left p-3 font-semibold border">Description</th>
                  <th className="text-center p-3 font-semibold border w-20">Qty</th>
                  <th className="text-right p-3 font-semibold border w-28">Rate</th>
                  <th className="text-right p-3 font-semibold border w-28">Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border">
                    <td className="p-3 border">{item.description}</td>
                    <td className="p-3 border text-center">{item.quantity}</td>
                    <td className="p-3 border text-right">{currencySymbols[invoiceData.currency]}{parseFloat(item.rate).toFixed(2)}</td>
                    <td className="p-3 border text-right font-semibold">{currencySymbols[invoiceData.currency]}{item.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mb-8">
            <div className="w-80">
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Subtotal:</span>
                <span>{currencySymbols[invoiceData.currency]}{calculateSubtotal().toFixed(2)}</span>
              </div>
              {invoiceData.discountType !== 'none' && (
                <div className="flex justify-between py-2 border-b text-red-600">
                  <span className="font-semibold">Discount:</span>
                  <span>-{currencySymbols[invoiceData.currency]}{calculateDiscount().toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Tax ({invoiceData.taxRate}%):</span>
                <span>{currencySymbols[invoiceData.currency]}{calculateTax().toFixed(2)}</span>
              </div>
              {parseFloat(invoiceData.shipping) > 0 && (
                <div className="flex justify-between py-2 border-b">
                  <span className="font-semibold">Shipping:</span>
                  <span>{currencySymbols[invoiceData.currency]}{parseFloat(invoiceData.shipping).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-800 mt-2">
                <span className="text-xl font-bold">Total:</span>
                <span className="text-xl font-bold text-blue-600">
                  {currencySymbols[invoiceData.currency]}{calculateTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {invoiceData.notes && (
            <div className="mb-6">
              <h4 className="font-bold text-gray-800 mb-2">Notes:</h4>
              <p className="text-gray-600 whitespace-pre-wrap">{invoiceData.notes}</p>
            </div>
          )} */}
{/* 
          {invoiceData.terms && (
            <div className="mb-6">
              <h4 className="font-bold text-gray-800 mb-2">Terms & Conditions:</h4>
              <p className="text-gray-600 whitespace-pre-wrap">{invoiceData.terms}</p>
            </div>
          )}
        </div>

        <div className="bg-gray-100 p-6 text-center text-sm text-gray-600 print:bg-gray-100">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8 print:bg-white print:p-0">
      <div className="max-w-7xl mx-auto">
        {viewMode === 'list' && renderInvoiceList()}
        {(viewMode === 'create' || viewMode === 'edit') && renderInvoiceForm()}
        {viewMode === 'preview' && renderPreview()}
      </div>
    </div>
  );
} */} */}
    </>
  )
}

export default App
