import { Router } from 'express';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __dir = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = join(__dir, '../data/market.json');

function loadData() {
  if (!existsSync(DATA_FILE)) return [];
  return JSON.parse(readFileSync(DATA_FILE, 'utf-8'));
}

function saveData(data) {
  writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET all products/market data
router.get('/products', (req, res) => {
  res.json(loadData());
});

// PUT (upsert) a product
router.put('/products/:id', (req, res) => {
  const items = loadData();
  const idx = items.findIndex(i => i.id === req.params.id);
  const updated = { ...req.body, id: req.params.id, updatedAt: new Date().toISOString() };
  if (idx >= 0) items[idx] = updated;
  else items.push(updated);
  saveData(items);
  res.json(updated);
});

// DELETE
router.delete('/products/:id', (req, res) => {
  const items = loadData().filter(i => i.id !== req.params.id);
  saveData(items);
  res.json({ deleted: req.params.id });
});

export default router;
