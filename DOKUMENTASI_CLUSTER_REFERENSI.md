# Dokumentasi Cluster Menu Referensi (AKSI PPATK)

Dokumentasi ini menjelaskan seluruh data master pada cluster menu **Referensi**, alur pemanfaatannya, flowchart keterkaitan data, hak akses peran (*role*), serta integrasinya ke seluruh modul operasional di Aplikasi AKSI PPATK.

---

## 1. Daftar Submenu & Penjelasan Data pada Cluster Referensi
1. **Standar Biaya**:
   - **Standar Biaya Masukan (SBM)**: Tabel tarif batas tertinggi satuan biaya operasional (honorarium, perjalanan dinas, uang harian, penginapan, paket meeting, konsumsi) sesuai PMK SBM.
   - **Standar Biaya Keluaran (SBK)**: Tabel plafon biaya per keluaran (output) tertentu yang telah ditetapkan Kementerian Keuangan.
2. **Referensi Informasi Kinerja**:
   - **Unit Kerja PPATK**: Daftar resmi 4 unit Eselon I (`SETIA`, `TEGAS`, `PENGASUH`, `ASA`) dan 16 unit Eselon II beserta pengampu masing-masing.
   - **Informasi Kinerja (`informasiKinerjaData`)**: Struktur hierarki resmi Program → Kegiatan → KRO → RO → Komponen beserta Indikator Kinerja Sasaran Strategis (IKSS), Indikator Kinerja Program (IKP), dan Indikator Kinerja Kegiatan (IKK) per unit kerja.
3. **Bagan Akun Standar (BAS)**: Daftar kode akun belanja 2-digit, 3-digit, hingga 6-digit (51 Belanja Pegawai, 52 Belanja Barang, 53 Belanja Modal) beserta uraian dan aturan penggunaannya.
4. **Lokasi (`LokasiPage`)**: Daftar kode provinsi dan kabupaten/kota resmi sebagai rujukan lokasi pelaksanaan kegiatan pada KAK/TOR dan RAB.
5. **Asumsi Ekonomi Makro**: Parameter ekonomi makro tahun anggaran aktif (pertumbuhan ekonomi, inflasi, kurs, suku bunga SBN) sebagai acuan penyusunan pagu.
6. **Series Anggaran (`SeriesAnggaranPage`)**: Data historis pagu dan realisasi anggaran PPATK periode 2020–2025 untuk analisis tren dan perbandingan kinerja.

---

## 2. Flowchart Keterkaitan Data Referensi ke Modul Operasional

```mermaid
flowchart LR
    R1["Unit Kerja & Informasi Kinerja"] --> M1["Renja Eselon I & II"]
    R1 --> M2["KAK / TOR"]
    R1 --> M3["Isian RAB"]
    R2["SBM & SBK"] --> M3
    R2 --> M4["Evaluasi & Penilaian RAB"]
    R3["Bagan Akun Standar (BAS)"] --> M3
    R3 --> M5["Dashboard Eksekutif"]
    R4["Lokasi"] --> M2
    R4 --> M3
    R5["Asumsi Makro & Series Anggaran"] --> M5
```

---

## 3. Matriks Hak Akses per Role pada Cluster Referensi

| Role | Hak Akses pada Cluster Referensi |
| :--- | :--- |
| **Operator Eselon I / II** | **Read-Only** — Melihat dan mencari data referensi sebagai acuan pengisian Renja, KAK/TOR, dan RAB. |
| **Approver Eselon I / II** | **Read-Only** — Menggunakan data referensi untuk memverifikasi kesesuaian usulan unit kerjanya. |
| **Tim Perencanaan / Tim Penganggaran** | **Read-Only** — Menggunakan SBM, SBK, BAS, dan Informasi Kinerja sebagai tolok ukur evaluasi. |
| **BINCANG / PEKA / Super Admin** | **Akses Penuh** — Melihat seluruh data referensi dan mengelola sinkronisasi ke modul operasional serta administrasi. |

---

## 4. Keterkaitan Antar Submenu & Antar Cluster

- **Dalam Cluster Referensi**:
  - `Unit Kerja PPATK` menjadi kunci filter bagi `Referensi Informasi Kinerja` sehingga setiap unit kerja hanya menarik Program/Kegiatan/KRO/RO yang menjadi kewenangannya.
- **Antar Cluster Menu**:
  - **Administrasi & Pengguna**: `Unit Kerja PPATK` digunakan pada form **Tambah Pengguna Baru** dan **Daftar Pengguna & Role**; jabatan pejabat pada **Daftar Pengguna** otomatis tersinkronisasi ke **Data Pejabat**.
  - **Rencana Kerja (Eselon I & II)**: Menarik struktur sasaran dan indikator dari **Referensi Informasi Kinerja**.
  - **Penganggaran & Biaya (KAK/TOR & RAB)**: Menarik tarif dari **SBM/SBK**, kode akun dari **BAS**, dan kode wilayah dari **Lokasi**.
  - **Beranda (Dashboard Eksekutif)**: Terhubung langsung dengan **Series Anggaran** dan **Asumsi Ekonomi Makro**.

---

## 5. Detail Tombol, Ikon, Fungsi & Hak Akses per Submenu

