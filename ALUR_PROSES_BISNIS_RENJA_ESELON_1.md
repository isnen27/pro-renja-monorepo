# Alur Proses Bisnis — Renja Eselon I (AKSI PPATK)

Dokumentasi ini menjelaskan alur proses bisnis, hak akses peran (*role*), flowchart, serta keterkaitan antar submenu pada modul **Renja Eselon I** di Aplikasi AKSI PPATK sesuai implementasi kode terkini.

---

## 1. Ringkasan Submenu dalam Cluster Renja Eselon I
1. **Pilih / Inisialisasi Histori (`PilihHistoriPage`)**: Memilih atau membuat histori tahapan Renja Eselon I (`D00` Pagu Indikatif, `D01` Pagu Anggaran, `E00` Alokasi Anggaran, atau revisi `A01`/`C01`) per Unit Eselon I (`SETIA`, `TEGAS`, `PENGASUH`, `ASA`) dan Tahun Anggaran (TA) aktif.
2. **Isian Bab I — Renja Eselon I (`IsianBab1Page`)**: Menyusun narasi Gambaran Umum, Capaian Kinerja, Arah Kebijakan, Strategi, dan Target Kinerja Eselon I.
3. **Isian Bab II — Renja Eselon I (`IsianBab2Page`)**: Menyusun program kerja prioritas dan rencana aksi lintas unit Eselon II di bawah Eselon I terkait.
4. **Monitoring Submit & Approve (`MonitoringSubmitApprovePage`)**: Memantau status pengajuan, pencetakan, pengunggahan Tanda Tangan Elektronik (TTE) / dokumen bertanda tangan, serta persetujuan berjenjang.
5. **Evaluasi Renja Strategis (`EvaluasiRenjaStrategisPage`)**: Penilaian kualitas dokumen Renja Eselon I oleh evaluator pada 6 dimensi strategis beserta catatan telaah.
6. **Monitoring Penilaian Renja Eselon I (`MonitoringPenilaianRenjaPage`)**: Kompilasi nilai konsensus dari Tim Perencanaan, Tim Penganggaran, dan Inspektorat (`PEKA`), matriks perbandingan sub-dimensi, dan berita acara evaluasi.

---

## 2. Flowchart Proses Bisnis Renja Eselon I

```mermaid
flowchart TD
    A["1. Login & Pilih Role + TA Aktif"] --> B["2. Pilih / Buat Histori Renja Eselon I (D00/D01/E00)"]
    B --> C["3. Pengisian Bab I & Bab II Renja Eselon I"]
    C --> D["4. Submit ke Approver Eselon I"]
    D --> E{"5. Persetujuan Approver Eselon I"}
    E -- "Revisi" --> C
    E -- "Setuju & Upload TTE" --> F["6. Evaluasi Renja Strategis (6 Dimensi)"]
    F --> G["7. Monitoring Penilaian & Konsensus"]
    G --> H["8. Rujukan bagi Renja Eselon II (Preview Dokumen)"]
```

---

## 3. Matriks Hak Akses & Proses Bisnis per Role

| Role | Hak Akses & Kewenangan pada Renja Eselon I |
| :--- | :--- |
| **Operator Eselon I** | Membuat/memilih histori, mengisi Bab I & Bab II sesuai unit Eselon I-nya, mencetak draft, dan melakukan *Submit*. |
| **Approver Eselon I** | Melihat data unit Eselon I-nya (dan memfilter unit Eselon II di bawahnya pada Dashboard), menyetujui/mengembalikan pengajuan, serta mengunggah dokumen TTE. |
| **Operator Eselon II / Approver Eselon II** | Tidak dapat mengubah Renja Eselon I; hanya dapat membaca hasil dokumen melalui submenu **Preview Dokumen Renja Eselon I** di cluster Renja Eselon II. |
| **Tim Perencanaan** | Melakukan penilaian/evaluasi dokumen Renja Eselon I pada submenu **Evaluasi Renja Strategis**. |
| **Tim Penganggaran** | Melakukan penilaian keselarasan pagu & target pada **Evaluasi Renja Strategis**. |
| **BINCANG** | Akses penuh lintas seluruh unit Eselon I untuk memantau histori, melakukan evaluasi, dan memfinalisasi **Monitoring Penilaian**. |
| **PEKA** | Melakukan reviu pengawasan internal (APIP) pada **Evaluasi Renja Strategis** dan memantau seluruh unit pada **Monitoring Penilaian**. |
| **Super Admin** | Akses penuh seluruh fitur operasional, monitoring, dan administrasi. |

