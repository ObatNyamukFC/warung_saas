const elements = {
  terminal: document.getElementById('terminal-screen'),
  licenseBadge: document.getElementById('license-badge'),
  healthBadge: document.getElementById('api-health'),
  recipeButton: document.getElementById('btn-recipe'),
  adviceButton: document.getElementById('btn-advice'),
  sopButton: document.getElementById('btn-sop'),
  webhookButton: document.getElementById('btn-webhook'),
  auditButton: document.getElementById('btn-license-audit'),
  clearButton: document.getElementById('btn-clear')
};

function fieldValue(id, label, required = true) {
  const value = document.getElementById(id).value.trim();

  if (required && !value) {
    throw new Error(`${label} wajib diisi.`);
  }

  return value;
}

function writeTerminal(message, type = 'info') {
  elements.terminal.textContent = message;
  elements.terminal.style.color = type === 'error' ? '#f87171' : '#a5b4fc';
}

function setBadge(element, text, tone) {
  const tones = {
    green: 'bg-emerald-400/10 text-emerald-400',
    amber: 'bg-amber-400/10 text-amber-400',
    red: 'bg-red-400/10 text-red-400'
  };

  element.textContent = text;
  element.className = `${tones[tone]} px-3 py-1.5 rounded font-bold`;
}

