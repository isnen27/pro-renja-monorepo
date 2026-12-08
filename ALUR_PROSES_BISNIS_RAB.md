# Alur Proses Bisnis — Rencana Anggaran Biaya (RAB) (AKSI PPATK)

Dokumentasi ini menjelaskan alur proses bisnis, hak akses peran (*role*), flowchart, serta keterkaitan antar submenu pada modul **Rencana Anggaran Biaya (RAB)** di dalam cluster **Penganggaran & Biaya** Aplikasi AKSI PPATK.

---

## 1. Ringkasan Submenu dalam Modul RAB
1. **Pilih Histori RAB (`PilihHistoriRabPage`)**: Memilih atau membuat histori tahapan RAB (`D00`, `D01`, `E00`, `B00` DIPA Awal, `A01` Usulan Revisi DIPA, `C01` Usulan Revisi POK).
2. **Isian RAB (`IsianRabPage`)**: Lembar kerja kertas kerja RAB berjenjang (Program → Kegiatan → KRO → RO → Komponen → Subkomponen → Akun 6-digit BAS → Detail Belanja) terintegrasi dengan standar biaya SBM/SBK.
3. **Rencana Penarikan Dana / RPD (`RpdPage`)**: Pengisian distribusi penarikan kas bulanan (Januari–Desember) Halaman III DIPA berdasarkan pagu Isian RAB.
4. **Monitoring Submit & Approve RAB (`MonitoringSubmitApproveRabPage`)**: Pemantauan pengajuan, verifikasi pejabat, unggah TTE, dan status persetujuan RAB.
5. **Evaluasi RAB (`EvaluasiRabPage`)**: Penilaian kelayakan rincian biaya & kepatuhan SBM/SBK pada 4 dimensi & 12 sub-dimensi.
6. **Monitoring Penilaian RAB (`MonitoringPenilaianRabPage`)**: Kompilasi nilai konsensus 3 tim penilai dan matriks sub-dimensi RAB.
7. **Forum Penelaahan (`ForumPenelaahanPage`)**: Forum interaksi penelaahan antara Unit Kerja, Tim Perencanaan, Tim Penganggaran (`BINCANG`), dan Inspektorat (`PEKA`) dengan fitur Sanding Data & Catatan Penelaahan.
8. **Revisi Anggaran (`RevisiAnggaranPage`)** & **Matriks Usulan Revisi (`MatriksUsulanRevisiPage`)**: Penyusunan usulan pergeseran/revisi anggaran (Semula–Menjadi) beserta matriks persetujuannya.
9. **Automatic Adjustment (`AutomaticAdjustmentPage`)**: Pengelolaan kebijakan blokir anggaran (`@`/`*`) dan penyesuaian pagu otomatis/manual.
10. **Monitoring Blokir (`MonitoringBlokirPage`)**: Pemantauan pagu efektif tersedia dan rincian pos anggaran yang diblokir per unit kerja.
11. **Monitoring RPD (`MonitoringRpdPage`)**: Pemantauan realisasi target penarikan kas bulanan & triwulanan seluruh unit kerja.

---

## 2. Flowchart Proses Bisnis RAB

```mermaid
flowchart TD
    A["1. Pilih Histori RAB (D00/B00/A01/C01)"] --> B["2. Isian Kertas Kerja RAB (Akun BAS & SBM)"]
    B --> C["3. Pengisian RPD 12 Bulan"]
    C --> D["4. Submit & Approve RAB"]
    D --> E["5. Evaluasi & Monitoring Penilaian RAB"]
    E --> F["6. Forum Penelaahan (Sanding Data & Catatan)"]
    F --> G{"7. Kebijakan Lanjutan"}
    G -- "Revisi DIPA/POK" --> H["Revisi Anggaran & Matriks Usulan"]
    G -- "Efisiensi / Blokir" --> I["Automatic Adjustment & Monitoring Blokir"]
    C --> J["Monitoring RPD"]
```

