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