async function runAction(loadingMessage, action) {
  try {
    writeTerminal(loadingMessage);
    await action();
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
}

async function requestRecipeCosting() {
  await runAction('// Sedang menganalisis HPP & margin resep Anda...', async () => {
    const responseData = await ApiService.post('/ai/recipe-costing', {
      productName: fieldValue('prod-name', 'Nama menu'),
      sellPrice: fieldValue('prod-price', 'Harga jual'),
      targetPorsi: fieldValue('prod-target', 'Target porsi'),
      rawReceipt: fieldValue('prod-receipt', 'Rincian belanja', false)
    });

    writeTerminal(responseData);
  });
}

async function requestBusinessAdvice() {
  await runAction('// Sedang membaca kondisi operasional harian...', async () => {
    const responseData = await ApiService.post('/ai/business-advice', {
      dailyStory: fieldValue('daily-story', 'Curhatan operasional')
    });

    writeTerminal(responseData);
  });
}

async function requestSopGeneration() {
  await runAction('// Sedang menyusun SOP kerja...', async () => {
    const responseData = await ApiService.post('/ai/generate-sop', {
      sopDesc: fieldValue('sop-desc', 'Deskripsi SOP')
    });

    writeTerminal(responseData);
  });
}

async function requestSmartStrategy() {
  await runAction('// Menganalisis dengan 5 Whys + merancang sistem Poka-Yoke...', async () => {
    const userInput = fieldValue('operational-problem', 'Masalah operasional');
    
    // Get user metadata (can be extended to fetch from database)
    const userMetadata = {
      owner_name: 'Pemilik Warung',
      business_name: 'Warung Kuliner',
      geographical_context: 'Indonesia',
      business_type: 'Warung Makan',
      ai_tone_preference: 'praktis dan langsung'
    };
    
    const responseData = await ApiService.post('/ai/smart-strategy', {
      userInput,
      userMetadata
    });

    // Display results in structured format
    if (responseData.status === 'success' && responseData.response_data) {
      const data = responseData.response_data;
      
      // Show results container
      document.getElementById('strategy-results').classList.remove('hidden');
      
      // Root Cause Analysis
      document.getElementById('root-cause-text').textContent =
        data.smart_advisor?.root_cause_analysis || 'Tidak ada data';
      
      // Mindset Shift Solution
      document.getElementById('mindset-solution-text').textContent =
        data.smart_advisor?.mindset_shift_solution || 'Tidak ada data';
      
      // SOP Title and Role
      document.getElementById('sop-title').textContent =
        data.actionable_sop?.document_title || 'SOP';
      document.getElementById('sop-role-target').textContent =
        `Target: ${data.actionable_sop?.targeted_staff_role || 'Semua Karyawan'}`;
      
      // Operational Steps
      const stepsContainer = document.getElementById('sop-steps');
      stepsContainer.innerHTML = '';
      if (data.actionable_sop?.operational_steps) {
        data.actionable_sop.operational_steps.forEach((step, index) => {
          const stepDiv = document.createElement('div');
          stepDiv.className = 'flex gap-2 text-xs text-slate-300';
          stepDiv.innerHTML = `
            <span class="text-indigo-400 font-bold">${index + 1}.</span>
            <span>${step}</span>
          `;
          stepsContainer.appendChild(stepDiv);
        });
      }
      
      // Poka-Yoke Mechanisms
      const mechanismsContainer = document.getElementById('poka-yoke-mechanisms');
      mechanismsContainer.innerHTML = '<h4 class="text-xs font-bold text-emerald-400 mb-2">🔒 Mekanisme Pengunci:</h4>';
      if (data.actionable_sop?.poka_yoke_mechanisms) {
        data.actionable_sop.poka_yoke_mechanisms.forEach((mechanism) => {
          const mechDiv = document.createElement('div');
          mechDiv.className = 'flex gap-2 text-xs text-emerald-300';
          mechDiv.innerHTML = `
            <span class="text-emerald-400">✓</span>
            <span>${mechanism}</span>
          `;
          mechanismsContainer.appendChild(mechDiv);
        });
      }
      
      // Scroll to results
      document.getElementById('strategy-results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
      writeTerminal(JSON.stringify(responseData, null, 2));
    } else {
      writeTerminal(JSON.stringify(responseData, null, 2));
    }
  });
}

async function sendMidtransWebhook() {
  await runAction('// Mengirim payload webhook Midtrans mock...', async () => {
    const transactionStatus = fieldValue('transaction-status', 'Status transaksi');
    const statusCode = ['settlement', 'capture'].includes(transactionStatus) ? '200' : '201';
    const customerId = fieldValue('customer-id', 'Customer ID');
    const responseData = await ApiService.post('/webhooks/midtrans-callback', {
      order_id: fieldValue('order-id', 'Order ID'),
      status_code: statusCode,
      gross_amount: fieldValue('gross-amount', 'Gross amount'),
      transaction_status: transactionStatus,
      payment_type: 'qris',
      custom_field1: customerId,
      customer_details: {
        first_name: customerId,
        phone: '6281288801500'
      },
      transaction_time: new Date().toISOString()
    });

    if (responseData.status === 'PRO_ACTIVE' || responseData.license?.status === 'PRO_ACTIVE') {
      setBadge(elements.licenseBadge, 'PRO ACTIVE', 'green');
    }

    writeTerminal(JSON.stringify(responseData, null, 2));
  });
}

async function auditLicenseExpiry() {
  await runAction('// Mengecek database lisensi: reminder hari 80/85/90 dan lock setelah hari ke-90...', async () => {
    const summary = await ApiService.post('/licenses/audit-expiry');
    writeTerminal(JSON.stringify(summary, null, 2));
  });
}

async function checkHealth() {
  try {
    await ApiService.get('/health');
    setBadge(elements.healthBadge, 'SERVER ONLINE', 'green');
  } catch (_error) {
    setBadge(elements.healthBadge, 'SERVER OFFLINE', 'red');
  }
}

function bindEvents() {
  elements.recipeButton.addEventListener('click', requestRecipeCosting);
  elements.adviceButton?.addEventListener('click', requestBusinessAdvice);
  elements.sopButton?.addEventListener('click', requestSopGeneration);
  elements.webhookButton.addEventListener('click', sendMidtransWebhook);
  elements.auditButton.addEventListener('click', auditLicenseExpiry);
  elements.clearButton.addEventListener('click', () => {
    writeTerminal('// Menunggu perintah analisis...');
  });
  
  // Smart Strategy (Consolidated Feature)
  const smartStrategyBtn = document.getElementById('btn-smart-strategy');
  if (smartStrategyBtn) {
    smartStrategyBtn.addEventListener('click', requestSmartStrategy);
  }
  
  // Copy Strategy Results
  const copyStrategyBtn = document.getElementById('btn-copy-strategy');
  if (copyStrategyBtn) {
    copyStrategyBtn.addEventListener('click', () => {
      const rootCause = document.getElementById('root-cause-text').textContent;
      const mindsetSolution = document.getElementById('mindset-solution-text').textContent;
      const sopTitle = document.getElementById('sop-title').textContent;
      const sopRole = document.getElementById('sop-role-target').textContent;
      const sopSteps = Array.from(document.getElementById('sop-steps').children)
        .map(el => el.textContent.trim()).join('\n');
      const pokaYoke = Array.from(document.getElementById('poka-yoke-mechanisms').children)
        .map(el => el.textContent.trim()).join('\n');
      
      const fullText = `
🎯 ASISTEN STRATEGI & ATURAN
================================

📊 ANALISIS AKAR MASALAH (5 Whys):
${rootCause}

💡 SOLUSI SISTEM FAIL-SAFE:
${mindsetSolution}

📋 ${sopTitle}
${sopRole}

LANGKAH OPERASIONAL:
${sopSteps}

${pokaYoke}
      `.trim();
      
      navigator.clipboard.writeText(fullText).then(() => {
        writeTerminal('// ✅ Hasil berhasil di-copy ke clipboard!');
      }).catch(() => {
        writeTerminal('// ❌ Gagal copy ke clipboard', 'error');
      });
    });
  }
}

bindEvents();

// NEW FEATURES: Multi-Photo Upload Queue, Voice Note, Modular SOP

const uploadQueue = new UploadQueueManager();

// Mobile Detection Logic (The Mobile-Only Gate)
function isMobileDevice() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  
  // Check for desktop OS
  const isDesktop = /Windows|Macintosh|Linux/i.test(userAgent) && !/Android|iPhone|iPad|iPod/i.test(userAgent);
  
  // Check for mobile OS
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  
  // Additional check for touch capability
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  return isMobile && !isDesktop;
}

// Initialize camera button visibility based on device
function initializeCameraButton() {
  const cameraBtn = document.getElementById('btn-camera');
  const uploadBtn = document.getElementById('btn-upload');
  
  if (isMobileDevice()) {
    // Mobile device: Show camera button
    cameraBtn.style.display = '';
    console.log('✅ Mobile device detected - Camera button enabled');
  } else {
    // Desktop device: Hide camera button completely
    cameraBtn.style.display = 'none';
    uploadBtn.classList.remove('flex-1');
    uploadBtn.classList.add('w-full');
    console.log('🖥️ Desktop device detected - Camera button hidden');
  }
}

// Initialize on page load
initializeCameraButton();

// Update queue UI
function updateQueueUI() {
  const stats = uploadQueue.getStats();
  const queueCount = document.getElementById('queue-count');
  const queueGrid = document.getElementById('photo-queue-grid');
  const processBtn = document.getElementById('btn-process-queue');
  const clearBtn = document.getElementById('btn-clear-queue');
  const processCount = document.getElementById('process-count');
  const queueWarning = document.getElementById('queue-warning');
  const cameraBtn = document.getElementById('btn-camera');
  const uploadBtn = document.getElementById('btn-upload');

  // Update count badge
  queueCount.textContent = `${stats.total} / 5`;
  queueCount.className = stats.isFull
    ? 'text-sm font-bold text-amber-400'
    : 'text-sm font-bold text-indigo-400';

  // Show/hide warning
  if (stats.isFull) {
    queueWarning.classList.remove('hidden');
    cameraBtn.disabled = true;
    uploadBtn.disabled = true;
    cameraBtn.classList.add('opacity-50', 'cursor-not-allowed');
    uploadBtn.classList.add('opacity-50', 'cursor-not-allowed');
  } else {
    queueWarning.classList.add('hidden');
    cameraBtn.disabled = false;
    uploadBtn.disabled = false;
    cameraBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    uploadBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  }

  // Show/hide grid
  if (stats.total > 0) {
    queueGrid.classList.remove('hidden');
    processBtn.classList.remove('hidden');
    clearBtn.classList.remove('hidden');
    processCount.textContent = stats.total;
    
    // Render queue items
    renderQueueGrid();
  } else {
    queueGrid.classList.add('hidden');
    processBtn.classList.add('hidden');
    clearBtn.classList.add('hidden');
  }
}

// Render photo queue grid
function renderQueueGrid() {
  const queueGrid = document.getElementById('photo-queue-grid');
  const queue = uploadQueue.getQueue();
  
  queueGrid.innerHTML = queue.map(item => {
    const statusIcon = {
      ready: '⏳',
      processing: '🔄',
      success: '✅',
      error: '❌'
    }[item.status] || '⏳';
    
    const statusColor = {
      ready: 'bg-slate-700',
      processing: 'bg-blue-500/20 border-blue-500',
      success: 'bg-emerald-500/20 border-emerald-500',
      error: 'bg-red-500/20 border-red-500'
    }[item.status] || 'bg-slate-700';
    
    return `
      <div class="relative group ${statusColor} rounded-lg border border-slate-600 overflow-hidden">
        <img src="${item.preview}" alt="Struk ${item.id}" class="w-full h-32 object-cover">
        <button
          onclick="removeFromQueue(${item.id})"
          class="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow-lg transition-all opacity-0 group-hover:opacity-100"
          ${item.status === 'processing' ? 'disabled' : ''}
        >
          ✕
        </button>
        <div class="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-1 text-center">
          ${statusIcon} Foto ${item.id}
        </div>
      </div>
    `;
  }).join('');
}

// Remove photo from queue (global function for onclick)
window.removeFromQueue = function(id) {
  uploadQueue.removePhoto(id);
  updateQueueUI();
  writeTerminal(`// Foto ${id} dihapus dari antrean`);
};

// Camera & Upload handlers with HTML5 Native Capture Intent
document.getElementById('btn-camera').addEventListener('click', () => {
  const input = document.getElementById('receipt-image');
  
  // HTML5 Native Capture Intent Configuration
  // This triggers the native camera app on mobile devices
  input.setAttribute('accept', 'image/*');
  input.setAttribute('capture', 'environment'); // Use rear camera
  input.removeAttribute('multiple'); // Single photo for camera
  
  console.log('📷 Triggering native camera intent...');
  writeTerminal('// 📷 Membuka kamera bawaan HP...');
  
  // Trigger the file input (OS will handle camera launch)
  input.click();
});

document.getElementById('btn-upload').addEventListener('click', () => {
  const input = document.getElementById('receipt-image');
  
  // Gallery/File picker configuration
  input.setAttribute('accept', 'image/*');
  input.removeAttribute('capture'); // No camera, just file picker
  input.setAttribute('multiple', 'multiple'); // Multiple photos for gallery
  
  console.log('📁 Opening file picker...');
  writeTerminal('// 📁 Membuka galeri foto...');
  
  // Trigger the file input
  input.click();
});

// File input change handler (The Hook Return Saga)
document.getElementById('receipt-image').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files);
  
  // Scenario B: User pressed "Cancel/Back" button
  if (files.length === 0) {
    console.log('❌ User cancelled photo capture/selection');
    writeTerminal('// ❌ Dibatalkan oleh pengguna');
    return;
  }
  
  // Scenario A: User pressed "OK/Checkmark" button
  console.log(`✅ User confirmed ${files.length} photo(s)`);
  writeTerminal(`// ✅ ${files.length} foto diterima, memproses...`);

  for (const file of files) {
    try {
      if (uploadQueue.isFull()) {
        writeTerminal('// ⚠️ Antrean penuh! Maksimal 5 foto.', 'error');
        break;
      }

      // File Blob captured successfully, process it
      await uploadQueue.addPhoto(file);
      writeTerminal(`// ✅ Foto berhasil ditambahkan ke antrean (${uploadQueue.size()}/5)`);
    } catch (error) {
      writeTerminal(`// ❌ Error: ${error.message}`, 'error');
    }
  }

  updateQueueUI();
  
  // Clear input for next capture (important for iOS)
  e.target.value = '';
});