---

## 3. Matriks Hak Akses & Proses Bisnis per Role

| Role | Hak Akses & Kewenangan pada Modul RAB |
| :--- | :--- |
| **Operator Eselon I / II** | Mengelola histori, mengisi **Isian RAB**, **RPD**, **Revisi Anggaran**, serta mengakses **Monitoring Submit & Approve RAB** khusus unit kerjanya. |
| **Approver Eselon I / II** | Menyetujui/mengembalikan pengajuan RAB, RPD, dan Revisi Anggaran pada unit kerjanya, serta mengunggah TTE. |
| **Tim Perencanaan / Tim Penganggaran** | Melakukan penilaian pada **Evaluasi RAB** serta memberikan catatan di **Forum Penelaahan**. |
| **BINCANG** | Akses penuh lintas seluruh unit kerja untuk **Monitoring Submit & Approve**, **Evaluasi**, **Forum Penelaahan**, **Automatic Adjustment**, **Monitoring Blokir**, dan **Monitoring RPD**. |
| **PEKA** | Melakukan reviu pengawasan (APIP) pada **Evaluasi RAB**, **Forum Penelaahan**, dan memantau seluruh unit kerja. |
| **Super Admin** | Akses penuh seluruh modul RAB, termasuk pengendalian blokir (`@`/`*`) dan persetujuan akhir. |

---

## 4. Keterkaitan Antar Submenu & Antar Cluster

- **Dalam Modul RAB**:
  - `Isian RAB` menjadi sumber data utama bagi `RPD`, `Evaluasi RAB`, `Forum Penelaahan`, `Revisi Anggaran`, `Automatic Adjustment`, dan `Monitoring Blokir`.
  - Tanda blokir (`*`) yang ditetapkan di `Automatic Adjustment` otomatis tersinkronisasi ke `Isian RAB` dan `Monitoring Blokir`.
- **Antar Cluster Menu**:
  - **Cluster Referensi**: `Isian RAB` menarik kode akun dari **Bagan Akun Standar (BAS)**, tarif dari **Standar Biaya Masukan (SBM)** & **SBK**, kode wilayah dari **Lokasi**, serta struktur program dari **Referensi Informasi Kinerja**.
  - **Cluster Beranda**: Total pagu dari `Isian RAB` dan distribusi `RPD` otomatis tampil pada **Dashboard Eksekutif**.

---

## 5. Detail Tombol, Ikon, Fungsi & Hak Akses per Submenu

Berikut adalah daftar tombol dan fitur interaktif pada setiap submenu **RAB** beserta ikon Lucide yang digunakan dan kaitannya dengan masing-masing *role*:

### 5.1 Pilih Histori RAB (`/rab/pilih-histori`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🔒 Layar Terkunci + `Lanjut ke Isian RAB` | `Lock`, `ArrowRight` | Menginformasikan pembatasan akses dan mengarahkan langsung ke `/rab/isian`. | `Operator Eselon II`, `Approver Eselon II` |
| 🏢 Dropdown `Pilih Unit Kerja / Satuan Kerja` & `Terapkan Histori RAB` | `Building2`, `ChevronDown`, `Search`, `Check` | Memilih satker/unit kerja dan mengaktifkan `rab_active_histori`. | **Hanya `BINCANG` & `Super Admin`** |
| ➡️ `Isian RAB` | `ArrowRight` | Pintasan menuju `/rab/isian`. | `BINCANG`, `Super Admin` |

