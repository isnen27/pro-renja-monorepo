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
