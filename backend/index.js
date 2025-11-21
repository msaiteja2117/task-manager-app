const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all origins in production
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? ['https://your-frontend-url.onrender.com'] : true,
  credentials: true
}));

// Serve static files from React build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../build')));
}

// Proxy endpoint for todos
app.get('/api/todos', async (req, res) => {
  try {
    const { data } = await axios.get('https://dummyjson.com/todos?limit=10');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// Add more proxy routes as needed...

// Serve React app for all non-API routes in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
