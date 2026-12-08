# Alur Proses Bisnis — Kerangka Acuan Kerja (KAK / TOR) (AKSI PPATK)

Dokumentasi ini menjelaskan alur proses bisnis, hak akses peran (*role*), flowchart, serta keterkaitan antar submenu pada modul **Kerangka Acuan Kerja (KAK / TOR)** di dalam cluster **Penganggaran & Biaya** Aplikasi AKSI PPATK.

---

## 1. Ringkasan Submenu dalam Modul KAK / TOR
1. **Pilih Histori KAK (`PilihHistoriKakPage`)**: Memilih/membuat histori KAK sesuai unit kerja dan tahapan anggaran (`D00`, `D01`, `E00`, `B00`, `A01`, `C01`).
2. **Isian KAK/TOR (`IsianKakPage`)**: Menyusun dokumen TOR utama (Dasar Hukum, Gambaran Umum, Penerima Manfaat, Strategi Pencapaian Keluaran, Kurun Waktu, dan Perkiraan Biaya).
3. **Isian KAK/TOR Pengadaan (`IsianKakPengadaanPage`)**: Mengelola paket pengadaan Barang, Jasa Konsultansi, dan Konsinyering beserta HPS/RUP dan rincian komponen KAK.
4. **Monitoring Submit & Approve KAK (`MonitoringSubmitApproveKakPage`)**: Memantau status pengajuan, persetujuan pejabat unit kerja, pencetakan, dan unggah TTE.
5. **Evaluasi KAK / TOR (`EvaluasiKakPage`)**: Penilaian kelayakan substansi TOR terhadap target Renja pada 4 dimensi & 12 sub-dimensi.
6. **Monitoring Penilaian KAK / TOR (`MonitoringPenilaianKakPage`)**: Kompilasi skor gabungan evaluator (Tim Perencanaan, Tim Penganggaran, Inspektorat), matriks sub-dimensi, dan grafik peringkat.

---

## 2. Flowchart Proses Bisnis KAK / TOR

```mermaid
flowchart TD
    A["1. Pilih Histori KAK/TOR"] --> B["2. Isi KAK/TOR Utama & KAK Pengadaan (HPS/RUP)"]
    B --> C["3. Submit ke Approver Unit Kerja"]
    C --> D{"4. Persetujuan Approver"}
    D -- "Revisi" --> B
    D -- "Setuju & TTE" --> E["5. Evaluasi KAK/TOR (4 Dimensi)"]
    E --> F["6. Monitoring Penilaian & Konsensus TOR"]
    F --> G["7. Integrasi ke Isian RAB & Forum Penelaahan"]
```

---

## 3. Matriks Hak Akses & Proses Bisnis per Role

| Role | Hak Akses & Kewenangan pada Modul KAK / TOR |
| :--- | :--- |
| **Operator Eselon I / II** | Mengelola histori, mengisi **Isian KAK/TOR** dan **Isian KAK/TOR Pengadaan** khusus unit kerjanya, serta melakukan *Submit*. |
| **Approver Eselon I / II** | Menelaah, menyetujui/mengembalikan KAK/TOR pada unit kerjanya, dan mengunggah TTE. |
| **Tim Perencanaan / Tim Penganggaran** | Menilai keselarasan TOR dengan Renja & SBK pada **Evaluasi KAK/TOR**. |
| **BINCANG / PEKA / Super Admin** | Akses penuh lintas unit kerja untuk monitoring submit/approve, evaluasi, dan reviu **Monitoring Penilaian KAK/TOR**. |

---

## 4. Keterkaitan Antar Submenu & Antar Cluster

- **Dalam Modul KAK / TOR**:
  - `Pilih Histori KAK` menentukan unit kerja dan kode histori aktif bagi `Isian KAK/TOR`, `Isian KAK/TOR Pengadaan`, dan `Monitoring Submit & Approve`.
  - Penilaian pada `Evaluasi KAK/TOR` otomatis terkompilasi pada `Monitoring Penilaian KAK/TOR`.
