/**
 * RintisAI Chatbot Interface
 * Unified conversational UI with cognitive routing
 */

class ChatInterface {
  constructor() {
    this.activeMode = 'smart-strategy';
    this.chatMessages = [];
    this.mediaAttachments = [];
    this.uploadQueue = new UploadQueueManager();
    
    this.initializeElements();
    this.bindEvents();
    this.initializeMobileDetection();
  }

  initializeElements() {
    this.elements = {
      modeSelector: document.getElementById('mode-selector'),
      chatMessages: document.getElementById('chat-messages'),
      chatInput: document.getElementById('chat-input'),
      btnSend: document.getElementById('btn-send-message'),
      btnToggleMedia: document.getElementById('btn-toggle-media'),
      mediaDrawer: document.getElementById('media-drawer'),
      btnCamera: document.getElementById('btn-camera-capture'),
      btnGallery: document.getElementById('btn-gallery-upload'),
      btnVoice: document.getElementById('btn-voice-record'),
      fileInput: document.getElementById('file-input-hidden'),
      legacyDashboard: document.getElementById('legacy-dashboard')
    };
  }

  bindEvents() {
    // Mode selector
    this.elements.modeSelector.addEventListener('change', (e) => {
      this.activeMode = e.target.value;
      this.addSystemMessage(`Mode diubah ke: ${this.getModeLabel(this.activeMode)}`);
    });

    // Send message
    this.elements.btnSend.addEventListener('click', () => this.sendMessage());
    this.elements.chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    // Toggle media drawer
    this.elements.btnToggleMedia.addEventListener('click', () => {
      this.elements.mediaDrawer.classList.toggle('hidden');
    });

    // Media buttons
    this.elements.btnCamera.addEventListener('click', () => this.openCamera());
    this.elements.btnGallery.addEventListener('click', () => this.openGallery());
    this.elements.btnVoice.addEventListener('click', () => this.recordVoice());

    // File input
    this.elements.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

    // Auto-resize textarea
    this.elements.chatInput.addEventListener('input', () => {
      this.elements.chatInput.style.height = 'auto';
      this.elements.chatInput.style.height = this.elements.chatInput.scrollHeight + 'px';
    });
  }

