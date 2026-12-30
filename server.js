import express from 'express';
import path from 'node:path';
import { appendFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { products } from './src/catalog.js';

const app = express();
const port = process.env.PORT || 3199;
const here = path.dirname(fileURLToPath(import.meta.url));
const localData = path.join(here, 'data');
app.use(express.json());

app.get('/api/products', (req, res) => {
  const query = String(req.query.q || '').trim().toLowerCase();
  const category = String(req.query.category || 'All');
  res.json(products.filter((product) => {
    const matchesQuery = !query || `${product.name} ${product.category} ${product.metal}`.toLowerCase().includes(query);
    return matchesQuery && (category === 'All' || product.category === category);
  }));
});

app.post('/api/appointments', async (req, res) => {
  const { name, phone, date, interest } = req.body || {};
  if (!name?.trim() || !phone?.trim() || !date) {
    return res.status(400).json({ message: 'Please add your name, phone number, and preferred date.' });
  }
  try {
    await mkdir(localData, { recursive: true });
    await appendFile(path.join(localData, 'appointments.ndjson'), `${JSON.stringify({ name: name.trim(), phone: phone.trim(), date, interest: interest || 'Something special', createdAt: new Date().toISOString() })}\n`, 'utf8');
    res.status(201).json({ message: `Thank you, ${name.trim()}. Your appointment request is saved.` });
  } catch {
    res.status(500).json({ message: 'We could not save that request. Please try again.' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  try {
    await mkdir(localData, { recursive: true });
    await appendFile(path.join(localData, 'newsletter.ndjson'), `${JSON.stringify({ email, createdAt: new Date().toISOString() })}\n`, 'utf8');
    res.status(201).json({ message: 'You’re on the list. Newsletter delivery needs an email service connection.' });
  } catch {
    res.status(500).json({ message: 'We could not save your email. Please try again.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(here, 'dist')));
  app.get('*', (_req, res) => res.sendFile(path.join(here, 'dist', 'index.html')));
}

app.listen(port, '127.0.0.1', () => console.log(`Mahalakshmi API listening on http://127.0.0.1:${port}`));
