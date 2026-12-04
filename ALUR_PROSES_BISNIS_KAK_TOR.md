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
