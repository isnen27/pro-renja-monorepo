# Alur Proses Bisnis — Renja Eselon II (AKSI PPATK)

Dokumentasi ini menjelaskan alur proses bisnis, hak akses peran (*role*), flowchart, serta keterkaitan antar submenu pada modul **Renja Eselon II** di Aplikasi AKSI PPATK sesuai implementasi kode terkini.

---

## 1. Ringkasan Submenu dalam Cluster Renja Eselon II
1. **Preview Dokumen Renja Eselon I (`PreviewRenjaEselon1Page`)**: Menampilkan dokumen Renja Eselon I pengampu sebagai rujukan penyusunan Renja Eselon II.
2. **Pilih Histori (`PilihHistoriEselon2Page`)**: Memilih atau membuat histori tahapan Renja Eselon II (`D00`, `D01`, `E00`, atau revisi) terpersonalisasi dengan Unit Kerja Eselon II pengguna.
3. **Isian Bab I (`IsianBab1Eselon2Page`)**: Mengisi Gambaran Umum, Capaian Kinerja T-1, Arah Kebijakan, dan Analisis Situasi unit kerja.
4. **Isian Bab II (`IsianBab2Eselon2Page`)**: Mengisi paket rencana kerja prioritas berbasis Rincian Output (RO).
5. **Isian Bab III (`IsianBab3Eselon2Page`)**: Rekapitulasi Target Output & Pendanaan (Kegiatan, KRO, RO, Komponen) serta Target PNBP Satker.
6. **Isian Lampiran (`IsianLampiranEselon2Page`)**: Mengisi Kamus Rincian Output (RO) & Komponen yang terintegrasi dengan kolom Target pada Bab III.
7. **Monitoring Submit & Approve (`MonitoringSubmitApproveEselon2Page`)**: Pemantauan status submit, persetujuan Approver Eselon II, pencetakan, dan unggah TTE.
8. **Evaluasi Renja Eselon II (`EvaluasiRenjaEselon2Page`)**: Penilaian dokumen Renja Eselon II pada 4 dimensi & 12 sub-dimensi.
9. **Monitoring Penilaian Renja Eselon II (`MonitoringPenilaianRenjaEselon2Page`)**: Kompilasi skor gabungan 3 tim penilai, matriks sub-dimensi, dan grafik peringkat unit.

---

## 2. Flowchart Proses Bisnis Renja Eselon II

```mermaid
flowchart TD
    A["1. Preview Dokumen Renja Eselon I"] --> B["2. Pilih Histori Renja Eselon II"]
    B --> C["3. Isi Bab I, Bab II, Bab III & Lampiran RO"]
    C --> D["4. Submit ke Approver Eselon II"]
    D --> E{"5. Persetujuan Approver Eselon II"}
    E -- "Revisi" --> C
    E -- "Setuju & Upload TTE" --> F["6. Evaluasi Renja Eselon II"]
    F --> G["7. Monitoring Penilaian & Konsensus"]
    G --> H["8. Dasar Penyusunan KAK/TOR & RAB"]
```

---

## 3. Matriks Hak Akses & Proses Bisnis per Role

| Role | Hak Akses & Kewenangan pada Renja Eselon II |
| :--- | :--- |
| **Operator Eselon II** | Mengelola histori, mengisi Bab I–III & Lampiran hanya untuk unit kerja Eselon II miliknya, serta melakukan *Submit*. |
| **Approver Eselon II** | Memeriksa dan menyetujui/mengembalikan dokumen Renja Eselon II pada unit kerjanya sendiri, serta mengunggah TTE. |
| **Approver Eselon I** | Memantau progres dan dapat memfilter unit kerja Eselon II di bawah Eselon I-nya pada Dashboard Eksekutif. |
| **Tim Perencanaan / Tim Penganggaran** | Menilai dokumen Renja Eselon II pada **Evaluasi Renja Eselon II**. |
| **BINCANG / PEKA / Super Admin** | Akses penuh lintas seluruh 16 unit kerja Eselon II untuk monitoring, evaluasi, dan kompilasi penilaian. |

---

## 4. Keterkaitan Antar Submenu & Antar Cluster

