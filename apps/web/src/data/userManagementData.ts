/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import unitKerjaData from "./unitKerjaData.json";

export interface UserAccount {
  id: string;
  dbId?: number;
  nip: string;
  nama: string;
  email?: string;
  jabatan: string;
  unitKerja: string;
  password: string;
  peran: string[];
  status: "Online" | "Offline";
  terakhirLogin: string;
}

export interface SystemNotification {
  id: string;
  judul: string;
  pesan: string;
  kategori: "Penting" | "Info" | "Peringatan" | "Tindak Lanjut";
  waktu: string;
  targetUnit?: string;
  targetPeran?: string;
  dibaca?: boolean;
}

export const DAFTAR_PERAN = [
  "Operator Eselon I",
  "Approver Eselon I",
  "Operator Eselon II",
  "Approver Eselon II",
  "BINCANG",
  "Tim Perencanaan",
  "Tim Penganggaran",
  "PEKA",
  "Super Admin",
] as const;

export type PeranType = (typeof DAFTAR_PERAN)[number];

// Daftar Unit Kerja Resmi (Nomenklatur Submenu Unit Kerja PPATK)
export const DAFTAR_UNIT_KERJA_PPATK: { kode: string; nama: string; labelLengkap: string }[] = [
  { kode: "SETIA", nama: "Sekretariat Utama", labelLengkap: "SETIA - Sekretariat Utama (Eselon I)" },
  { kode: "TEGAS", nama: "Deputi Bidang Strategi dan Kerja Sama", labelLengkap: "TEGAS - Deputi Bidang Strategi dan Kerja Sama (Eselon I)" },
  { kode: "PENGASUH", nama: "Deputi Bidang Pelaporan dan Pengawasan Kepatuhan", labelLengkap: "PENGASUH - Deputi Bidang Pelaporan dan Pengawasan Kepatuhan (Eselon I)" },
  { kode: "ASA", nama: "Deputi Bidang Analisis dan Pemeriksaan", labelLengkap: "ASA - Deputi Bidang Analisis dan Pemeriksaan (Eselon I)" },
  ...unitKerjaData.map((u) => ({
    kode: u.singkatan,
    nama: u.nama,
    labelLengkap: `${u.singkatan} - ${u.nama}`,
  })),
];

// Kata kunci jabatan pejabat resmi PPATK
export const KATA_KUNCI_PEJABAT = [
  "kepala ppatk",
  "deputi",
  "kepala pusat",
  "kepala biro",
  "direktur",
  "sekretaris utama",
  "inspektur",
];

export function isPejabatJabatan(jabatan: string): boolean {
  if (!jabatan) return false;
  const lower = jabatan.toLowerCase();
  return KATA_KUNCI_PEJABAT.some((k) => lower.includes(k));
}

// Validasi Aturan Bisnis Pemberian Peran
export function validateRoles(
  nama: string,
  roles: string[],
  userNipOrId?: string
): { valid: boolean; message?: string } {
  // Aturan 1: Super Admin hanya dapat disematkan pada user Isnen Hadi Al Ghozali dengan ID / NIP 199002272012101003
  const hasSuperAdmin = roles.includes("Super Admin");
  const isTargetSuperAdmin =
    nama.trim().toLowerCase() === "isnen hadi al ghozali" ||
    (userNipOrId && userNipOrId.trim() === "199002272012101003");

  if (hasSuperAdmin && !isTargetSuperAdmin) {
    return {
      valid: false,
      message:
        "Peran 'Super Admin' hanya dapat disematkan secara khusus pada user 'Isnen Hadi Al Ghozali' dengan ID 199002272012101003.",
    };
  }

  // Aturan 2: Role Operator dan Approver tidak dapat disematkan dalam 1 user
  const hasOperator =
    roles.includes("Operator Eselon I") || roles.includes("Operator Eselon II");
  const hasApprover =
    roles.includes("Approver Eselon I") || roles.includes("Approver Eselon II");

  if (hasOperator && hasApprover) {
    return {
      valid: false,
      message:
        "Pemisahan Fungsi (Segregation of Duties): Peran 'Operator' dan 'Approver' tidak dapat disematkan pada pengguna yang sama secara bersamaan.",
    };
  }

  return { valid: true };
}

