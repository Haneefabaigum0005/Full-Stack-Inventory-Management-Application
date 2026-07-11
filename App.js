import React, { useState, useEffect, useCallback } from 'react';

function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [formData, setFormData] = useState({ name: '', category: '', quantity: '', price: '' });

  // Activity 1: Asynchronous fetch call with robust try-catch integration handling
  const fetchInventory = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`http://localhost:5000/api/inventory?search=${query}`);
      if (!response.ok) {
        throw new Error(`HTTP network error! Status: ${response.status}`);
      }
      const json = await response.json();
      if (json.success) {
        setItems(json.data);
      } else {
        throw new Error(json.error || "Failed payload resolution");
      }
    } catch (err) {
      setError(err.message || "Could not bridge client communication to server.");
    } finally {
      setLoading(false);
    }
  };

  // Activity 4 Performance Optimization: Custom debounce hook/logic for search bar
  // Prevents slamming the backend API on every keystroke
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchInventory(searchTerm);
    }, 400); // 400ms buffer window

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await response.json();
      if (json.success) {
        setFormData({ name: '', category: '', quantity: '', price: '' });
        fetchInventory(searchTerm); // Refresh list optimization
      } else {
        alert(`Error: ${json.error}`);
      }
    } catch (err) {
      alert("Submission communication drop encountered.");
    }
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: '30px', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ borderBottom: '2px solid #eaeaea', paddingBottom: '15px', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50', margin: 0 }}>InventoryHub Control Panel</h1>
        <p style={{ color: '#7f8c8d' }}>Optimized Full-Stack Asset Management Platform</p>
      </header>

      {/* SEARCH SYSTEM BAR */}
      <div style={{ marginBottom: '25px' }}>
        <input
          type="text"
          placeholder="Search items by name or category (Debounced Optimization Active)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '100%', padding: '12px', fontSize: '16px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
      </div>

      {/* APP NOTIFICATIONS LAYER */}
      {loading && <p style={{ color: '#2980b9' }}>Syncing data structures with InventoryHub ecosystem...</p>}
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}><strong>Error:</strong> {error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* INPUT OPERATIONS COMPONENT */}
        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <h3>Add New Inventory Asset</h3>
          <form onSubmit={handleFormSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Asset Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} style={{ width: '90%', padding: '8px' }} required />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Category</label>
              <input type="text" name="category" value={formData.category} onChange={handleInputChange} style={{ width: '90%', padding: '8px' }} required />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Stock Quantity</label>
              <input type="number" name="quantity" value={formData.quantity} onChange={handleInputChange} style={{ width: '90%', padding: '8px' }} required />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Unit Value ($)</label>
              <input type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} style={{ width: '90%', padding: '8px' }} required />
            </div>
            <button type="submit" style={{ width: '100%', padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Push to Inventory Data Stream</button>
          </form>
        </div>

        {/* DATA DISPLAY DATAGRID LAYOUT */}
        <div>
          <h3>Current Stock Registry</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '12px' }}>ID</th>
                <th style={{ padding: '12px' }}>Item Name</th>
                <th style={{ padding: '12px' }}>Category</th>
                <th style={{ padding: '12px' }}>Qty</th>
                <th style={{ padding: '12px' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>{item.id}</td>
                    <td style={{ padding: '12px', fontWeight: '500' }}>{item.name}</td>
                    <td style={{ padding: '12px' }}><span style={{ background: '#e1f5fe', color: '#0288d1', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>{item.category}</span></td>
                    <td style={{ padding: '12px', color: item.quantity < 10 ? '#c0392b' : '#2c3e50', fontWeight: 'bold' }}>{item.quantity}</td>
                    <td style={{ padding: '12px' }}>${item.price.toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#7f8c8d' }}>No physical asset matches your request parameters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;