// Handle focus return from camera app
window.addEventListener('focus', () => {
  // Camera app closed, user returned to web app
  console.log('🔄 Focus returned to web app');
});

// Process all photos in queue
document.getElementById('btn-process-queue').addEventListener('click', async () => {
  if (uploadQueue.size() === 0) {
    writeTerminal('// Error: Tidak ada foto dalam antrean', 'error');
    return;
  }

  await runAction(`// Memproses ${uploadQueue.size()} struk secara paralel...`, async () => {
    updateQueueUI(); // Show processing status
    
    const result = await uploadQueue.processAllPhotos();
    
    updateQueueUI(); // Update with results
    
    if (result.success) {
      // Show aggregated results
      document.getElementById('result-summary').innerHTML = `
        <div class="space-y-1">
          <p class="text-emerald-400">✅ ${result.totalProcessed} struk berhasil diproses</p>
          ${result.totalFailed > 0 ? `<p class="text-amber-400">⚠️ ${result.totalFailed} struk gagal terbaca</p>` : ''}
          <p class="text-slate-300">Total Belanja: <strong class="text-indigo-400">Rp ${result.aggregatedData.total.toLocaleString('id-ID')}</strong></p>
          <p class="text-slate-300">Total Item: <strong class="text-indigo-400">${result.aggregatedData.items.length}</strong></p>
        </div>
      `;
      
      document.getElementById('aggregated-json').textContent = JSON.stringify(result.aggregatedData, null, 2);
      document.getElementById('aggregated-results').classList.remove('hidden');
      
      writeTerminal(`// ${result.message}\n\n${JSON.stringify(result.aggregatedData, null, 2)}`);
      
      // Show failed items if any
      if (result.failedItems.length > 0) {
        const failedMsg = result.failedItems.map(f => `Foto ${f.id}: ${f.error}`).join('\n');
        writeTerminal(`\n\n// ⚠️ FOTO GAGAL:\n${failedMsg}`, 'error');
      }
    } else {
      writeTerminal(`// Error: ${result.message}`, 'error');
    }
  });
});

