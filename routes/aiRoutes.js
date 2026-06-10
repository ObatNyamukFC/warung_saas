import express from 'express';
import {
  processBusinessAdvice,
  processRecipeCosting,
  processSopGeneration
} from '../services/aiService.js';

const router = express.Router();

function handleRoute(handler) {
  return async (req, res) => {
    try {
      const result = await handler(req.body);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  };
}

router.post('/recipe-costing', handleRoute(({ productName, sellPrice, targetPorsi, rawReceipt }) => (
  processRecipeCosting(productName, sellPrice, targetPorsi, rawReceipt)
)));

router.post('/business-advice', handleRoute(({ dailyStory }) => (
  processBusinessAdvice(dailyStory)
)));

router.post('/generate-sop', handleRoute(({ sopDesc }) => (
  processSopGeneration(sopDesc)
)));

export default router;