// Master Awal Pengguna Aplikasi
export const INITIAL_USERS: UserAccount[] = [
  {
    id: "USR-00",
    nip: "199002272012101003",
    nama: "Isnen Hadi Al Ghozali",
    jabatan: "Kepala Biro Perencanaan dan Keuangan",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Password#2027!",
    peran: ["BINCANG", "Tim Perencanaan", "Super Admin"],
    status: "Online",
    terakhirLogin: "Hari ini, 09:30 WIB",
  },
  {
    id: "USR-01",
    nip: "197103141998031001",
    nama: "Dr. Ivan Yustiavandana, S.H., LL.M.",
    jabatan: "Kepala PPATK",
    unitKerja: "SETIA - Sekretariat Utama (Eselon I)",
    password: "PpatkPusat#2027",
    peran: ["Approver Eselon I"],
    status: "Online",
    terakhirLogin: "Hari ini, 08:45 WIB",
  },
  {
    id: "USR-02",
    nip: "197508211999031002",
    nama: "Ir. Alberd Teddy Benhard Sianipar, S.I.K., M.H.",
    jabatan: "Sekretaris Utama",
    unitKerja: "SETIA - Sekretariat Utama (Eselon I)",
    password: "Sestama#Aksi27",
    peran: ["Approver Eselon I"],
    status: "Online",
    terakhirLogin: "Hari ini, 09:15 WIB",
  },
  {
    id: "USR-03",
    nip: "197508211999031003",
    nama: "Danang Tri Hartono, S.H., M.H.",
    jabatan: "Deputi Bidang Strategi dan Kerja Sama",
    unitKerja: "TEGAS - Deputi Bidang Strategi dan Kerja Sama (Eselon I)",
    password: "Tegas#Aksi2027",
    peran: ["Approver Eselon I", "BINCANG"],
    status: "Offline",
    terakhirLogin: "Kemarin, 16:40 WIB",
  },
  {
    id: "USR-04",
    nip: "198602231993031001",
    nama: "Akhyar Effendi, S.E., M.M.",
    jabatan: "Kepala Pusat Pendidikan dan Pelatihan APU PPT",
    unitKerja: "PATIH - Pusat Pendidikan dan Pelatihan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme",
    password: "Patih#2027Diklat",
    peran: ["Approver Eselon II"],
    status: "Online",
    terakhirLogin: "Hari ini, 08:20 WIB",
  },
  {
    id: "USR-05",
    nip: "197604121999031001",
    nama: "Dr. Fithriadi Muslim, S.H., M.H.",
    jabatan: "Direktur Hukum dan Regulasi",
    unitKerja: "KREASI - Direktorat Hukum dan Regulasi",
    password: "Kreasi#Regulasi27",
    peran: ["Approver Eselon II"],
    status: "Online",
    terakhirLogin: "Hari ini, 09:10 WIB",
  },
  {
    id: "USR-06",
    nip: "197802102002121001",
    nama: "Indra Laksmana, Ak., M.M.",
    jabatan: "Inspektur PPATK",
    unitKerja: "PEKA - Inspektorat",
    password: "Peka#Audit2027",
    peran: ["PEKA"],
    status: "Online",
    terakhirLogin: "Hari ini, 08:50 WIB",
  },
  {
    id: "USR-07",
    nip: "198205122006041003",
    nama: "Budi Santoso, S.Sos., M.Ak.",
    jabatan: "Penyusun Rencana Kerja & Anggaran Satker Pusdiklat",
    unitKerja: "PATIH - Pusat Pendidikan dan Pelatihan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme",
    password: "Budi#Operator27",
    peran: ["Operator Eselon II"],
    status: "Online",
    terakhirLogin: "Hari ini, 09:40 WIB",
  },
  {
    id: "USR-08",
    nip: "198904102012121002",
    nama: "Ahmad Fauzi, S.E.",
    jabatan: "Pengadministrasi Anggaran dan Perencanaan",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Fauzi#Bincang27",
    peran: ["Tim Penganggaran", "Tim Perencanaan"],
    status: "Offline",
    terakhirLogin: "Kemarin, 17:10 WIB",
  },
  {
    id: "USR-09",
    nip: "198809152010122002",
    nama: "Sari Wulandari, S.E.",
    jabatan: "Bendahara Pengeluaran Pusdiklat",
    unitKerja: "PATIH - Pusat Pendidikan dan Pelatihan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme",
    password: "Sari#Bendahara27",
    peran: ["Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "2 hari lalu",
  },
  {
    id: "USR-10",
    nip: "199201102018011001",
    nama: "Adira",
    email: "adira@ppatk.go.id",
    jabatan: "Analis Perencanaan Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Operator Eselon I", "Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-11",
    nip: "199302152019011002",
    nama: "Reza",
    email: "reza@ppatk.go.id",
    jabatan: "Analis Perencanaan Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Operator Eselon I", "Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-12",
    nip: "199403202020011003",
    nama: "Ricky",
    email: "ricky@ppatk.go.id",
    jabatan: "Analis Perencanaan Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Operator Eselon I", "Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-13",
    nip: "199504252021011004",
    nama: "Yusron",
    email: "yusron@ppatk.go.id",
    jabatan: "Analis Perencanaan Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Operator Eselon I", "Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-14",
    nip: "198705102012012001",
    nama: "Nurul",
    email: "nurul@ppatk.go.id",
    jabatan: "Koordinator Perencanaan & Evaluasi",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Approver Eselon I", "Approver Eselon II", "Tim Perencanaan", "Tim Penganggaran", "BINCANG", "PEKA"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-15",
    nip: "198806152013011002",
    nama: "Haidar",
    email: "haidar@ppatk.go.id",
    jabatan: "Koordinator Penganggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Approver Eselon I", "Approver Eselon II", "Tim Perencanaan", "Tim Penganggaran", "BINCANG", "PEKA"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-16",
    nip: "198907202014012003",
    nama: "Eka",
    email: "eka@ppatk.go.id",
    jabatan: "Koordinator Penelaahan Kinerja",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Approver Eselon I", "Approver Eselon II", "Tim Perencanaan", "Tim Penganggaran", "BINCANG", "PEKA"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-17",
    nip: "199008252015011004",
    nama: "Khoirul",
    email: "khoirul@ppatk.go.id",
    jabatan: "Auditor & Evaluator Kinerja",
    unitKerja: "PEKA - Inspektorat",
    password: "Bincang01",
    peran: ["Approver Eselon I", "Approver Eselon II", "Tim Perencanaan", "Tim Penganggaran", "BINCANG", "PEKA"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-18",
    nip: "199605122022012005",
    nama: "Akhrinda",
    email: "akhrinda@ppatk.go.id",
    jabatan: "Analis Perencanaan Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Operator Eselon I", "Operator Eselon II"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
  {
    id: "USR-19",
    nip: "199109182016012006",
    nama: "Fadya",
    email: "fadya@ppatk.go.id",
    jabatan: "Koordinator Perencanaan & Anggaran",
    unitKerja: "BINCANG - Biro Perencanaan dan Keuangan",
    password: "Bincang01",
    peran: ["Approver Eselon I", "Approver Eselon II", "Tim Perencanaan", "Tim Penganggaran", "BINCANG", "PEKA"],
    status: "Offline",
    terakhirLogin: "Belum pernah",
  },
];

// Master Awal Notifikasi Sistem
export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: "NOTIF-01",
    judul: "Batas Waktu Penyusunan Renja Eselon II",
    pesan: "Seluruh Unit Kerja Eselon II diharapkan menyelesaikan pengisian rancangan Renja Eselon II TA 2027 sebelum 25 November 2026.",
    kategori: "Penting",
    waktu: "10 menit yang lalu",
    targetPeran: "Semua",
  },
  {
    id: "NOTIF-02",
    judul: "Validasi Standar Biaya Masukan (SBM) PMK 39/2024",
    pesan: "Penyusunan RAB Rinci wajib memedomani pagu plafon akun 521211 dan 524111 sesuai PMK Standar Biaya Masukan.",
    kategori: "Info",
    waktu: "1 jam yang lalu",
    targetPeran: "Operator Eselon II",
  },
  {
    id: "NOTIF-03",
    judul: "Konsensus Penilaian Renja PATIH Selesai",
    pesan: "Tim Perencanaan, Tim Penganggaran, dan Inspektorat telah menyelesaikan reviu konsensus evaluasi Renja Pusdiklat APU PPT dengan skor 88.5 (Sangat Baik).",
    kategori: "Info",
    waktu: "3 jam yang lalu",
    targetUnit: "PATIH",
  },
  {
    id: "NOTIF-04",
    judul: "Tindak Lanjut Reviu KAK / TOR Pengadaan",
    pesan: "Catatan reviu APIP terkait HPS pengadaan perangkat IT pendukung diklat telah diunggah ke lembar telaah.",
    kategori: "Tindak Lanjut",
    waktu: "Kemarin, 14:20 WIB",
    targetPeran: "Approver Eselon II",
  },
];

// Helper LocalStorage untuk Users
const STORAGE_USERS_KEY = "aksi_ppatk_users_data";
const STORAGE_NOTIF_KEY = "aksi_ppatk_notifications_data";

export function getStoredUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Gagal membaca data pengguna dari localStorage:", e);
  }
  return INITIAL_USERS;
}