- **Dalam Cluster Renja Eselon II**:
  - `Isian Lampiran` (Kamus RO & Komponen) terhubung langsung ke kolom Target pada `Isian Bab III`.
  - `Pilih Histori` menentukan konteks unit kerja dan tahapan aktif untuk seluruh form isian dan monitoring.
- **Antar Cluster Menu**:
  - **Renja Eselon I**: `Preview Dokumen Renja Eselon I` menarik dokumen dari Eselon I pengampu unit kerja user.
  - **Referensi**: Nomenklatur Kegiatan, KRO, RO, dan Komponen diambil dari **Referensi Informasi Kinerja**.
  - **KAK/TOR & RAB**: Target RO dan pagu pada `Isian Bab III` menjadi dasar penyusunan rincian kegiatan pada **KAK/TOR** dan kalkulasi biaya pada **Isian RAB**.


---

## 5. Tabel Detail Kewenangan, Prasyarat, Input & Output per Role (Renja Eselon II)

| Role | Submenu yang Dapat Dibuka | Aktivitas yang Dapat Dilakukan | Prasyarat dari Submenu Sebelumnya | Data yang Diperlukan (Input) | Data yang Dihasilkan (Output) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Operator Eselon II** | Preview Renja E1, Pilih Histori, Isian Bab I–III, Isian Lampiran, Monitoring Submit & Approve | Memilih/membuat histori unitnya, mengisi Bab I–III & Kamus RO (Lampiran), menyinkronkan target, mencetak, dan *Submit*. | `Pilih Histori` harus aktif; `Isian Lampiran` diisi agar kolom Target di `Isian Bab III` terisi. | Preview Renja E1, Referensi Informasi Kinerja, pagu & target RO unit kerja. | Dokumen Renja Eselon II (Bab I–III + Lampiran RO) berstatus *Submitted*. |
| **Approver Eselon II** | Preview Renja E1, Pilih Histori, Monitoring Submit & Approve | Memeriksa usulan unit kerjanya, melakukan *Approve* / *Revisi*, dan mengunggah dokumen TTE. | Dokumen telah di-*Submit* oleh `Operator Eselon II`. | Dokumen Renja Eselon II yang diajukan & file TTE resmi. | Status *Approved* & dokumen Renja Eselon II bertanda tangan elektronik. |
| **Approver Eselon I** | Preview Renja E1, Monitoring Submit & Approve (unit di bawahnya) | Memantau progres penyusunan dan persetujuan unit Eselon II di bawah Eselon I pengampunya. | Unit Eselon II telah membuat histori / mengajukan dokumen. | Data histori & status pengajuan unit Eselon II terkait. | Arahan koordinasi & pemantauan kepatuhan unit di bawahnya. |
| **Tim Perencanaan / Tim Penganggaran** | Evaluasi Renja Eselon II, Monitoring Penilaian Renja Eselon II | Menilai 4 dimensi & 12 sub-dimensi Renja Eselon II serta memberikan catatan telaah. | Dokumen Renja Eselon II tersedia / telah disubmit. | Dokumen Renja Eselon II & indikator kinerja Referensi. | Skor evaluasi 12 sub-dimensi & catatan perbaikan. |
| **BINCANG / PEKA / Super Admin** | Seluruh Submenu Renja Eselon II | Akses penuh lintas 16 unit Eselon II untuk monitoring, evaluasi, kompilasi matriks, dan berita acara. | Penilaian evaluator di `Evaluasi Renja Eselon II`. | Data pengajuan & skor dari 3 tim evaluator lintas unit. | Nilai konsensus gabungan, peringkat 16 unit, dan Berita Acara Evaluasi. |

---

## 6. Detail Tombol, Ikon, Fungsi & Hak Akses per Submenu

Berikut adalah daftar tombol dan fitur interaktif pada setiap submenu **Renja Eselon II** beserta ikon Lucide yang digunakan dan kaitannya dengan masing-masing *role*:

### 6.1 Preview Dokumen Renja Eselon I (`/eselon2/preview-renja-eselon1`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Dropdown `Unit Kerja Eselon II:` | — | Memilih unit Eselon II untuk menampilkan naskah Renja Eselon I pengampunya (`SETIA`, `ASA`, `TEGAS`, `PENGASUH`). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
| 🖨️ `Cetak / Ekspor PDF` | `Printer` | Mencetak atau mengekspor pratinjau naskah Renja Eselon I lengkap (Sampul, Bab I, Bab II, Lembar TTE) ke PDF. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |

