/**
 * Multi-Provider AI System - Usage Examples
 * Demonstrates how to use the automatic fallback system
 */

import { 
  callAIWithFallback, 
  callAIVisionWithFallback,
  getProviderStatus,
  testAllProviders 
} from '../config/aiProviders.js';

/**
 * Example 1: Simple Text Generation with Automatic Fallback
 */
async function example1_SimpleTextGeneration() {
  console.log('\n=== Example 1: Simple Text Generation ===\n');
  
  try {
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: 'Jelaskan apa itu HPP dalam bisnis kuliner dalam 2 kalimat.' }]
        }
      ],
      systemInstruction: {
        parts: [{ text: 'Anda adalah konsultan bisnis kuliner Indonesia.' }]
      }
    };
    
    const result = await callAIWithFallback(payload);
    
    console.log('✅ Success!');
    console.log('Provider used:', result.provider);
    console.log('Duration:', result.duration, 'ms');
    console.log('Response:', result.response);
    console.log('Total attempts:', result.attempts.length);
    
  } catch (error) {
    console.error('❌ All providers failed:', error.message);
    console.error('Attempts:', error.attempts);
  }
}

/**
 * Example 2: Image OCR with Automatic Fallback
 */
async function example2_ImageOCR() {
  console.log('\n=== Example 2: Image OCR (Receipt Extraction) ===\n');
  
  try {
    // Simulate base64 image (in real use, this comes from user upload)
    const fakeBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const mimeType = 'image/png';
    const prompt = `Ekstrak data dari struk belanja ini. 
    Format output JSON:
    {
      "items": [{"name": "...", "price": ...}],
      "total": ...,
      "date": "..."
    }`;
    
    const result = await callAIVisionWithFallback(fakeBase64, mimeType, prompt);
    
    console.log('✅ Success!');
    console.log('Provider used:', result.provider);
    console.log('Duration:', result.duration, 'ms');
    console.log('Response:', result.response);
    
  } catch (error) {
    console.error('❌ All providers failed:', error.message);
  }
}

/**
 * Example 3: Handle Rate Limit Scenario
 */
async function example3_RateLimitHandling() {
  console.log('\n=== Example 3: Rate Limit Handling ===\n');
  
  try {
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: 'Hitung 2+2' }]
        }
      ]
    };
    
    // System will automatically try next provider if rate limited
    const result = await callAIWithFallback(payload, {
      maxRetries: 2,  // Retry each provider max 2 times
      timeout: 15000  // 15 second timeout per request
    });
    
    console.log('✅ Success after handling rate limits!');
    console.log('Provider used:', result.provider);
    console.log('Attempts made:', result.attempts);
    
    // Show which providers were tried
    result.attempts.forEach((attempt, i) => {
      console.log(`\nAttempt ${i + 1}:`);
      console.log('  Provider:', attempt.provider);
      console.log('  Success:', attempt.success);
      if (!attempt.success) {
        console.log('  Error:', attempt.error);
        console.log('  Rate Limited:', attempt.isRateLimit);
      }
    });
    
  } catch (error) {
    console.error('❌ All providers exhausted');
    console.error('Total attempts:', error.attempts?.length || 0);
  }
}

/**
 * Example 4: Check Provider Status
 */
async function example4_CheckProviderStatus() {
  console.log('\n=== Example 4: Provider Status ===\n');
  
  const status = getProviderStatus();
  
  console.log('Total providers:', status.total);
  console.log('Active providers:', status.active);
  console.log('\nProvider details:');
  
  status.providers.forEach(p => {
    console.log(`\n${p.name}:`);
    console.log('  Priority:', p.priority);
    console.log('  Configured:', p.configured ? '✅' : '❌');
    console.log('  Enabled:', p.enabled ? '✅' : '❌');
  });
}

/**
 * Example 5: Test All Providers (Health Check)
 */