Seluruh 11 submenu di bawah cluster **Referensi** dapat diakses oleh **semua 7 role** (`Operator Eselon I`, `Approver Eselon I`, `Operator Eselon II`, `Approver Eselon II`, `BINCANG`, `PEKA`, `Super Admin`), sedangkan **Data Pejabat** (`/referensi/pejabat`, yang berada di bawah menu *Administrasi & Pengguna*) hanya tampil di sidebar untuk **`BINCANG` & `Super Admin`**.

| Submenu | Tombol / Fitur & Ikon (Lucide) | Fungsi | Role yang Dapat Mengakses |
| :--- | :--- | :--- | :--- |
| **Series Anggaran** (`/referensi/series-anggaran`) | 📊 `Unduh .XLSX` (`FileSpreadsheet`), ⬇️ `Unduh .CSV` (`Download`), 📋 Tab `Tabel & Pivot Data` (`Table`), 📈 Tab `Dashboard & Analisis Tren` (`PieChart`), 🔍 Search (`Search`), 🎛️ `Pilih Kolom` (`SlidersHorizontal`, `ChevronDown`, `Layers`), 🔄 `Reset Filter` (`RefreshCw`), ↕️ Sort Kolom (`ArrowUpDown`), Group Pivot, Pagination | Menganalisis tren pagu & realisasi 2020–2025, melakukan agregasi pivot (per tahun/satker/program/akun), memilih kolom tampil, dan mengekspor ke `.xlsx` / `.csv`. | Semua 7 Role |
| **Lokasi** (`/referensi/lokasi`) | ⬇️ `Ekspor Excel` (`Download`), 🔍 Search (`Search`), 🔽 Filter Provinsi & KPPN (`Filter`), 🔄 `Reset` (`RefreshCw`), ◀️/▶️ Pagination (`ChevronLeft`, `ChevronRight`) | Mencari kode lokasi/KPPN/kabupaten/kota resmi SAKTI dan mengekspor hasil filter ke `.xlsx`. | Semua 7 Role |
| **Asumsi Ekonomi Makro** (`/referensi/asumsi-makro`) | 📅 Select `Tahun Anggaran:` (`Calendar`) | Memilih tahun anggaran (`2027 (KEM-PPKF)`, `2026`, `2025`) untuk melihat 4 indikator ekonomi makro (informasional/read-only). | Semua 7 Role |
| **Standar Biaya Masukan (SBM)** (`/standar-biaya/sbm`) | 🔍 Search (`Search`), Select `Semua Lampiran`, Dropdown Searchable `Semua Jenis Tabel SBM` (`ChevronDown`, `Search`), Pagination | Mencari komponen biaya & tarif PMK SBM berdasarkan Lampiran I/II dan jenis tabel. | Semua 7 Role |
| **Standar Biaya Keluaran (SBK)** (`/standar-biaya/sbk`) | 3 Kartu/Tab Cluster (`Semua`, `SBKU`, `SBKK PPATK`), 📋/⊞ View Switcher `Tabel` (`List`) / `Kartu` (`LayoutGrid`), 🔍 Search (`Search`), Filter Kategori, Pagination | Menjelajahi 60 standar biaya keluaran (57 SBKU & 3 SBKK PPATK) dalam tampilan tabel atau kartu. | Semua 7 Role |
| **Bagan Akun Standar (BAS)** (`/referensi/bas`) | 6 Kartu Filter Kategori Akun, 🔍 Search (`Search`), Select Kategori | Mencari kode akun 6-digit BAS beserta uraian dan aturan penggunaannya. | Semua 7 Role |
| **Visi & Misi PPATK** (`/referensi/visi-misi`) | Breadcrumb `PPATK` (`ChevronRight`) | Halaman informasional Visi, Misi, Tujuan, dan Indikator Tujuan PPATK 2025–2029. | Semua 7 Role |
| **Visualisasi Sasaran Kinerja** (`/referensi/visualisasi-sasaran-kinerja`) | ↗️ `Buka Tabel Informasi Kinerja (Drill-Down RO)` (`ArrowUpRight`), `↺ Reset Cabang`, Kartu Drill-Down Level 0–3 (`SS 01`, `SS 02`, Program `BE`/`WA`, Kegiatan) | Menelusuri pohon hierarki kinerja PPATK secara interaktif dari Level 0 hingga KRO & RO. | Semua 7 Role |
| **Informasi Kinerja** (`/referensi/informasi-kinerja`) | Tab `Hierarki Sasaran & RO` / `Katalog Komponen`, `▲ Drill-Up ke Semua Program`, `Ganti ke Program BE/WA ➜`, 🔍 Search (`Search`), `Buka Semua` / `Tutup Semua`, Accordion (`ChevronUp`, `ChevronDown`), Pagination | Menelusuri tabel hierarki Sasaran, Kegiatan, KRO, RO, dan Katalog Komponen. | Semua 7 Role |
| **Unit Kerja PPATK** (`/referensi/unit-kerja`) & **Satuan Kerja** (`/referensi/satuan-kerja`) | Breadcrumb `PPATK` (`ChevronRight`) | Halaman direktori read-only unit kerja (`Building`, `Landmark`) dan daftar satuan kerja. | Semua 7 Role |
| **Data Pejabat** (`/referensi/pejabat`) | 👥 `Kelola Akun di Daftar Pengguna` (`Users`), Link `Daftar Pengguna & Role`, 🔍 Search (`Search`) | Menampilkan daftar pejabat struktural yang tersinkronisasi dari Manajemen Pengguna. | **Hanya `BINCANG` & `Super Admin`** |