### 6.2 Pilih Histori (`/eselon2/pilih-histori`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 🏢 Dropdown Satker (`— Pilih Satuan Kerja / Unit Kerja Eselon II —`) | `Building2`, `ChevronDown`, `Search`, `Check` | Memilih Satker Eselon II dan mengecek histori aktif Eselon I pengampu. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ☑️ Kartu Status (`Pagu Indikatif`, `Pagu Anggaran`, `Alokasi Anggaran`) | `Check` | Menentukan tahap histori (`D00`, `D01`, `E00`) dan menghitung kode histori awal–tujuan. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🔄 `Samakan Tahap dengan Eselon I (...)` | `RefreshCw` | Menyamakan tahap histori Eselon II dengan tahap aktif Eselon I (muncul jika tahap berbeda). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 📋 `Jalankan Migrasi Data` | `Copy` → `Check` | Menyalin data dari tahap sebelumnya (khusus `Pagu Anggaran` & `Alokasi Anggaran`). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ❌ `BATAL` | `X` | Mereset seluruh pilihan form histori. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ✅ `OK, TETAPKAN HISTORI` → `OK, Lanjutkan` | `CheckCircle2` | Mengaktifkan histori (`renja_e2_active_histori`) dan menambahkannya ke daftar monitoring (`owner: "Operator"`). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 6.3 Isian Bab I (`/eselon2/bab-1`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Tab `1. Gambaran Umum`, `2. Capaian Kinerja`, `3. Arah Kebijakan, Strategi, & Target`, `4. Analisis Situasi` | `Layers`, `BarChart3`, `Compass`, `AlertTriangle` | Berpindah antar 4 sub-bab isian Bab I. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `Tambah IKK` / `Tambah Target T+1` | `Plus` | Menambah baris indikator kinerja T-1 atau target indikator T+1. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🗑️ Hapus Baris (`title="Hapus baris"`) | `Trash2` | Menghapus baris indikator/target pada tabel. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Isian Bab I` | `Save` | Menyimpan seluruh isian 4 sub-bab Bab I ke `localStorage`. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 6.4 Isian Bab II (`/eselon2/bab-2`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ↩️ `Sinkronkan RO` | `RotateCcw` | Mereset/menarik ulang daftar paket program kerja dari Referensi Informasi Kinerja RO unit. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `Tambah Paket Kustom` | `Plus` | Menambahkan paket program kerja kustom (`RO-Kustom`). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ◀️ / ▶️ Navigasi Paket (`Sebelum`, `Lanjut`, `Sebelumnya`, `Selanjutnya`) | `ChevronLeft`, `ChevronRight` | Berpindah antar paket program kerja. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🗑️ `Hapus` | `Trash2` | Menghapus paket program kerja aktif (jika jumlah paket > 1). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Isian Bab II` / `Simpan Paket Ini` | `Save` | Menyimpan narasi pengantar dan seluruh paket program kerja Bab II. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 6.5 Isian Bab III (`/eselon2/bab-3`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ↩️ `Reset Default` | `RotateCcw` | Mengembalikan tabel rekapitulasi & PNBP ke data awal unit. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🔗 `Sinkronkan Lampiran` | `Link2` | Menarik kolom Target dari `Isian Lampiran` ke tabel Bab III. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ➕ `Tambah Baris` / `Tambah Akun PNBP` | `Plus` | Membuka modal tambah baris Output/Pendanaan atau Target PNBP (khusus `PATIH` & `BIRU`). | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| ✏️ Edit Baris / 🗑️ Hapus Baris | `Edit3`, `Trash2` | Mengubah atau menghapus baris rekapitulasi / PNBP. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Isian Bab III` | `Save` | Menyimpan narasi pembuka, rekapitulasi output & pendanaan, serta target PNBP. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 6.6 Isian Lampiran (`/eselon2/lampiran`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ↩️ `Reset Default` | `RotateCcw` | Mereset Kamus RO & Komponen dari data Bab III. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 🗑️ Hapus Baris | `Trash2` | Menghapus baris Kamus RO/Komponen. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |
| 💾 `Simpan Lampiran` | `Save` | Menyimpan Kamus RO & Komponen agar otomatis tersinkron ke Bab III. | `Operator Eselon II`, `Approver Eselon II`, `Super Admin` |