async function example5_TestAllProviders() {
  console.log('\n=== Example 5: Test All Providers ===\n');
  
  console.log('Testing all configured providers...\n');
  
  const results = await testAllProviders();
  
  results.forEach(result => {
    console.log(`${result.provider}:`);
    console.log('  Status:', result.status);
    if (result.status === 'online') {
      console.log('  Response time:', result.duration, 'ms');
    } else {
      console.log('  Error:', result.error);
    }
    console.log('');
  });
}

/**
 * Example 6: Real-World Usage in API Endpoint
 */
async function example6_RealWorldAPIUsage() {
  console.log('\n=== Example 6: Real-World API Usage ===\n');
  
  // Simulate Express.js route handler
  const req = {
    body: {
      productName: 'Nasi Goreng Spesial',
      sellPrice: 25000,
      targetPorsi: 50
    }
  };
  
  try {
    // Build AI prompt
    const prompt = `Analisis margin resep untuk menu kuliner berikut.
    
Nama menu: ${req.body.productName}
Harga jual per porsi: Rp ${req.body.sellPrice}
Target produksi: ${req.body.targetPorsi} porsi

Hitung HPP per porsi, margin kotor, dan rekomendasi.`;
    
    const systemPrompt = 'Anda adalah akuntan ahli untuk bisnis kuliner Indonesia.';
    
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };
    
    // Call AI with automatic fallback
    const result = await callAIWithFallback(payload, {
      maxRetries: 3,
      timeout: 30000
    });
    
    // Log for monitoring
    console.log(`[API] Request processed by ${result.provider} in ${result.duration}ms`);
    
    // Return response to client
    const response = {
      success: true,
      response: result.response,
      metadata: {
        provider: result.provider,
        duration: result.duration,
        attempts: result.attempts.length
      }
    };
    
    console.log('\n✅ API Response:', JSON.stringify(response, null, 2));
    
  } catch (error) {
    console.error('❌ API Error:', error.message);
    
    // Return error to client
    const errorResponse = {
      success: false,
      error: 'Semua AI provider sedang sibuk. Silakan coba lagi.',
      details: error.attempts
    };
    
    console.log('\n❌ Error Response:', JSON.stringify(errorResponse, null, 2));
  }
}

/**
 * Example 7: Monitoring and Logging
 */
async function example7_MonitoringAndLogging() {
  console.log('\n=== Example 7: Monitoring & Logging ===\n');
  
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: 'Test monitoring' }]
      }
    ]
  };
  
  try {
    const result = await callAIWithFallback(payload);
    
    // Log for monitoring dashboard
    const logEntry = {
      timestamp: new Date().toISOString(),
      success: true,
      provider: result.provider,
      duration: result.duration,
      attempts: result.attempts.length,
      failedProviders: result.attempts
        .filter(a => !a.success)
        .map(a => a.provider)
    };
    
    console.log('📊 Monitoring Log:');
    console.log(JSON.stringify(logEntry, null, 2));
    
    // You can send this to monitoring service (e.g., Datadog, New Relic)
    // await sendToMonitoring(logEntry);
    
  } catch (error) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      success: false,
      error: error.message,
      attempts: error.attempts?.length || 0,
      allProvidersFailed: true
    };
    
    console.log('📊 Error Log:');
    console.log(JSON.stringify(logEntry, null, 2));
    
    // Alert on-call engineer
    // await sendAlert(logEntry);
  }
}

/**
 * Run all examples
 */
async function runAllExamples() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║   Multi-Provider AI System - Usage Examples           ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  
  await example1_SimpleTextGeneration();
  await example2_ImageOCR();
  await example3_RateLimitHandling();
  await example4_CheckProviderStatus();
  await example5_TestAllProviders();
  await example6_RealWorldAPIUsage();
  await example7_MonitoringAndLogging();
  
  console.log('\n✅ All examples completed!\n');
}

// Run examples if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runAllExamples().catch(console.error);
}

export {
  example1_SimpleTextGeneration,
  example2_ImageOCR,
  example3_RateLimitHandling,
  example4_CheckProviderStatus,
  example5_TestAllProviders,
  example6_RealWorldAPIUsage,
  example7_MonitoringAndLogging
};

// Made with Bob