- **Antar Cluster Menu**:
  - **Renja Eselon II**: KAK/TOR menjabarkan secara teknis Rincian Output (RO) yang telah ditetapkan pada **Isian Bab III Renja Eselon II**.
  - **Referensi**: Struktur Program, Kegiatan, KRO, dan RO ditarik dari **Referensi Informasi Kinerja**.
  - **RAB**: Total biaya dan spesifikasi paket pengadaan pada KAK/TOR menjadi dasar penyusunan rincian akun belanja pada **Isian RAB** dan bahan telaah pada **Forum Penelaahan**.

---

## 5. Detail Tombol, Ikon, Fungsi & Hak Akses per Submenu

Berikut adalah daftar tombol dan fitur interaktif pada setiap submenu **KAK / TOR** beserta ikon Lucide yang digunakan dan kaitannya dengan masing-masing *role*:

### 5.1 Pilih Histori KAK (`/kak/pilih-histori`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🏢 `Buka Pilih Histori Renja Eselon II` / 🔄 `Cek Ulang Status Histori` | `Building2`, `ArrowRight`, `RefreshCw` | Muncul jika histori Renja Eselon II belum aktif; mengarahkan ke `/eselon2/pilih-histori` atau mengecek ulang status. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 📋 `Salin Data KAK` → `Proses Salin` | `Copy`, `Loader2` | Membuka modal untuk menyalin data KAK antar unit/histori. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🏢 Dropdown `Pilih Unit Kerja / Satuan Kerja` | `Building2`, `ChevronDown`, `Search`, `Check` | Memilih unit kerja Eselon II dari 16 satker. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| Select `Pilih Status Histori` & `Pilih Versi Kodifikasi / Nomor Revisi` | — | Memilih tahap (`DIPA Awal`, `Usulan Revisi DIPA`, `Usulan Revisi Satker (POK)`) dan kode revisi (`B00`, `A01`, `C01`, dll.). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ✅ `Terapkan Histori` | `CheckCircle2` | Mengaktifkan `kak_active_histori` di `localStorage`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➡️ `Buka Isian KAK` / `Monitoring KAK` | `ArrowRight` | Pintasan menuju `/kak/isian` atau `/kak/monitoring`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 5.2 Isian KAK/TOR (`/kak/isian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ✨ `Sinkronkan Informasi Kinerja` | `Sparkles` | Menarik ulang header, komponen, jadwal, dan pejabat dari master Informasi Kinerja. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🖨️ `Cetak Draft KAK` | `Printer` | Mencetak draft KAK via `window.print()`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `Tambah Peraturan` / 🗑️ Hapus Peraturan | `Plus`, `Trash2` | Menambah (maks 5) atau menghapus baris dasar hukum pada Bagian A.1. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `Tambah Komponen` / 🗑️ Hapus Komponen | `Plus`, `Trash2` | Menambah komponen pada Bagian C (jika melebihi kuota Informasi Kinerja, wajib mengisi modal alasan + `Tambahkan Komponen` `Check`). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Bagian 1` / `A` / `B` / `C` / `D` / `E` & `Simpan Seluruh KAK` | `Save` | Menyimpan masing-masing bagian atau seluruh dokumen KAK ke `localStorage`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| `Lanjut ke KAK Pengadaan →` | — | Navigasi langsung ke `/kak/pengadaan`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 5.3 Isian KAK/TOR Pengadaan (`/kak/pengadaan`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 📊 `Tab Monitoring Item Terinput` / ✏️ `Form Input KAK Pengadaan` | `BarChart3`, `Edit` | Beralih antara tabel daftar paket pengadaan dan form input/edit. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `+ Tambah Paket Baru` / 🗑️ `Hapus Seluruh Item` | `Plus`, `Trash2` | Membuat paket pengadaan baru atau menghapus seluruh item terinput. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| Card & Filter `Pengadaan Barang`, `Pengadaan Jasa`, `Konsinyering` | `Package`, `Wrench`, `Users2`, `ListFilter` | Memfilter tabel monitoring atau memilih template formulir HPS + KAK (Barang, Jasa, Konsinyering). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| Aksi Baris: 🖨️ Cetak, ✏️ Edit, 📋 Duplikasi, 🗑️ Hapus | `Printer`, `Edit`, `Copy`, `Trash2` | Mencetak dokumen KAK & HPS paket, mengedit, menggandakan sebagai item baru, atau menghapus paket. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Perubahan Item` / `Simpan Sebagai Item Baru` | `Save` | Menyimpan paket pengadaan beserta kalkulasi HPS (DPP, PPN, pembulatan, terbilang). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 5.4 Monitoring Submit & Approve KAK (`/kak/monitoring`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Filter `Seluruh Data`, `Data Belum Disetujui`, `Data Sudah Disetujui` + Search | `Search` | Memfilter daftar pengajuan KAK berdasarkan status, tahapan, atau kata kunci. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 🖨️ `Cetak` & 📊 `Cetak Matriks` | `Printer`, `Table` | Mencetak dokumen KAK atau pratinjau Matriks Usulan Revisi (Semula–Menjadi). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 📤 `Upload TTD *` / 📄 `✓ TTD Uploaded` | `Upload`, `FileCheck` | **Approver & Super Admin:** mengunggah/mengganti dokumen TTE. **Operator & BINCANG:** mengunduh PDF TTE jika sudah diunggah. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 🗑️ Hapus Data | `Trash2` | Menghapus data histori pengajuan. | `Super Admin` (semua); `Approver` & `BINCANG` (selama belum *Approved*); *Disabled* untuk `Operator` |
| 📨 `Kirim ke Approver` | `Send` | Mengirim KAK dari `Operator` ke `Approver Eselon II`. | **Hanya `Operator Eselon II`** (saat `owner === "Operator"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap Approver) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Operator` atau meneruskan ke `BINCANG` (wajib TTE sudah diunggah; otomatis sinkron ke `rab_monitoring_list`). | **Hanya `Approver Eselon II`** (saat `owner === "Approver"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap BINCANG) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Approver` atau menyetujui akhir (`Disetujui & Proses Kemenkeu`) dan sinkron ke `rab_monitoring_list`. | **Hanya `BINCANG` & `Super Admin`** (saat `owner === "BINCANG"`) |

### 5.5 Evaluasi KAK / TOR (`/kak/evaluasi`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ◧ `Lihat Dokumen Sumber` / `Sembunyikan Dokumen` | `PanelLeftOpen`, `PanelLeftClose` | Membuka/menutup panel kiri penampil dokumen KAK/TOR resmi unit kerja. | `BINCANG`, `PEKA`, `Super Admin` |
| ⚙️ `Setup Local AI` & 🤖 `Analisis AI Agent Lokal` | `Settings2`, `Bot` / `RefreshCw` | Mengonfigurasi dan menjalankan evaluasi otomatis 4 dimensi & 12 sub-dimensi beserta kutipan eviden. | `BINCANG`, `PEKA`, `Super Admin` |
| Skor `1`–`5`, `Telusuri Dokumen`, `Sorot di Dokumen` | — | Memberi skor manual dan menyorot bukti eviden pada panel dokumen. | `BINCANG`, `PEKA`, `Super Admin` |
| 💾 `Simpan Evaluasi` | `Save` | Menyimpan skor dan catatan evaluasi TOR unit terpilih. | `BINCANG`, `PEKA`, `Super Admin` |

### 5.6 Monitoring Penilaian KAK / TOR (`/kak/monitoring-penilaian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 👁️ `Buka Lembar Kerja Skoring` | `Eye` | Pintasan menuju `/kak/evaluasi`. | Semua role pengakses halaman (target menu khusus `BINCANG`, `PEKA`, `Super Admin`) |
| Tab `Matriks Komparasi 12 Sub-Dimensi` | — | Menampilkan perbandingan skor 3 tim penilai dan deteksi disparitas $\ge 2$. | **Hanya `BINCANG`, `PEKA`, `Super Admin`** |
| 📊 Tab `Grafik Hasil Penilaian Kerangka Acuan Kerja (TOR) per Unit Kerja` | `BarChart3` | Menampilkan grafik peringkat 16 unit atau breakdown per dimensi (`Operator`/`Approver` terkunci ke unitnya sendiri). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
