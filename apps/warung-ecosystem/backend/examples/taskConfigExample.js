/**
 * Example Usage of AI Task Configuration System
 * 
 * This file demonstrates how to use the task-based AI system
 * with automatic provider fallback and context chunking
 */

import { callAIWithTask, getAvailableTasks } from '../services/ai-task-config.js';

/**
 * Example 1: Calculate HPP (Harga Pokok Penjualan)
 */
async function exampleHitungHPP() {
  console.log('\n=== Example 1: Hitung HPP ===\n');
  
  const userInput = `
    Saya mau hitung HPP untuk nasi goreng.
    Harga jual per porsi: Rp 15.000
    Target produksi: 50 porsi
    
    Belanja bahan:
    - Beras 5kg: Rp 75.000
    - Ayam 2kg: Rp 60.000
    - Telur 1kg: Rp 25.000
    - Bumbu-bumbu: Rp 40.000
    - Minyak goreng 2L: Rp 30.000
    - Gas: Rp 20.000
    
    Apakah margin saya aman?
  `;
  
  try {
    const result = await callAIWithTask('hitung-hpp', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    console.log('- Context used:', result.contextUsed, 'chars');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 2: Generate SOP
 */
async function exampleGenerateSOP() {
  console.log('\n=== Example 2: Generate SOP ===\n');
  
  const userInput = `
    Buatkan SOP untuk karyawan kasir warung saya.
    Masalahnya sering ada selisih uang kas di akhir hari.
    Kadang lebih, kadang kurang.
    
    Saya mau SOP yang jelas untuk:
    1. Cara terima uang dari pelanggan
    2. Cara hitung kembalian
    3. Cara tutup kas di akhir hari
  `;
  
  try {
    const result = await callAIWithTask('generate-sop', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 3: Chat Kasir (Real-time help)
 */
async function exampleChatKasir() {
  console.log('\n=== Example 3: Chat Kasir ===\n');
  
  const userInput = `
    Pelanggan bayar Rp 50.000 untuk total Rp 37.500.
    Kembaliannya berapa ya? Terus cara ngitungnya gimana biar ga salah?
  `;
  
  try {
    const result = await callAIWithTask('chat-kasir', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 4: Analisis Kompetitor
 */
async function exampleAnalisisKompetitor() {
  console.log('\n=== Example 4: Analisis Kompetitor ===\n');
  
  const userInput = `
    Warung sebelah jual nasi goreng Rp 12.000, saya jual Rp 15.000.
    Mereka ramai terus, saya sepi.
    
    Data kompetitor:
    - Nasi goreng: Rp 12.000 (saya Rp 15.000)
    - Mie goreng: Rp 10.000 (saya Rp 13.000)
    - Buka jam 06:00 (saya jam 07:00)
    - Ada promo Senin diskon 20%
    - Tempat parkir luas
    
    Apa yang harus saya lakukan?
  `;
  
  try {
    const result = await callAIWithTask('analisis-kompetitor', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 5: Business Advice (General)
 */
async function exampleBusinessAdvice() {
  console.log('\n=== Example 5: Business Advice ===\n');
  
  const userInput = `
    Hari ini penjualan turun 30% dari biasanya.
    Cuaca hujan seharian.
    Banyak bahan yang udah disiapkan jadi mubazir.
    
    Gimana cara antisipasi besok kalau cuaca masih hujan?
  `;
  
  try {
    const result = await callAIWithTask('business-advice', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 6: Smart Strategy (5 Whys + Poka-Yoke)
 */
async function exampleSmartStrategy() {
  console.log('\n=== Example 6: Smart Strategy ===\n');
  
  const userInput = `
    Masalah: Karyawan sering lupa matikan kompor setelah selesai masak.
    Sudah 2x hampir kebakaran.
    
    Tolong analisis kenapa ini terjadi dan buatkan sistem pencegahannya.
  `;
  
  try {
    const result = await callAIWithTask('smart-strategy', userInput);
    
    console.log('Response:', result.response);
    console.log('\nMetadata:');
    console.log('- Provider:', result.provider);
    console.log('- Model:', result.model);
    console.log('- Duration:', result.duration, 'ms');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Example 7: Get Available Tasks
 */
function exampleGetAvailableTasks() {
  console.log('\n=== Example 7: Available Tasks ===\n');
  
  const tasks = getAvailableTasks();
  
  console.log('Available tasks:');
  tasks.forEach(task => {
    console.log(`- ${task.name}`);
    console.log(`  Model: ${task.model}`);
    console.log(`  Knowledge Base: ${task.hasKnowledgeBase ? task.knowledgeBase : 'None'}`);
  });
}

/**
 * Example 8: Error Handling (All providers fail)
 */
async function exampleErrorHandling() {
  console.log('\n=== Example 8: Error Handling ===\n');
  
  // This will fail if all providers are rate limited or down
  const userInput = 'Test error handling';
  
  try {
    const result = await callAIWithTask('hitung-hpp', userInput, {
      timeout: 5000,  // Short timeout to simulate failure
      maxRetries: 1   // Only 1 retry
    });
    
    console.log('Response:', result.response);
    
  } catch (error) {
    console.error('Error caught:');
    console.error('- Message:', error.message);
    console.error('- Task:', error.task);
    console.error('- Model:', error.model);
    console.error('- Duration:', error.duration, 'ms');
    
    if (error.attempts) {
      console.error('- Attempts:', error.attempts.length);
      error.attempts.forEach((attempt, i) => {
        console.error(`  ${i + 1}. ${attempt.provider} - ${attempt.success ? 'Success' : 'Failed'}`);
      });
    }
  }
}

/**
 * Run all examples
 */
async function runAllExamples() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   AI Task Configuration System - Usage Examples            ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  // Show available tasks first
  exampleGetAvailableTasks();
  
  // Run examples one by one
  // Uncomment the ones you want to test
  
  // await exampleHitungHPP();
  // await exampleGenerateSOP();
  // await exampleChatKasir();
  // await exampleAnalisisKompetitor();
  // await exampleBusinessAdvice();
  // await exampleSmartStrategy();
  // await exampleErrorHandling();
  
  console.log('\n✅ Examples completed!\n');
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runAllExamples().catch(console.error);
}

export {
  exampleHitungHPP,
  exampleGenerateSOP,
  exampleChatKasir,
  exampleAnalisisKompetitor,
  exampleBusinessAdvice,
  exampleSmartStrategy,
  exampleGetAvailableTasks,
  exampleErrorHandling
};

// Made with Bob