// Clear queue
document.getElementById('btn-clear-queue').addEventListener('click', () => {
  if (confirm('Hapus semua foto dari antrean?')) {
    uploadQueue.clearQueue();
    updateQueueUI();
    document.getElementById('aggregated-results').classList.add('hidden');
    writeTerminal('// Antrean dikosongkan');
  }
});

// Use aggregated data
document.getElementById('btn-use-aggregated').addEventListener('click', () => {
  try {
    const jsonText = document.getElementById('aggregated-json').textContent;
    const data = JSON.parse(jsonText);
    
    if (data.items && data.items.length > 0) {
      // Format items for receipt textarea
      const receiptText = data.items.map(item =>
        `${item.name} ${item.quantity || ''} ${item.unit || ''} Rp ${item.price.toLocaleString('id-ID')}`
      ).join(', ');
      
      document.getElementById('prod-receipt').value = receiptText;
      
      writeTerminal('// ✅ Data gabungan berhasil dimasukkan ke form HPP!');
      
      // Scroll to HPP section
      document.getElementById('prod-receipt').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
});

// Show confirmation dialog for unclear data
async function showConfirmationDialog(confirmationData, originalData) {
  const prompts = confirmationData.prompts;
  const confirmations = [];

  for (const prompt of prompts) {
    const userResponse = await askUserConfirmation(prompt);
    if (userResponse) {
      confirmations.push(userResponse);
    }
  }

  // Submit confirmations
  if (confirmations.length > 0) {
    const finalData = await ApiService.post('/ai/submit-confirmations', {
      originalData,
      confirmations
    });

    document.getElementById('extracted-json').textContent = JSON.stringify(finalData, null, 2);
    document.getElementById('extracted-data').classList.remove('hidden');
    writeTerminal('// ✅ Data dikonfirmasi dan diperbarui!\n\n' + JSON.stringify(finalData, null, 2));
  } else {
    // Use original data
    document.getElementById('extracted-json').textContent = JSON.stringify(originalData, null, 2);
    document.getElementById('extracted-data').classList.remove('hidden');
    writeTerminal(JSON.stringify(originalData, null, 2));
  }
}

// Ask user for confirmation (simple prompt-based for now)
async function askUserConfirmation(prompt) {
  const answer = window.prompt(
    `${prompt.question}\n\nData saat ini: ${JSON.stringify(prompt.currentData, null, 2)}\n\nKetik:\n- "ok" untuk konfirmasi\n- nama baru untuk ubah nama\n- angka untuk ubah harga\n- "hapus" untuk hapus item`
  );

  if (!answer) return null;

  const lowerAnswer = answer.toLowerCase().trim();

  if (lowerAnswer === 'ok' || lowerAnswer === 'ya' || lowerAnswer === 'benar') {
    return {
      itemIndex: prompt.itemIndex,
      action: 'confirm'
    };
  } else if (lowerAnswer === 'hapus' || lowerAnswer === 'delete') {
    return {
      itemIndex: prompt.itemIndex,
      action: 'delete'
    };
  } else if (!isNaN(answer)) {
    return {
      itemIndex: prompt.itemIndex,
      action: 'edit_price',
      newValue: answer
    };
  } else {
    return {
      itemIndex: prompt.itemIndex,
      action: 'edit_name',
      newValue: answer
    };
  }
}

// Use extracted data for HPP calculation
document.getElementById('btn-use-data').addEventListener('click', () => {
  try {
    const jsonText = document.getElementById('extracted-json').textContent;
    const data = JSON.parse(jsonText);
    
    if (data.items && data.items.length > 0) {
      // Format items for receipt textarea
      const receiptText = data.items.map(item => 
        `${item.name} ${item.quantity || ''} ${item.unit || ''} Rp ${item.price.toLocaleString('id-ID')}`
      ).join(', ');
      
      document.getElementById('prod-receipt').value = receiptText;
      
      writeTerminal('// ✅ Data berhasil dimasukkan ke form HPP!');
      
      // Scroll to HPP section
      document.getElementById('prod-receipt').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  } catch (error) {
    writeTerminal(`// Error: ${error.message}`, 'error');
  }
});

// Voice note processing
document.getElementById('btn-voice').addEventListener('click', async () => {
  await runAction('// Sedang memproses voice note...', async () => {
    const voiceText = fieldValue('voice-text', 'Voice note text');
    const responseData = await ApiService.post('/ai/voice-note', { voiceText });
    
    writeTerminal(responseData);
    
    // Optionally auto-fill to receipt field
    if (confirm('Gunakan hasil ini untuk form HPP?')) {
      document.getElementById('prod-receipt').value = responseData;
      document.getElementById('prod-receipt').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

// Modular SOP generation
document.getElementById('btn-sop-modular').addEventListener('click', async () => {
  await runAction('// Sedang membuat SOP modular...', async () => {
    const role = fieldValue('sop-role', 'Role');
    const actor = fieldValue('sop-actor', 'Aktor');
    const tasks = fieldValue('sop-tasks', 'Tugas');
    const criticalPoints = fieldValue('sop-critical', 'Poin kritis', false);
    
    const responseData = await ApiService.post('/ai/generate-sop-modular', {
      role,
      actor,
      tasks,
      criticalPoints
    });
    
    writeTerminal(responseData);
  });
});
checkHealth();
