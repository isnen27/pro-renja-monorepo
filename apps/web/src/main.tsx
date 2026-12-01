import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Pembersihan otomatis satu kali untuk sisa data dummy operasional di localStorage
try {
  if (!localStorage.getItem('aksi_dummy_purged_v2')) {
    const operationalPrefixes = [
      'rab_worksheet_',
      'rab_aa_',
      'rab_monitoring_',
      'rab_rpd_',
      'rab_revisi_',
      'kak_pengadaan_list_',
      'evaluasi_',
      'renja_e2_bab',
      'renja_e2_lampiran',
      'renja_e1_',
      'forum_penelaahan_',
    ];
    Object.keys(localStorage).forEach((key) => {
      if (operationalPrefixes.some((p) => key.startsWith(p))) {
        localStorage.removeItem(key);
      }
    });
    localStorage.setItem('aksi_dummy_purged_v2', 'true');
  }
} catch {}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