### 5.2 Isian RAB (`/rab/isian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🏢 `Lihat Identitas Kinerja KAK` / `Sembunyikan Identitas Kinerja` | `Building2`, `ChevronDown` | Membuka/menutup panel identitas Program, Kegiatan, KRO, RO unit kerja. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| Rekam Hierarki (`1. Isian KRO` s.d. `7. Header 2`, `+ Rekam Detail Belanja`) | `Plus` | Membuka dialog rekam/edit KRO, RO, Komponen, Sub Komponen, Akun BAS, Header 1/2, dan Detail Belanja. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| ❓ `Input dengan Panduan` | `HelpCircle` | Membuka wizard input 7 jenis belanja sesuai SBM (`001 Gaji` khusus `BINCANG`/`PATIH`; `002 Operasional` khusus `BIRU`/`PATIH`/`BINCANG`). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 📤 `3. Upload File Excel` → `Download Template Excel` / `Impor ke Kertas Kerja` | `FileUp`, `UploadCloud`, `Download`, `CheckCircle2` | Mengunduh template dan mengimpor rincian belanja `.xls`/`.xlsx` ke kertas kerja. | **Hanya `BINCANG` & `Super Admin`** (terkunci `Lock` bagi role lain) |
| Toolbar Kertas Kerja: 🔍 Search, 🧮 Kalkulator, 🔽 Tayangan, ☑️ Checklist Massal (`O, S, U, K, D`), ✏️ Edit, 📋 Copy, 📋 Paste, 🗑️ Hapus, 🖨️ Print, 💾 Save, 🔄 Reset | `Search`, `Calculator`, `ListFilter`, `CheckSquare`, `Edit3`, `Copy`, `ClipboardPaste`, `Trash2`, `Printer`, `Save`, `RefreshCw`, `X` | Mengelola, menyalin, memvalidasi floor realisasi/duplikasi, mencetak, dan menyimpan kertas kerja RAB. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |

### 5.3 Rencana Penarikan Dana — RPD (`/rab/rpd`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🔍 Pencarian & Dropdown Hierarki (`Semua Hierarki` s.d. `Detail Belanja`) | `Search` | Memfilter baris kertas kerja RPD. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| Checkbox Bulan (Jan–Des) & Input Nominal | — | Mendistribusikan pagu ke 12 bulan secara merata atau manual (cascading ke baris turunan). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 💾 `Simpan RPD` | `Save` / `CheckCircle2` | Menormalisasi distribusi 12 bulan agar sama dengan total pagu, rollup bottom-up, dan simpan. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |

### 5.4 Evaluasi RAB (`/rab/evaluasi`) & Monitoring Penilaian RAB (`/rab/monitoring-penilaian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ◧ `Lihat Dokumen Sumber` / ⚙️ `Setup Local AI` / 🤖 `Analisis AI Agent Lokal` / 💾 `Simpan Evaluasi` | `PanelLeftOpen`, `Settings2`, `Bot` / `RefreshCw`, `Save` | Meninjau kertas kerja RAB, menjalankan evaluasi AI/manual 4 dimensi & 12 sub-dimensi, dan menyimpan skor. | `BINCANG`, `PEKA`, `Super Admin` |
| 👁️ `Buka Lembar Kerja Skoring` | `Eye` | Pintasan dari Monitoring Penilaian ke `/rab/evaluasi`. | Semua role pengakses halaman (target menu khusus `BINCANG`, `PEKA`, `Super Admin`) |
| Tab `Matriks Komparasi 12 Sub-Dimensi` & 📊 `Grafik Hasil Penilaian` | `BarChart3` | Melihat perbandingan skor 3 tim penilai dan grafik peringkat 16 unit (`Operator`/`Approver` terkunci ke unitnya sendiri). | Matriks & 16 unit: **Hanya `BINCANG`, `PEKA`, `Super Admin`** |

### 5.5 Monitoring Submit & Approve RAB (`/rab/monitoring`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Filter `Semua`, `Approved`, `Pending` + Search | `Search` | Memfilter daftar pengajuan RAB. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 👁️ `Detail` | `Eye` | Navigasi ke `/rab/isian`. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| `Setujui RAB` / `Batal Approve` | — | Menyetujui atau membatalkan persetujuan pengajuan RAB. | **Hanya `BINCANG`, `PEKA`, `Super Admin`** |

