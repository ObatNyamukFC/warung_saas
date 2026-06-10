const terminal = document.getElementById('terminal-screen');
const licenseBadge = document.getElementById('license-badge');
const healthBadge = document.getElementById('api-health');

function writeTerminal(message, type = 'info') {
  terminal.textContent = message;
  terminal.style.color = type === 'error' ? '#f87171' : '#a5b4fc';
}

function requireValue(id, label) {
  const value = document.getElementById(id).value.trim();

  if (!value) {
    throw new Error(`${label} wajib diisi.`);
  }

  return value;
}

async function requestRecipeCosting() {
  try {
    const productName = requireValue('prod-name', 'Nama menu');
    const sellPrice = requireValue('prod-price', 'Harga jual');
    const targetPorsi = requireValue('prod-target', 'Target porsi');
    const rawReceipt = document.getElementById('prod-receipt').value.trim();

    writeTerminal('// Sedang menganalisis HPP & margin resep Anda...');

    const responseData = await ApiService.post('/ai/recipe-costing', {
      productName,
      sellPrice,
      targetPorsi,
      rawReceipt
    });

    writeTerminal(responseData);
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
}

async function requestBusinessAdvice() {
  try {
    const dailyStory = requireValue('daily-story', 'Curhatan operasional');
    writeTerminal('// Sedang membaca kondisi operasional harian...');

    const responseData = await ApiService.post('/ai/business-advice', { dailyStory });
    writeTerminal(responseData);
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
}

async function requestSopGeneration() {
  try {
    const sopDesc = requireValue('sop-desc', 'Deskripsi SOP');
    writeTerminal('// Sedang menyusun SOP kerja...');

    const responseData = await ApiService.post('/ai/generate-sop', { sopDesc });
    writeTerminal(responseData);
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
}

async function sendMidtransWebhook() {
  try {
    const orderId = requireValue('order-id', 'Order ID');
    const transactionStatus = requireValue('transaction-status', 'Status transaksi');
    const grossAmount = requireValue('gross-amount', 'Gross amount');
    const statusCode = ['settlement', 'capture'].includes(transactionStatus) ? '200' : '201';

    writeTerminal('// Mengirim payload webhook Midtrans mock...');

    const responseData = await ApiService.post('/webhooks/midtrans-callback', {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      transaction_status: transactionStatus,
      payment_type: 'qris',
      transaction_time: new Date().toISOString()
    });

    if (responseData.status === 'PRO_ACTIVE') {
      licenseBadge.textContent = 'PRO ACTIVE';
      licenseBadge.className = 'bg-emerald-400/10 text-emerald-400 px-3 py-1.5 rounded font-bold';
    }

    writeTerminal(JSON.stringify(responseData, null, 2));
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
}

async function checkHealth() {
  try {
    await ApiService.get('/health');
    healthBadge.textContent = 'SERVER ONLINE';
    healthBadge.className = 'bg-emerald-400/10 text-emerald-400 px-3 py-1.5 rounded font-bold';
  } catch (_error) {
    healthBadge.textContent = 'SERVER OFFLINE';
    healthBadge.className = 'bg-red-400/10 text-red-400 px-3 py-1.5 rounded font-bold';
  }
}

document.getElementById('btn-recipe').addEventListener('click', requestRecipeCosting);
document.getElementById('btn-advice').addEventListener('click', requestBusinessAdvice);
document.getElementById('btn-sop').addEventListener('click', requestSopGeneration);
document.getElementById('btn-webhook').addEventListener('click', sendMidtransWebhook);
document.getElementById('btn-clear').addEventListener('click', () => {
  writeTerminal('// Menunggu perintah analisis...');
});

checkHealth();
