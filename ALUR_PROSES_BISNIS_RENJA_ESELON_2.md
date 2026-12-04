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