  initializeMobileDetection() {
    const isMobile = /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      // Hide camera button on desktop
      this.elements.btnCamera.style.display = 'none';
    }
  }

  getModeLabel(mode) {
    const labels = {
      'smart-strategy': '🎯 Strategi Operasional',
      'recipe-costing': '💰 Kalkulasi HPP & Resep',
      'vision-receipt': '📸 Scan Struk Belanja',
      'voice-expense': '🎤 Voice Note Belanja',
      'general-chat': '💬 Chat Umum'
    };
    return labels[mode] || mode;
  }

  async sendMessage() {
    const text = this.elements.chatInput.value.trim();
    
    if (!text && this.mediaAttachments.length === 0) {
      return;
    }

    // Add user message to chat
    if (text) {
      this.addUserMessage(text);
    }

    // Clear input
    this.elements.chatInput.value = '';
    this.elements.chatInput.style.height = 'auto';

    // Show typing indicator
    const typingId = this.addTypingIndicator();

    try {
      // Prepare payload
      const payload = {
        routing_config: {
          active_agent_mode: this.activeMode,
          stream_response: false,
          fallback_enabled: true
        },
        session_telemetry: {
          account_id: 'USER_SESSION_ID',
          client_timestamp: new Date().toISOString()
        },
        multi_modal_payload: {
          text_prompt: text,
          media_attachments: this.mediaAttachments
        }
      };

      // Route to appropriate endpoint based on mode
      const response = await this.routeRequest(payload);
      
      // Remove typing indicator
      this.removeTypingIndicator(typingId);

      // Add AI response
      this.addAIMessage(response);

      // Clear media attachments
      this.mediaAttachments = [];

    } catch (error) {
      this.removeTypingIndicator(typingId);
      this.addErrorMessage(error.message);
    }
  }

  async routeRequest(payload) {
    const { active_agent_mode } = payload.routing_config;
    const { text_prompt, media_attachments } = payload.multi_modal_payload;

    switch (active_agent_mode) {
      case 'smart-strategy':
        return await this.handleSmartStrategy(text_prompt);
      
      case 'recipe-costing':
        return await this.handleRecipeCosting(text_prompt);
      
      case 'vision-receipt':
        return await this.handleVisionReceipt(media_attachments);
      
      case 'voice-expense':
        return await this.handleVoiceExpense(text_prompt);
      
      default:
        return await this.handleGeneralChat(text_prompt);
    }
  }

  async handleSmartStrategy(text) {
    const response = await ApiService.post('/ai/smart-strategy', {
      userInput: text,
      userMetadata: {
        owner_name: 'Pemilik Warung',
        business_name: 'Warung Kuliner',
        geographical_context: 'Indonesia',
        business_type: 'Warung Makan'
      }
    });

    return this.formatSmartStrategyResponse(response);
  }

  async handleRecipeCosting(text) {
    // Parse text for recipe costing (simplified)
    const response = await ApiService.post('/ai/recipe-costing', {
      productName: 'Menu dari Chat',
      sellPrice: 25000,
      targetPorsi: 50,
      rawReceipt: text
    });

    return response;
  }

  async handleVisionReceipt(attachments) {
    if (attachments.length === 0) {
      throw new Error('Tidak ada foto yang di-upload');
    }

    // Use existing upload queue for parallel processing
    const response = await ApiService.post('/ai/extract-receipt-bulk', {
      receipts: attachments.map(att => ({
        imageBase64: att.data,
        mimeType: att.mimeType
      }))
    });

    return this.formatReceiptResponse(response);
  }

  async handleVoiceExpense(text) {
    const response = await ApiService.post('/ai/voice-note', {
      voiceText: text
    });

    return response;
  }

  async handleGeneralChat(text) {
    // Fallback to smart strategy for general chat
    return await this.handleSmartStrategy(text);
  }

  formatSmartStrategyResponse(response) {
    if (response.status === 'success' && response.response_data) {
      const data = response.response_data;
      return `
📊 **Analisis Akar Masalah:**
${data.smart_advisor?.root_cause_analysis || 'N/A'}

💡 **Solusi Sistem Fail-Safe:**
${data.smart_advisor?.mindset_shift_solution || 'N/A'}

📋 **${data.actionable_sop?.document_title || 'SOP'}**
Target: ${data.actionable_sop?.targeted_staff_role || 'Semua'}

**Langkah Operasional:**
${data.actionable_sop?.operational_steps?.map((step, i) => `${i + 1}. ${step}`).join('\n') || 'N/A'}

🔒 **Mekanisme Pengunci:**
${data.actionable_sop?.poka_yoke_mechanisms?.map(m => `✓ ${m}`).join('\n') || 'N/A'}
      `.trim();
    }
    return JSON.stringify(response, null, 2);
  }

  formatReceiptResponse(response) {
    if (response.aggregatedData) {
      const data = response.aggregatedData;
      return `
✅ **${response.totalProcessed} struk berhasil diproses**
${response.totalFailed > 0 ? `⚠️ ${response.totalFailed} struk gagal terbaca` : ''}

💰 **Total Belanja:** Rp ${data.total.toLocaleString('id-ID')}
📦 **Total Item:** ${data.items.length}

**Rincian:**
${data.items.map(item => `• ${item.name}: Rp ${item.price.toLocaleString('id-ID')}`).join('\n')}
      `.trim();
    }
    return JSON.stringify(response, null, 2);
  }

  addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex gap-3 items-start justify-end';
    messageDiv.innerHTML = `
      <div class="flex-1 max-w-[80%]">
        <div class="bg-indigo-600 rounded-2xl rounded-tr-none p-4">
          <p class="text-white text-sm whitespace-pre-wrap">${this.escapeHtml(text)}</p>
        </div>
        <span class="text-xs text-slate-500 mt-1 block text-right">Baru saja</span>
      </div>
      <div class="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
        <span class="text-white font-bold text-xs">U</span>
      </div>
    `;
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  addAIMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex gap-3 items-start';
    messageDiv.innerHTML = `
      <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
        <span class="text-white font-bold text-xs">AI</span>
      </div>
      <div class="flex-1">
        <div class="bg-[#1a2332] rounded-2xl rounded-tl-none p-4 border border-slate-700">
          <p class="text-slate-300 text-sm whitespace-pre-wrap">${this.escapeHtml(text)}</p>
        </div>
        <span class="text-xs text-slate-500 mt-1 block">Baru saja</span>
      </div>
    `;
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  addSystemMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex justify-center';
    messageDiv.innerHTML = `
      <div class="bg-slate-800/50 text-slate-400 text-xs px-3 py-1 rounded-full">
        ${this.escapeHtml(text)}
      </div>
    `;
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  addErrorMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex gap-3 items-start';
    messageDiv.innerHTML = `
      <div class="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
        <span class="text-white font-bold text-xs">!</span>
      </div>
      <div class="flex-1">
        <div class="bg-red-500/10 border border-red-500/30 rounded-2xl rounded-tl-none p-4">
          <p class="text-red-400 text-sm">${this.escapeHtml(text)}</p>
        </div>
      </div>
    `;
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  addTypingIndicator() {
    const id = 'typing-' + Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.id = id;
    messageDiv.className = 'flex gap-3 items-start';
    messageDiv.innerHTML = `
      <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
        <span class="text-white font-bold text-xs">AI</span>
      </div>
      <div class="flex-1">
        <div class="bg-[#1a2332] rounded-2xl rounded-tl-none p-4 border border-slate-700">
          <div class="flex gap-1">
            <div class="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
            <div class="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
          </div>
        </div>
      </div>
    `;
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
    return id;
  }

  removeTypingIndicator(id) {
    const element = document.getElementById(id);
    if (element) {
      element.remove();
    }
  }

  openCamera() {
    this.elements.fileInput.setAttribute('capture', 'environment');
    this.elements.fileInput.removeAttribute('multiple');
    this.elements.fileInput.click();
  }

  openGallery() {
    this.elements.fileInput.removeAttribute('capture');
    this.elements.fileInput.setAttribute('multiple', 'multiple');
    this.elements.fileInput.click();
  }

  recordVoice() {
    this.addSystemMessage('Fitur voice recording akan segera hadir');
  }

  async handleFileSelect(e) {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    for (const file of files) {
      const reader = new FileReader();
      reader.onload = (event) => {
        this.mediaAttachments.push({
          type: 'image',
          mimeType: file.type,
          data: event.target.result,
          name: file.name
        });
        this.addSystemMessage(`📎 ${file.name} ditambahkan`);
      };
      reader.readAsDataURL(file);
    }

    // Clear input
    e.target.value = '';
    
    // Close drawer
    this.elements.mediaDrawer.classList.add('hidden');
  }

  scrollToBottom() {
    this.elements.chatMessages.scrollTop = this.elements.chatMessages.scrollHeight;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize chat interface when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.chatInterface = new ChatInterface();
});

// Made with Bob