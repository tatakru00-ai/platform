// ============================================
// studio. platform — Express Server
// ============================================

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───
app.use(cors());
app.use(express.json());

// ─── Serve frontend ───
app.use(express.static(path.join(__dirname, 'public')));

// ─── API Routes ───
// Day 1: health check
app.get('/api/health', (req, res) => {
  const db = require('./db/connection');
  const users = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  const modules = db.prepare('SELECT COUNT(*) as c FROM modules').get().c;
  const lessons = db.prepare('SELECT COUNT(*) as c FROM lessons').get().c;

  res.json({
    status: 'ok',
    database: { users, modules, lessons },
    timestamp: new Date().toISOString()
  });
});

// Day 2: auth routes (will be added)
// app.use('/api/auth', require('./routes/auth'));

// Day 3: modules & lessons routes (will be added)
// app.use('/api/modules', require('./routes/modules'));
// app.use('/api/lessons', require('./routes/lessons'));

// Day 4: progress routes (will be added)
// app.use('/api/progress', require('./routes/progress'));

// ─── Fallback: serve frontend for all other routes ───
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start ───
app.listen(PORT, () => {
  console.log('');
  console.log('  ┌──────────────────────────────────┐');
  console.log('  │                                    │');
  console.log('  │   studio. platform                 │');
  console.log(`  │   http://localhost:${PORT}             │`);
  console.log('  │                                    │');
  console.log('  │   API:  /api/health                │');
  console.log('  │                                    │');
  console.log('  └──────────────────────────────────┘');
  console.log('');
});