export function saveStoredUsers(users: UserAccount[]): void {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    window.dispatchEvent(new Event("aksi_users_updated"));
  } catch (e) {
    console.error("Gagal menyimpan data pengguna ke localStorage:", e);
  }
}

// Helper LocalStorage untuk Notifications
export function getStoredNotifications(): SystemNotification[] {
  try {
    const raw = localStorage.getItem(STORAGE_NOTIF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Gagal membaca data notifikasi dari localStorage:", e);
  }
  return INITIAL_NOTIFICATIONS;
}

export function saveStoredNotifications(notifs: SystemNotification[]): void {
  try {
    localStorage.setItem(STORAGE_NOTIF_KEY, JSON.stringify(notifs));
    window.dispatchEvent(new Event("aksi_notifications_updated"));
  } catch (e) {
    console.error("Gagal menyimpan data notifikasi ke localStorage:", e);
  }
}

/**
 * Helper untuk mendapatkan Nomenklatur Unit Kerja resmi dari sesi login pengguna
 * Sesuai data pada submenu Unit Kerja PPATK dan Hak Akses & Peran Pengguna
 */
export function getActiveUserUnitKerja(): string {
  try {
    const role = localStorage.getItem("renja_e2_user_role") || "Operator";
    if (role === "Super Admin") {
      return "PUSAT PELAPORAN DAN ANALISIS TRANSAKSI KEUANGAN";
    }

    // 1. Prioritas Utama: Baca dari sesi pengguna login (aksi_auth_user)
    const authStr = localStorage.getItem("aksi_auth_user");
    let targetUserUnit = "";
    let targetUserNip = "";

    if (authStr) {
      const authUser = JSON.parse(authStr);
      targetUserNip = authUser.nip || "";
      targetUserUnit = authUser.unitKerja || "";
    }

    // Periksa apakah ada pembaruan unit kerja pada master data pengguna terkini (getStoredUsers)
    if (targetUserNip) {
      const allUsers = getStoredUsers();
      const matched = allUsers.find((u) => u.nip === targetUserNip);
      if (matched && matched.unitKerja) {
        targetUserUnit = matched.unitKerja;
      }
    }

    if (targetUserUnit) {
      // Bersihkan prefix kode (misal "BINCANG - Biro Perencanaan dan Keuangan" -> "Biro Perencanaan dan Keuangan")
      let cleanName = targetUserUnit;
      if (cleanName.includes(" - ")) {
        cleanName = cleanName.split(" - ").slice(1).join(" - ").trim();
      }
      // Hapus suffix tanda kurung seperti "(Eselon I)"
      cleanName = cleanName.replace(/\s*\(Eselon\s+[I|V|X]+\)/gi, "").trim();

      // Cocokkan dengan data resmi submenu Unit Kerja PPATK
      const foundInOfficial = DAFTAR_UNIT_KERJA_PPATK.find(
        (u) =>
          u.nama.toLowerCase() === cleanName.toLowerCase() ||
          u.labelLengkap.toLowerCase().includes(cleanName.toLowerCase()) ||
          cleanName.toLowerCase().includes(u.nama.toLowerCase())
      );

      if (foundInOfficial) {
        return foundInOfficial.nama;
      }
      return cleanName;
    }

    // 2. Fallback jika belum login: baca dari histori aktif
    const rabSaved = localStorage.getItem("rab_active_histori");
    if (rabSaved) {
      const p = JSON.parse(rabSaved);
      if (p.kdsatker) return p.kdsatker;
    }

    const kakSaved = localStorage.getItem("kak_active_histori");
    if (kakSaved) {
      const p = JSON.parse(kakSaved);
      if (p.kdsatker) return p.kdsatker;
    }

    const renjaSaved = localStorage.getItem("renja_e2_active_histori");
    if (renjaSaved) {
      const p = JSON.parse(renjaSaved);
      if (p.unit_kerja) return p.unit_kerja;
    }
  } catch (e) {
    console.error("Gagal mendapatkan unit kerja pengguna:", e);
  }

  return "Biro Perencanaan dan Keuangan";
}

// ═══════════════════════════════════════════════════════════════════════════
// INTEGRASI API POSTGRESQL (/users)
// ═══════════════════════════════════════════════════════════════════════════
const API_BASE_URL =
  (import.meta as any).env?.VITE_API_URL ||
  (typeof window !== "undefined" ? `http://${window.location.hostname}:3001` : "http://localhost:3001");

export async function fetchUsersFromApi(): Promise<UserAccount[] | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/users`);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data)) {
      saveStoredUsers(data);
      return data;
    }
    return null;
  } catch {
    return null;
  }
}

export async function syncUsersToApi(localUsers: UserAccount[]): Promise<UserAccount[] | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/users/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ users: localUsers }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data)) {
      saveStoredUsers(data);
      return data;
    }
    return null;
  } catch {
    return null;
  }
}

export async function createUserInApi(user: Omit<UserAccount, "id" | "status" | "terakhirLogin">): Promise<UserAccount | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function updateUserInApi(dbId: number, data: Partial<UserAccount>): Promise<UserAccount | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/users/${dbId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function deleteUserInApi(dbId: number): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/users/${dbId}`, {
      method: "DELETE",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function getOrCreateDeviceId(): string {
  try {
    let deviceId = localStorage.getItem("aksi_device_id");
    if (!deviceId) {
      deviceId = `dev-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
      localStorage.setItem("aksi_device_id", deviceId);
    }
    return deviceId;
  } catch {
    return `dev-${Date.now().toString(36)}`;
  }
}

export async function loginWithApi(identifier: string, password: string): Promise<{ user?: UserAccount & { activeDeviceCount?: number }; error?: string }> {
  try {
    const deviceId = getOrCreateDeviceId();
    const res = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password, deviceId }),
    });
    if (res.ok) {
      const user = await res.json();
      return { user };
    }
    if (res.status === 401) {
      const err = await res.json().catch(() => ({}));
      return { error: err.message || "NIP atau Password salah." };
    }
    return {};
  } catch {
    return {};
  }
}
