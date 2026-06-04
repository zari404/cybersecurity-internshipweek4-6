const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

// Security Headers
app.use(helmet());
app.use(helmet.hsts({ maxAge: 31536000 }));

// CORS
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST']
}));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests!'
});
app.use('/api/', limiter);

app.use(express.json());
app.use(cookieParser());

// API Key Auth
const apiAuth = (req, res, next) => {
  const key = req.headers['x-api-key'];
  if (key !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

// Routes
app.get('/', (req, res) => {
  res.send('Hello Secure World!');
});

app.get('/api/secure', apiAuth, (req, res) => {
  res.json({ data: 'This is a protected route!' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});