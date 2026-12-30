import { Router } from 'express';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __dir = dirname(fileURLToPath(import.meta.url));

function load(file) {
  const path = join(__dir, `../data/${file}.json`);
  if (!existsSync(path)) return [];
  return JSON.parse(readFileSync(path, 'utf-8'));
}

function save(file, data) {
  const path = join(__dir, `../data/${file}.json`);
  writeFileSync(path, JSON.stringify(data, null, 2));
}

// Orders
router.get('/orders', (_, res) => res.json(load('orders')));
router.put('/orders/:id', (req, res) => {
  const items = load('orders');
  const idx = items.findIndex(i => i.id === req.params.id);
  const updated = { ...req.body, id: req.params.id, updatedAt: new Date().toISOString() };
  if (idx >= 0) items[idx] = updated; else items.push(updated);
  save('orders', items);
  res.json(updated);
});

// Inventory
router.get('/inventory', (_, res) => res.json(load('inventory')));
router.put('/inventory/:id', (req, res) => {
  const items = load('inventory');
  const idx = items.findIndex(i => i.id === req.params.id);
  const updated = { ...req.body, id: req.params.id, updatedAt: new Date().toISOString() };
  if (idx >= 0) items[idx] = updated; else items.push(updated);
  save('inventory', items);
  res.json(updated);
});

// Vehicles
router.get('/vehicles', (_, res) => res.json(load('vehicles')));

export default router;
