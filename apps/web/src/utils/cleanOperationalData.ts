/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Daftar prefix dan key localStorage khusus untuk cluster:
 * - BERANDA
 * - RENCANA KERJA (Eselon I & Eselon II)
 * - PENGANGGARAN & BIAYA (TOR/KAK, RAB, RPD, Evaluasi, Forum, Revisi, Blokir)
 * 
 * Sesuai arahan:
 * - Seluruh data cluster REFERENSI (Data Pejabat, Lokasi, SBM, SBK, Asumsi Makro, Series Anggaran)
 * - Seluruh data cluster ADMINISTRASI & PENGGUNA (User Management, Auth Session, Theme, Notifikasi)
 * TETAP DIPERTAHANKAN.
 */

export const PROTECTED_EXACT_KEYS = new Set([
  "aksi_auth_user",
  "aksi_users_list",
  "aksi_notifications",
  "aksi_notif_marked_read",
  "aksi-theme",
  "renja_e2_user_role",
  "renja_user_role",
  "aksi_active_tahun",
  "local_ai_renja_config",
  "renja_data_pejabat",
  "aksi_master_pejabat",
]);

export function isKeyInOperationalWorkCluster(key: string): boolean {
  // Jangan hapus key yang dilindungi
  if (PROTECTED_EXACT_KEYS.has(key)) return false;

  // Prefix atau key yang terkait langsung dengan cluster BERANDA, RENCANA KERJA, PENGANGGARAN & BIAYA:
  const operationalPrefixes = [
    // Rencana Kerja Eselon I
    "renja_e1_",
    "evaluasi_renja_eselon1_",
    "renja_bab1_",
    "renja_bab2_",

    // Rencana Kerja Eselon II
    "renja_e2_active_histori",
    "renja_e2_monitoring_list",
    "renja_e2_bab1_data",
    "renja_e2_bab2_data",
    "renja_e2_bab3_data",
    "renja_e2_lampiran_data",
    "evaluasi_renja_eselon2_",

    // TOR / KAK
    "kak_active_histori",
    "kak_monitoring_list",
    "kak_evaluasi_",
    "evaluasi_kak_",
    "kak_form_",

    // RAB & Kertas Kerja
    "rab_active_histori",
    "rab_monitoring_list",
    "rab_worksheet_",
    "rab_rpd_",
    "rab_aa_",
    "rab_monitoring_blokir_",
    "rab_realisasi_",
    "rab_catatan_penelaahan_",
    "rab_forum_",
    "rab_revisi_",
    "evaluasi_rab_",
  ];

  return operationalPrefixes.some((prefix) => key.startsWith(prefix));
}

/**
 * Membersihkan cache dan data dummy operasional Rencana Kerja & Penganggaran
 */
export function purgeOperationalClusterData(): number {
  if (typeof window === "undefined" || !window.localStorage) return 0;

  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && isKeyInOperationalWorkCluster(key)) {
      keysToRemove.push(key);
    }
  }

  keysToRemove.forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error(`Gagal menghapus key ${key}:`, e);
    }
  });

  // Trigger event agar komponen UI langsung tersinkronisasi
  window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new Event("aksi_operational_data_cleared"));

  return keysToRemove.length;
}