---

## 4. Keterkaitan Antar Submenu & Antar Cluster

- **Dalam Cluster Renja Eselon I**:
  - `Pilih Histori` mengunci konteks unit Eselon I, TA aktif, dan kode histori (`D00`/`D01`/`E00`) yang menjadi dasar penyimpanan `Isian Bab I`, `Isian Bab II`, serta status di `Monitoring Submit & Approve`.
  - Nilai yang diinput pada `Evaluasi Renja Strategis` otomatis teragregasi pada `Monitoring Penilaian Renja Eselon I`.
- **Antar Cluster Menu**:
  - **Cluster Referensi**: `Isian Bab I` & `Bab II` menarik data nomenklatur Program/IKSS/IKP dari **Referensi Informasi Kinerja** serta daftar penandatangan dari **Data Pejabat**.
  - **Cluster Renja Eselon II**: Dokumen Renja Eselon I yang telah disahkan menjadi acuan langsung pada submenu **Preview Dokumen Renja Eselon I** dan penentuan target kinerja pada **Isian Bab I–III Renja Eselon II**.
  - **Cluster Beranda**: Status kesiapan dan nilai konsensus Renja Eselon I tampil pada **Dashboard Eksekutif**.


---

## 5. Tabel Detail Kewenangan, Prasyarat, Input & Output per Role (Renja Eselon I)

| Role | Submenu yang Dapat Dibuka | Aktivitas yang Dapat Dilakukan | Prasyarat dari Submenu Sebelumnya | Data yang Diperlukan (Input) | Data yang Dihasilkan (Output) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Operator Eselon I** | Pilih Histori, Isian Bab I, Isian Bab II, Monitoring Submit & Approve | Membuat/memilih histori (`D00`/`D01`/`E00`), mengisi narasi & target Bab I–II, mencetak draft, dan melakukan *Submit*. | Login dengan unit Eselon I terkait; histori harus dipilih/dibuat di `Pilih Histori` sebelum mengisi Bab I–II. | Data Referensi Informasi Kinerja, Data Pejabat, narasi & target kinerja Eselon I. | Dokumen Histori Renja Eselon I, Draft Bab I & Bab II, status pengajuan *Submitted*. |
| **Approver Eselon I** | Pilih Histori, Monitoring Submit & Approve | Memeriksa pengajuan unit Eselon I-nya, menyetujui (*Approve*) atau mengembalikan (*Revisi*), dan mengunggah dokumen TTE. | Dokumen telah di-*Submit* oleh `Operator Eselon I` di `Isian Bab I/II`. | Dokumen Renja Eselon I yang berstatus *Submitted* & file TTE bertanda tangan. | Status persetujuan *Approved*, dokumen Renja Eselon I resmi ber-TTE. |
| **Operator / Approver Eselon II** | *(Tidak ada akses edit di cluster Eselon I)*; membaca via `Preview Dokumen Renja Eselon I` | Hanya membaca dokumen Renja Eselon I pengampu sebagai acuan. | Renja Eselon I telah disahkan / tersedia. | Unit kerja Eselon II pengguna & histori Eselon I pengampu. | Pemahaman sasaran strategis sebagai input penyusunan Renja Eselon II. |
| **Tim Perencanaan / Tim Penganggaran** | Evaluasi Renja Strategis, Monitoring Penilaian | Menilai 6 dimensi strategis Renja Eselon I, memberikan skor (1–5) dan catatan penelaahan. | Dokumen Renja Eselon I tersedia / telah disubmit. | Dokumen Renja Eselon I & kerangka evaluasi 6 dimensi. | Skor evaluasi per dimensi & catatan rekomendasi perbaikan. |
| **BINCANG / PEKA / Super Admin** | Seluruh Submenu Renja Eselon I | Akses penuh lintas unit Eselon I: memantau histori, mengevaluasi, mengompilasi matriks penilaian, dan menerbitkan berita acara. | Penilaian evaluator pada `Evaluasi Renja Strategis` untuk `Monitoring Penilaian`. | Data pengajuan & skor dari seluruh evaluator lintas Eselon I. | Nilai konsensus akhir, peringkat unit, dan Berita Acara Evaluasi Renja Eselon I. |

---

