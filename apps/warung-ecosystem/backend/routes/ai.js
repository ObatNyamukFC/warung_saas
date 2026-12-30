import { Router } from 'express';

const router = Router();
const DEEPSEEK_URL = 'https://api.deepseek.com/v1/chat/completions';

const SYSTEM_PROMPTS = {
  market: `Kamu adalah AI analyst untuk platform Market Intelligence warung Indonesia.
Kamu membantu menganalisis data harga, tren pasar, perilaku kompetitor, dan peluang bisnis.
Jawab dalam Bahasa Indonesia yang profesional dan ringkas. Sertakan angka/data spesifik bila relevan.`,

  logistik: `Kamu adalah AI assistant untuk sistem logistik supply chain warung Indonesia.
Kamu membantu menganalisis rute pengiriman, stok gudang, performa driver, dan efisiensi biaya.
Jawab dalam Bahasa Indonesia yang profesional. Berikan rekomendasi operasional yang actionable.`,

  general: `Kamu adalah AI assistant untuk Warung Ecosystem - platform manajemen warung di Indonesia.
Bantu pengguna memahami data bisnis mereka, market intelligence, dan operasional logistik.
Jawab dalam Bahasa Indonesia yang ramah dan mudah dipahami.`,
};

router.post('/chat', async (req, res) => {
  const { messages, module = 'general' } = req.body;
  const apiKey = process.env.DEEPSEEK_API_KEY;

  if (!apiKey || apiKey.startsWith('sk-your')) {
    // Demo mode: echo response without real API
    return res.json({
      reply: `[Demo Mode] DeepSeek AI belum dikonfigurasi. Tambahkan DEEPSEEK_API_KEY di backend/.env untuk mengaktifkan AI.\n\nPertanyaan Anda: "${messages[messages.length - 1]?.content}"`,
      demo: true,
    });
  }

  try {
    const response = await fetch(DEEPSEEK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: SYSTEM_PROMPTS[module] || SYSTEM_PROMPTS.general },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1024,
        stream: false,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'Maaf, tidak ada respons dari AI.';
    res.json({ reply });
  } catch (err) {
    console.error('[AI] DeepSeek error:', err.message);
    res.status(500).json({ error: 'Gagal menghubungi DeepSeek API' });
  }
});

export default router;
