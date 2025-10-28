const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS for frontend access
app.use(cors({ origin: 'http://localhost:3000' }));

// Parse JSON bodies
app.use(express.json());

// Serve route data from dummy-route.json
app.get('/api/route', (req, res) => {
  try {
    const dataPath = path.join(__dirname, 'dummy-route.json');
    const routeData = fs.readFileSync(dataPath, 'utf-8');
    res.json(JSON.parse(routeData));
  } catch (error) {
    console.error('Error reading route file:', error);
    res.status(500).json({ message: 'Could not load route data' });
  }
});

app.listen(PORT, () => {
  console.log(`Node Server running on http://localhost:${PORT}`);
});
