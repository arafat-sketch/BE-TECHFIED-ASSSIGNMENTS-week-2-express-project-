const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: JSON parsing
app.use(express.json());

// Bonus middleware: request logger
app.use((req, res, next) => {
  const bodyPreview = req.body && Object.keys(req.body).length ? JSON.stringify(req.body) : '{}';
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - Body: ${bodyPreview}`);
  next();
});

// Serve static HTML page from public folder
app.use(express.static(path.join(__dirname, 'public')));

// GET / returns HTML page for browsers and API text for JSON requests
app.get('/', (req, res) => {
  res.format({
    'text/html': () => res.sendFile(path.join(__dirname, 'public', 'index.html')),
    'application/json': () => res.json({ message: 'My Week 2 API!' }),
    'default': () => res.send('My Week 2 API!')
  });
});

app.get('/api', (req, res) => {
  res.send('My Week 2 API!');
});

app.post('/user', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'Missing name or email in request body.' });
  }
  res.json({ message: `Hello, ${name}!` });
});

app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ error: 'Missing user id parameter.' });
  }
  res.send(`User ${id} profile`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
