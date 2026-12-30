import React from 'react';

export default function OfflineIndicator() {
  return (
    <div className="offline-bar">
      <span className="offline-icon">⚡</span>
      Mode Offline — Data tersimpan lokal, akan sync otomatis saat online
    </div>
  );
}