## 6. Detail Tombol, Ikon, Fungsi & Hak Akses per Submenu

Berikut adalah daftar tombol dan fitur interaktif pada setiap submenu **Renja Eselon I** beserta ikon Lucide yang digunakan dan kaitannya dengan masing-masing *role*:

### 6.1 Pilih Histori (`/eselon1/pilih-histori`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ☁️ `Pilih file .docx / .pdf...` (`Pilih` / `Ganti`) | `UploadCloud` | Memilih dokumen Renja (`.pdf`, `.docx`, `.doc`) untuk ekstraksi otomatis ke Bab I & Bab II. | **Hanya `Super Admin`** |
| ✨ `Jalankan Ekstraksi Dokumen` | `Sparkles` / `Loader2` | Mengirim dokumen ke endpoint ekstraksi dan membuka modal pratinjau hasil ekstraksi. | **Hanya `Super Admin`** |
| ✅ `Terapkan & Isi Otomatis Isian Bab I & Bab II` (Modal Ekstraksi) | `CheckCircle2` | Menyimpan hasil ekstraksi ke histori aktif, Bab I, Bab II, dan monitoring. | **Hanya `Super Admin`** |
| ☑️ Kartu Status (`Pagu Indikatif`, `Pagu Anggaran`, `Alokasi Anggaran`) | `Check` | Memilih tahap histori dan menghitung kode histori awal–tujuan. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| 📋 `Jalankan Migrasi Data` | `Copy` → `Check` | Menyalin data dari histori tahap sebelumnya (khusus `Pagu Anggaran` & `Alokasi Anggaran`). | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| ❌ `BATAL` | `X` | Mereset seluruh isian form histori. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| ✅ `OK, TETAPKAN HISTORI` → `Tutup` | `CheckCircle2` | Mengaktifkan histori (`renja_e1_active_histori`) dan menambahkannya ke `renja_e1_monitoring_list`. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |

### 6.2 Isian Bab I (`/eselon1/bab-1`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Tab `1. Gambaran Umum`, `2. Capaian Kinerja`, `3. Arah Kebijakan, Strategi, & Target Kinerja`, `4. Analisis Situasi` | `ClipboardList`, `TrendingUp`, `Compass`, `BarChart2` | Berpindah antar 4 sub-bab isian Bab I. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| ➕ `Tambah Baris` / 🗑️ Hapus Baris | `Plus`, `Trash2` | Menambah atau menghapus baris tabel Capaian Kinerja (Tab 2) dan Target Indikator Kinerja T+1 (Tab 3). | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` (disabled jika `isLocked`) |
| Toolbar `RichTextEditor` | `Undo`, `Redo`, `Heading1`, `Heading2`, `Bold`, `Italic`, `Underline`, `Strikethrough`, `AlignLeft`/`Center`/`Right`/`Justify`, `List`, `ListOrdered`, `Link`, `RemoveFormatting` | Formatting teks kaya (WYSIWYG) pada kolom narasi Bab I. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` (disabled jika `isLocked`) |
| 💾 `Simpan Bagian A` / `B` / `C` / `D` | `Save` / `CheckCircle2` | Menyimpan data masing-masing sub-bab ke `localStorage`. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` (disabled jika `isLocked`) |

### 6.3 Isian Bab II (`/eselon1/bab-2`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 💾 `Simpan Bagian 1` | `Save` / `CheckCircle2` | Menyimpan narasi pengantar Program Kerja (Bagian 1). | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| Radio `YA` / `TIDAK` (Program Lintas Unit) | — | Menentukan keberadaan Program Kerja Lintas Unit (memicu modal konfirmasi `TIDAK (Cache Sementara)` / `YA (Hapus Permanen)` jika diubah dari YA ke TIDAK). | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| ➖ / ➕ Tombol Jumlah Paket | `Minus`, `Plus` | Mengurangi atau menambah jumlah paket program kerja (Bagian 2 & Bagian 3). | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| ◀️ / ▶️ / ⏩ `Sebelum`, `Lanjut`, `Akhir` | `ChevronLeft`, `ChevronRight`, `ChevronsRight` | Berpindah antar halaman paket program kerja yang sudah terbuka. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |
| 💾 `Simpan dan lanjut ke Program ke-{N+1}` / `Simpan Program ke-{N}` | `Save` + `ChevronRight` / `CheckCircle2` | Menyimpan paket program kerja aktif dan membuka kunci paket berikutnya. | `Operator Eselon I`, `Approver Eselon I`, `Super Admin` |

