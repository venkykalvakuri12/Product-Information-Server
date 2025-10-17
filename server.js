const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// HTTP logger using http module
const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  app(req, res);
});

// Routes
app.use('/products', productRoutes);

// OS Info on startup
console.log('=== System Info ===');
console.log('Platform:', os.platform());
console.log('CPU Cores:', os.cpus().length);
console.log('Architecture:', os.arch());
console.log('===================');

// Start Server
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