### 6.7 Monitoring Submit & Approve (`/eselon2/monitoring`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| Filter `Seluruh Data` / `Data Belum Disetujui` / `Data Sudah Disetujui` | `Filter` | Memfilter daftar pengajuan berdasarkan status persetujuan. | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 🖨️ `Cetak` → `Cetak / Print PDF` | `Printer` | Membuka pratinjau cetak dokumen Renja Eselon II lengkap (Sampul, Bab I–III, Lampiran, TTD). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `Super Admin` |
| 📤 `Upload TTD *` / 📄 `✓ TTD Uploaded` | `Upload`, `FileCheck` | **Approver & Super Admin:** mengunggah/mengganti dokumen TTE. **Operator & BINCANG:** mengunduh dokumen TTE yang sudah diunggah. | Upload: `Approver Eselon II`, `Super Admin`; Unduh: `Operator Eselon II`, `BINCANG` |
| 🗑️ Hapus Data | `Trash2` | Menghapus data histori pengajuan. | `Super Admin` (semua); `Approver Eselon II` & `BINCANG` (selama belum *Approved*); *Disabled* untuk `Operator Eselon II` |
| 📨 `Kirim ke Approver` | `Send` | Mengirim dokumen dari `Operator` ke `Approver Eselon II`. | **Hanya `Operator Eselon II`** (saat `owner === "Operator"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap Approver) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Operator` atau menyetujui ke `BINCANG` (wajib TTE sudah diunggah). | **Hanya `Approver Eselon II`** (saat `owner === "Approver"`) |
| ❌ `TOLAK` / ✅ `SETUJU` (Tahap BINCANG) | `XCircle`, `CheckCircle2` | Mengembalikan ke `Approver` atau menyetujui akhir (`Disetujui & Proses Kemenkeu`). | **Hanya `BINCANG` & `Super Admin`** (saat `owner === "BINCANG"`) |

### 6.8 Evaluasi Renja Eselon II (`/eselon2/evaluasi`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| ◧ `Lihat Dokumen Sumber` / `Sembunyikan Dokumen` | `PanelLeftOpen`, `PanelLeftClose` | Membuka/menutup panel kiri penampil dokumen sumber Renja Eselon II. | `BINCANG`, `PEKA`, `Super Admin` |
| ⚙️ `Setup Local AI` | `Settings2`, `Cpu` | Mengatur endpoint, protokol (`mock`/`ollama`/`openai-compatible`), dan model Local AI Agent. | `BINCANG`, `PEKA`, `Super Admin` |
| 🤖 `Analisis AI Agent Lokal` | `Bot` / `RefreshCw` | Menjalankan evaluasi otomatis 4 dimensi & 12 sub-dimensi beserta kutipan eviden. | `BINCANG`, `PEKA`, `Super Admin` |
| Skor `1`–`5`, `Telusuri Dokumen`, `Sorot di Dokumen` | — | Memberi skor manual dan menyorot kata kunci bukti pada panel dokumen. | `BINCANG`, `PEKA`, `Super Admin` |
| 💾 `Simpan Evaluasi` | `Save` | Menyimpan skor dan catatan evaluasi unit terpilih. | `BINCANG`, `PEKA`, `Super Admin` |

### 6.9 Monitoring Penilaian Renja Eselon II (`/eselon2/monitoring-penilaian`)
| Tombol / Fitur | Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| 👁️ `Buka Lembar Kerja Skoring` | `Eye` | Pintasan menuju `/eselon2/evaluasi`. | Semua role pengakses halaman (target menu khusus `BINCANG`, `PEKA`, `Super Admin`) |
| Tab `Matriks Komparasi 12 Sub-Dimensi` | — | Menampilkan perbandingan skor 3 tim penilai dan deteksi disparitas $\ge 2$. | **Hanya `BINCANG`, `PEKA`, `Super Admin`** |
| 📊 Tab `Grafik Hasil Penilaian Renja Eselon II per Unit Kerja` | `BarChart3` | Menampilkan grafik peringkat 16 unit atau radar 4 dimensi per unit (`Operator`/`Approver` terkunci ke unitnya sendiri). | `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin` |