### 6.4 Monitoring Submit & Approve (`/eselon1/monitoring`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Filter `Seluruh Data` / `Data Belum Disetujui` / `Data Sudah Disetujui` | — | Memfilter tabel histori pengajuan berdasarkan status persetujuan. | `Operator Eselon I`, `Approver Eselon I`, `BINCANG`, `Super Admin` |
| 🖨️ `Cetak` → `Cetak / Print PDF` | `Printer` | Membuka pratinjau cetak dokumen Renja Eselon I lengkap (Sampul, Bab I, Bab II, Blok TTD). | `Operator Eselon I`, `Approver Eselon I`, `BINCANG`, `Super Admin` |
| 📤 `Upload TTD *` / 📄 `✓ TTD Uploaded` | `Upload`, `FileCheck` | **Approver Eselon I & Super Admin:** mengunggah/mengganti dokumen TTE. **Operator Eselon I & BINCANG:** mengunduh dokumen TTE yang sudah diunggah. | Upload: `Approver Eselon I`, `Super Admin`; Unduh: `Operator Eselon I`, `BINCANG` |
| 🗑️ Hapus Data | `Trash2` | Menghapus data histori pengajuan. | `Super Admin` (semua); `Approver Eselon I` & `BINCANG` (selama belum *Approved*); *Disabled* untuk `Operator Eselon I` |
| 📨 `Kirim ke Approver` | `Send` | Mengirim histori dari `Operator` ke `Approver Eselon I`. | **Hanya `Operator Eselon I`** (saat `owner === "Operator"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap Approver) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Operator` atau meneruskan ke `BINCANG` (wajib TTE sudah diunggah). | **Hanya `Approver Eselon I`** (saat `owner === "Approver"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap BINCANG) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Approver` atau menyetujui akhir (`Disetujui & Proses Kemenkeu`, wajib TTE & evaluasi 15/15 lengkap). | **Hanya `BINCANG` & `Super Admin`** (saat `owner === "BINCANG"`) |

### 6.5 Evaluasi Renja Strategis (`/eselon1/evaluasi-strategis`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ◧ `Lihat Dokumen Sumber` / `Sembunyikan Dokumen` | `PanelLeftOpen`, `PanelLeftClose` | Membuka/menutup panel kiri penampil dokumen sumber Renja Eselon I. | `BINCANG`, `PEKA`, `Super Admin` |
| ⚙️ `Setup Local AI` | `Settings2` | Mengatur endpoint, protokol (`mock`/`ollama`/`openai-compatible`), dan model Local AI Agent. | `BINCANG`, `PEKA`, `Super Admin` |
| 🤖 `Analisis AI Agent Lokal` | `Bot` / `RefreshCw` | Menjalankan evaluasi otomatis 6 dimensi & 15 sub-dimensi beserta kutipan eviden. | `BINCANG`, `PEKA`, `Super Admin` |
| Skor `1`–`5`, `Telusuri Dokumen`, `Sorot di Dokumen` | — | Memberi skor manual dan menyorot kata kunci bukti pada panel dokumen. | `BINCANG`, `PEKA`, `Super Admin` |
| 💾 `Simpan Evaluasi` | `Save` | Menyimpan skor dan catatan evaluasi unit terpilih. | `BINCANG`, `PEKA`, `Super Admin` |

### 6.6 Monitoring Penilaian Renja Eselon I (`/eselon1/monitoring-penilaian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 👁️ `Buka Lembar Kerja Skoring` | `Eye` | Pintasan menuju `/eselon1/evaluasi-strategis`. | Semua role pengakses halaman (target menu khusus `BINCANG`, `PEKA`, `Super Admin`) |
| Tab `Matriks Komparasi 15 Sub-Dimensi` | — | Menampilkan perbandingan skor 3 tim penilai dan deteksi disparitas $\ge 2$. | **Hanya `BINCANG`, `PEKA`, `Super Admin`** |
| 📊 Tab `Grafik Hasil Penilaian Renja Eselon I per Unit Kerja` | `BarChart3` | Menampilkan grafik peringkat 4 Eselon I atau radar 6 dimensi per unit (`Operator`/`Approver` terkunci ke unitnya sendiri). | `Operator Eselon I`, `Approver Eselon I`, `BINCANG`, `PEKA`, `Super Admin` |
