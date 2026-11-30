import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { purgeOperationalClusterData } from './utils/cleanOperationalData';

// Satu kali pembersihan otomatis untuk migrasi dari data dummy ke data riil (versi 2027)
try {
  const MIGRATION_KEY = "aksi_operational_dummy_purged_v1";
  if (!localStorage.getItem(MIGRATION_KEY)) {
    purgeOperationalClusterData();
    localStorage.setItem(MIGRATION_KEY, "true");
  }
} catch (e) {
  console.error("Inisialisasi pembersihan cache dummy:", e);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