### 5.6 Forum Penelaahan (`/rab/forum-penelaahan`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🖨️ `Cetak Forum` | `Printer` | Membuka modal draft cetak berita acara & risalah diskusi. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| 📄 `Dokumen (n)` / 🔀 `Sanding Data` / 📝 `Catatan Penelaahan` | `FileText`, `GitCompare`, `FileCheck2` | Membuka panel daftar dokumen lampiran, komparasi histori sebelumnya vs aktif, dan form catatan resmi penelaahan. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| ↩️ `Reply` & Editor Diskusi (`Lampirkan Dokumen`, `Kirim Pesan`) | `CornerDownRight`, `Paperclip`, `Send` | Membalas komentar, melampirkan berkas, dan mengirim pesan ke thread forum. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| 👤 `Tambah User` | `UserPlus` | Menambah peserta ke sidebar Peserta Penelaahan. | **Hanya `BINCANG` & `Super Admin`** |
| 🔒 `Tutup Forum` (`Ya, Tutup Forum & Selesaikan Tahap 3`) | `Lock` / `CheckCheck` | Menutup forum dan menandai Tahap 3 Penelaahan selesai pada monitoring revisi. | **Hanya `BINCANG` & `Super Admin`** |

### 5.7 Revisi Anggaran (`/rab/revisi`) & Laporan RAB (`Matriks Usulan Revisi`, `Monitoring Blokir`, `Monitoring RPD`)
| Submenu | Tombol / Fitur & Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| **Revisi Anggaran** (`/rab/revisi`) | 📊 `Ekspor Excel (.xlsx)` (`FileSpreadsheet`), 💾 `Simpan Matriks` (`Save`), Tab `Revisi DIPA` / `Revisi POK` (`Check`, `Lock`), `Hapus Semua` (`X`), RichTextEditor + `Lampirkan Dokumen` | Menyusun usulan revisi DIPA/POK (otomatis terkunci sesuai kode histori), memilih kewenangan revisi, mengisi tujuan/alasan, dan ekspor Excel. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| **Automatic Adjustment** (`/rab/automatic-adjustment`) | ☑️ Kartu Blokir / Penyesuaian Pagu (`CheckSquare`/`Square`), 💾 `Simpan Kertas Kerja Blokir` (`Save`), `%` / 🎚️ Mode Massal/Manual (`Percent`, `Sliders`), ✅ `OK - Terapkan Penyesuaian Akun` (`Check`) | Mengelola tanda blokir (`@`/`*`) dan penyesuaian pagu otomatis/manual yang tersinkron ke Isian RAB. | **Hanya `BINCANG` & `Super Admin`** (role lain melihat layar `Lock` + `Kembali ke Isian RAB` `ArrowRight`) |
| **Matriks Usulan Revisi** (`/rab/matriks-usulan-revisi`) | 🖨️ `Cetak Matriks` (`Printer`), Filter Tanggal (`Calendar`), Search (`Search`) | Memfilter daftar berkas revisi dan mencetak Matriks Usulan Revisi (Semula–Menjadi). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| **Monitoring Blokir** (`/rab/monitoring-blokir`) | 🎚️ `Kelola Automatic Adjustment` (`SlidersHorizontal`), 📊 `Kertas Kerja Isian RAB` (`FileSpreadsheet`), Filter `Unit Kerja` (`Filter`) | Memantau pagu efektif dan pos blokir (`Kelola Automatic Adjustment` & filter unit khusus `BINCANG`, `PEKA`, `Super Admin`). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| **Monitoring RPD** (`/rab/monitoring-rpd`) | 🏢 Dropdown `Pilih Unit Kerja` (`Building2`), ⬇️ `Ekspor RPD Excel` (`Download`) | Memantau konsolidasi RPD 12 bulan (`Pilih Unit Kerja` khusus `BINCANG`, `PEKA`, `Super Admin`) dan ekspor ke `.xlsx`. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
