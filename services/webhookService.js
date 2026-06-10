import crypto from 'crypto';

export function verifyMidtransSignature(orderId, statusCode, grossAmount, serverKey) {
  const payloadString = `${orderId}${statusCode}${grossAmount}${serverKey}`;
  return crypto.createHash('sha512').update(payloadString).digest('hex');
}

export function validateMidtransPayload(payload, serverKey) {
  const requiredFields = ['order_id', 'status_code', 'gross_amount', 'transaction_status'];
  const missing = requiredFields.filter((field) => !payload[field]);

  if (missing.length > 0) {
    return {
      valid: false,
      reason: `Payload Midtrans tidak lengkap: ${missing.join(', ')}`
    };
  }

  if (!payload.signature_key) {
    return {
      valid: true,
      signatureChecked: false,
      reason: 'Signature tidak dikirim. Diizinkan untuk mode simulator lokal.'
    };
  }

  const expectedSignature = verifyMidtransSignature(
    payload.order_id,
    payload.status_code,
    payload.gross_amount,
    serverKey
  );

  return {
    valid: payload.signature_key === expectedSignature,
    signatureChecked: true,
    expectedSignature,
    reason: payload.signature_key === expectedSignature
      ? 'Signature Midtrans valid.'
      : 'Signature Midtrans tidak cocok.'
  };
}

export function handlePremiumActivation(payload) {
  const paidStatuses = ['settlement', 'capture'];

  if (paidStatuses.includes(payload.transaction_status)) {
    return {
      success: true,
      status: 'PRO_ACTIVE',
      orderId: payload.order_id,
      message: 'Lisensi premium berhasil diaktifkan secara otomatis.',
      activatedAt: new Date().toISOString()
    };
  }

  return {
    success: false,
    status: 'TRIAL',
    orderId: payload.order_id,
    message: 'Menunggu penyelesaian transaksi.'
  };
}

export function normalizeFonnteMessage(payload) {
  return {
    sender: payload.sender || payload.from || payload.phone || 'unknown',
    name: payload.name || payload.pushName || 'Pelanggan WhatsApp',
    message: payload.message || payload.text || payload.body || '',
    receivedAt: new Date().toISOString()
  };
}
