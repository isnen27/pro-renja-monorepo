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
