const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Activity 2 Fix: Enable CORS for seamless front-end communication
app.use(cors());
app.use(express.json());

// Activity 3: Mock Data representing a realistic JSON Database schema
let inventoryItems = [
  { id: 1, name: "MacBook Pro", category: "Electronics", quantity: 15, price: 1299.99, lastUpdated: "2026-07-10T10:00:00Z" },
  { id: 2, name: "Ergonomic Office Chair", category: "Furniture", quantity: 45, price: 249.50, lastUpdated: "2026-07-11T08:30:00Z" },
  { id: 3, name: "Wireless Mouse", category: "Electronics", quantity: 120, price: 49.99, lastUpdated: "2026-07-09T14:15:00Z" },
  { id: 4, name: "Mechanical Keyboard", category: "Electronics", quantity: 60, price: 89.99, lastUpdated: "2026-07-11T09:00:00Z" },
  { id: 5, name: "Standing Desk", category: "Furniture", quantity: 8, price: 450.00, lastUpdated: "2026-07-05T11:20:00Z" }
];

// Activity 3 & 4: Get items with optimized performance filtering
app.get('/api/inventory', (req, res) => {
  try {
    const search = req.query.search ? req.query.search.toLowerCase() : '';
    
    // Performance optimization: Filter on backend side to minimize frontend overhead
    const filteredItems = inventoryItems.filter(item => 
      item.name.toLowerCase().includes(search) || 
      item.category.toLowerCase().includes(search)
    );

    // Activity 3 Contract: Standardized JSON envelope layout
    res.status(200).json({
      success: true,
      count: filteredItems.length,
      data: filteredItems,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Internal Server Error occurred while fetching items."
    });
  }
});

// Activity 3: Add new product with validated structural properties
app.post('/api/inventory', (req, res) => {
  try {
    const { name, category, quantity, price } = req.body;

    if (!name || !category || quantity === undefined || !price) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: name, category, quantity, price"
      });
    }

    const newItem = {
      id: inventoryItems.length + 1,
      name,
      category,
      quantity: parseInt(quantity),
      price: parseFloat(price),
      lastUpdated: new Date().toISOString()
    };

    inventoryItems.push(newItem);

    res.status(201).json({
      success: true,
      message: "Item added successfully",
      data: newItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to process item creation payload."
    });
  }
});

app.listen(PORT, () => {
  console.log(`InventoryHub backend spinning up safely on port ${PORT}`);
});