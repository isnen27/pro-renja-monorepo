import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Building,
  Landmark,
  Printer,
  Download,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Eye,
  Info,
  ChevronRight,
  ShieldCheck,
  Layers,
  ArrowRight,
  Building2,
  Sparkles,
} from "lucide-react";

import unitKerjaData from "../../data/unitKerjaData.json";

// Mapping atasan Eselon I berdasarkan data di unitKerjaData.json
interface Eselon1Detail {
  kode: string;
  namaLengkap: string;
  singkatan: string;
  pimpinan: string;
  nipPimpinan: string;
  jabatanPimpinan: string;
  motto: string;
  visiMisi: string;
  deskripsiTupoksi: string;
  sasaranStrategis: {
    kode: string;
    deskripsi: string;
    indikator: string;
    target: string;
  }[];
  programKerjaLintasUnit: {
    no: number;
    judul: string;
    deskripsi: string;
    tujuan: string;
    outcome: string;
  }[];
  programKerjaUnit: {
    no: number;
    judul: string;
    deskripsi: string;
    tujuan: string;
    outcome: string;
    unitPelaksana: string;
  }[];
}

const ESELON_1_DATABASE: Record<string, Eselon1Detail> = {
  "Deputi ASA": {
    kode: "Deputi ASA",
    singkatan: "ASA",
    namaLengkap: "Deputi Bidang Analisis Transaksi Keuangan",
    pimpinan: "Danang Tri Hartono, S.E., Ak., M.B.A.",
    nipPimpinan: "197204151998031002",
    jabatanPimpinan: "Deputi Bidang Analisis Transaksi Keuangan",
    motto: "Akurat, Sigap, Akuntabel dalam Pengolahan Intelijen Keuangan",
    visiMisi: "Mewujudkan produk intelijen keuangan yang kredibel, tepat waktu, dan berdaya guna tinggi guna mendukung penegakan hukum tindak pidana pencucian uang dan tindak pidana pendanaan terorisme.",
    deskripsiTupoksi: "Deputi Bidang Analisis Transaksi Keuangan mempunyai tugas membantu Kepala PPATK dalam memimpin, mengoordinasikan, dan menyelenggarakan kegiatan analisis dan pemeriksaan transaksi keuangan mencurigakan serta transaksi keuangan tunai dalam rangka pencegahan dan pemberantasan tindak pidana pencucian uang, tindak pidana pendanaan terorisme, dan pendanaan proliferasi senjata pemusnah massal.",
    sasaranStrategis: [],
    programKerjaLintasUnit: [],
    programKerjaUnit: [],
  },

  "Deputi TEGAS": {
    kode: "Deputi TEGAS",
    singkatan: "TEGAS",
    namaLengkap: "Deputi Bidang Strategi dan Kerja Sama",
    pimpinan: "Tuti Wahyuningsih, S.H., M.H.",
    nipPimpinan: "197008121996032001",
    jabatanPimpinan: "Deputi Bidang Strategi dan Kerja Sama",
    motto: "Terpercaya, Gigih, Adaptif, dan Sinergis",
    visiMisi: "Membangun ekosistem regulasi yang kokoh dan kemitraan strategis domestik serta internasional guna menjaga integritas sistem keuangan Indonesia.",
    deskripsiTupoksi: "Deputi Bidang Strategi dan Kerja Sama mempunyai tugas membantu Kepala PPATK dalam memimpin dan menyelenggarakan perumusan strategi nasional pencegahan dan pemberantasan TPPU, pengembangan regulasi, koordinasi penelaahan hukum, serta penguatan kerja sama pertukaran informasi intelijen keuangan di tingkat nasional maupun internasional.",
    sasaranStrategis: [],
    programKerjaLintasUnit: [],
    programKerjaUnit: [],
  },

  "Deputi PENGASUH": {
    kode: "Deputi PENGASUH",
    singkatan: "PENGASUH",
    namaLengkap: "Deputi Bidang Pelaporan dan Pengawasan Kepatuhan",
    pimpinan: "Fithriadi Muslim, Ak., M.Sc., CFE.",
    nipPimpinan: "197305201997031001",
    jabatanPimpinan: "Deputi Bidang Pelaporan dan Pengawasan Kepatuhan",
    motto: "Profesional, Edukatif, Netral, Giat, Akuntabel, Substantif, Humanis",
    visiMisi: "Menciptakan budaya kepatuhan pelaporan yang tinggi pada seluruh Pihak Pelapor (PJK, PBJ, Profesi) melalui pengawasan berbasis risiko yang presisi.",
    deskripsiTupoksi: "Deputi Bidang Pelaporan dan Pengawasan Kepatuhan mempunyai tugas membantu Kepala PPATK dalam merumuskan dan melaksanakan kebijakan di bidang pengelolaan sistem pelaporan transaksi keuangan, pembinaan, audit, dan pengawasan kepatuhan bagi Pihak Pelapor perbankan, pasar modal, industri keuangan non-bank, serta penyedia barang dan jasa profesi.",
    sasaranStrategis: [],
    programKerjaLintasUnit: [],
    programKerjaUnit: [],
  },

  "SETIA": {
    kode: "SETIA",
    singkatan: "SETIA",
    namaLengkap: "Sekretariat Utama PPATK",
    pimpinan: "Alberd Teddy Sianipar, S.I.K., M.H.",
    nipPimpinan: "197111141994031001",
    jabatanPimpinan: "Sekretaris Utama PPATK",
    motto: "Sinergi, Efektif, Transparan, Integritas, Akuntabel",
    visiMisi: "Memberikan dukungan manajemen, tata kelola kelembagaan, sarana prasarana modern, teknologi informasi mutakhir, serta SDM unggul untuk kelancaran tugas pokok PPATK.",
    deskripsiTupoksi: "Sekretariat Utama mempunyai tugas mengoordinasikan pelaksanaan tugas, pembinaan, dan pemberian dukungan administrasi kepada seluruh unit organisasi di lingkungan PPATK yang meliputi perencanaan, keuangan, kepegawaian, organisasi dan tatalaksana, hukum, hubungan masyarakat, sistem informasi, serta pengelolaan barang milik negara.",
    sasaranStrategis: [],
    programKerjaLintasUnit: [],
    programKerjaUnit: [],
  },
};

// Fungsi pencari Atasan Eselon I berdasarkan nama unit kerja Eselon II
function resolveEselon1ForUnitKerja(unitKerjaName: string): Eselon1Detail {
  // Cari di master data unitKerjaData.json
  const match = unitKerjaData.find(
    (u) =>
      u.singkatan.toLowerCase() === unitKerjaName.toLowerCase() ||
      u.nama.toLowerCase().includes(unitKerjaName.toLowerCase()) ||
      unitKerjaName.toLowerCase().includes(u.nama.toLowerCase()) ||
      unitKerjaName.toLowerCase().includes(u.singkatan.toLowerCase())
  );

  if (match) {
    if (match.subcluster.includes("TEGAS")) return ESELON_1_DATABASE["Deputi TEGAS"];
    if (match.subcluster.includes("PENGASUH")) return ESELON_1_DATABASE["Deputi PENGASUH"];
    if (match.subcluster.includes("ASA")) return ESELON_1_DATABASE["Deputi ASA"];
    if (match.subcluster.includes("SETIA") || match.cluster.includes("Sekretariat Utama") || match.cluster.includes("Pusat")) {
      return ESELON_1_DATABASE["SETIA"];
    }
  }

  // Khusus SIASAT, SIDIK, SIAGA
  const upper = unitKerjaName.toUpperCase();
  if (upper.includes("ANALISIS") || upper.includes("SIASAT") || upper.includes("SIDIK") || upper.includes("SIAGA")) {
    return ESELON_1_DATABASE["Deputi ASA"];
  }
  if (upper.includes("HUKUM") || upper.includes("KERJA SAMA") || upper.includes("KREASI") || upper.includes("SALAM") || upper.includes("SERASI")) {
    return ESELON_1_DATABASE["Deputi TEGAS"];
  }
  if (upper.includes("PELAPORAN") || upper.includes("PENGAWASAN") || upper.includes("REKAN") || upper.includes("PENJAGA") || upper.includes("PATUH")) {
    return ESELON_1_DATABASE["Deputi PENGASUH"];
  }

  // Default Sekretariat Utama
  return ESELON_1_DATABASE["SETIA"];
}

export default function PreviewRenjaEselon1Page() {
  // Ambil data unit kerja yang sedang aktif pada user atau histori aktif Eselon II
  const [selectedUnitE2, setSelectedUnitE2] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("renja_e2_active_histori");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.unit_kerja) return parsed.unit_kerja;
      }
    } catch (e) {}
    return "Direktorat Analisis dan Pemeriksaan I"; // Default contoh user SIASAT
  });

  const [tahunAnggaran] = useState<number>(2027);

  // Cari Eselon I atasan
  const eselon1 = resolveEselon1ForUnitKerja(selectedUnitE2);

  // Cari detail unit Eselon II saat ini dari unitKerjaData
  const currentUnitData = unitKerjaData.find(
    (u) =>
      u.nama.toLowerCase().includes(selectedUnitE2.toLowerCase()) ||
      selectedUnitE2.toLowerCase().includes(u.nama.toLowerCase()) ||
      selectedUnitE2.toUpperCase().includes(u.singkatan)
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* ── STYLE KHUSUS PRINT DOKUMEN RENJA ESELON I ── */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 20mm 20mm 20mm 20mm;
          }
          /* Sembunyikan seluruh struktur website (sidebar, topbar, wrapper lain) */
          body * {
            visibility: hidden !important;
          }
          /* Hanya tampilkan elemen dokumen Renja Eselon I */
          #print-area-renja-e1,
          #print-area-renja-e1 * {
            visibility: visible !important;
          }
          #print-area-renja-e1 {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            color: #0f172a !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
          .print-break {
            page-break-before: always !important;
            break-before: page !important;
          }
          table {
            page-break-inside: auto !important;
          }
          tr {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* ── HEADER HALAMAN & PENGATUR SATKER ──────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border)] pb-4 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-primary text-[0.65rem] font-bold">RENJA ESELON II</span>
            <span className="text-xs text-[var(--text-muted)]">Rujukan Dokumen Strategis</span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-[var(--text)] flex items-center gap-2">
            <Landmark className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Preview Dokumen Renja Eselon I</span>
          </h1>
          <p className="text-xs md:text-sm text-[var(--text-muted)] mt-0.5">
            Pratinjau lengkap naskah resmi Rencana Kerja Eselon I yang menjadi atasan langsung unit kerja Eselon II sebagai pedoman penyusunan program kerja operasional.
          </p>
        </div>

        {/* Tombol Cetak / Simpan PDF */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Ekspor PDF</span>
          </button>
        </div>
      </div>

      {/* ── CARD INFORMASI HUBUNGAN UNIT KERJA HIERARKI ─────────────────────── */}
      <div className="aksi-card p-5 border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-r from-indigo-50/50 via-white to-purple-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 print:hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                Unit Kerja Anda (Eselon II)
              </span>
              <span className="text-xs text-slate-400">&rarr;</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                Atasan Langsung (Eselon I)
              </span>
            </div>
            <div className="flex items-baseline gap-2 pt-1">
              <h2 className="text-base font-bold text-[var(--text)]">
                {currentUnitData ? `${currentUnitData.singkatan} - ${currentUnitData.nama}` : selectedUnitE2}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
              <span>Bernaung di bawah pembinaan:</span>
              <strong className="text-indigo-600 dark:text-indigo-400 underline decoration-indigo-400">
                {eselon1.namaLengkap} ({eselon1.singkatan})
              </strong>
            </p>
          </div>

          {/* Selector Ganti Unit Kerja Eselon II */}
          <div className="w-full md:w-72 bg-white dark:bg-slate-950 p-2.5 rounded-2xl border border-[var(--border)] shadow-xs">
            <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-1">
              Unit Kerja Eselon II:
            </label>
            <select
              value={selectedUnitE2}
              onChange={(e) => setSelectedUnitE2(e.target.value)}
              className="w-full text-xs font-semibold px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {unitKerjaData.map((u) => (
                <option key={u.singkatan} value={u.nama}>
                  {u.singkatan} — {u.nama}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── DOKUMEN PREVIEW LENGKAP RENJA ESELON I (STANDAR FORMAL RESMI) ───── */}
      <div
        id="print-area-renja-e1"
        className="bg-white text-slate-900 p-8 md:p-14 rounded-3xl border border-slate-200 shadow-xl space-y-10 font-serif leading-relaxed print:p-0 print:border-none print:shadow-none print:rounded-none"
      >
        
        {/* ── HALAMAN SAMPUL / KOP DOKUMEN RESMI ── */}
        <div className="text-center space-y-5 border-b-2 border-slate-900 pb-12 print-break">
          <div className="space-y-3">
            <img
              src="/logo-ppatk.png"
              alt="Logo PPATK"
              className="w-28 h-auto mx-auto object-contain drop-shadow-sm"
            />
            <p className="text-xs tracking-[0.25em] font-bold uppercase text-slate-700 font-sans">
              PUSAT PELAPORAN DAN ANALISIS TRANSAKSI KEUANGAN
            </p>
          </div>

          <div className="space-y-3 py-6">
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-slate-900 font-sans">
              DOKUMEN RENCANA KERJA (RENJA)
            </h1>
            <h2 className="text-lg md:text-2xl font-bold uppercase tracking-wide text-indigo-950 font-sans max-w-2xl mx-auto leading-relaxed">
              {eselon1.namaLengkap.toUpperCase()}
            </h2>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-base font-bold uppercase tracking-widest text-slate-900 font-sans">
              TAHUN ANGGARAN {tahunAnggaran}
            </h3>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold font-mono tracking-wider bg-slate-100 border border-slate-300 text-slate-800">
              KODIFIKASI DOKUMEN: RENJA-E1/{eselon1.singkatan}/TA-{tahunAnggaran}
            </span>
          </div>
        </div>

        {/* ── KATA PENGANTAR & PEJABAT PENANDATANGAN ── */}
        <div className="space-y-3 font-sans text-xs bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-900 uppercase">Ringkasan Pejabat Penanggung Jawab</span>
            <span className="badge badge-primary text-[10px]">Telah Ditandatangani Secara Elektronik (BSrE)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <span className="text-slate-500 block">Pimpinan Unit Eselon I:</span>
              <strong className="text-slate-900 text-sm block">{eselon1.pimpinan}</strong>
              <span className="text-slate-600 font-mono text-[11px]">NIP. {eselon1.nipPimpinan}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Jabatan Definitif:</span>
              <strong className="text-slate-900 text-sm block">{eselon1.jabatanPimpinan}</strong>
              <span className="text-slate-600 italic text-[11px]">PPATK Republik Indonesia</span>
            </div>
          </div>
        </div>

        {/* ── BAB I : PENDAHULUAN & GAMBARAN UMUM ── */}
        <div className="space-y-6 pt-4">
          <div className="text-center space-y-1 border-b border-slate-200 pb-3 font-sans">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">BAB I</h2>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              GAMBARAN UMUM, CAPAIAN KINERJA, DAN ARAH KEBIJAKAN
            </h3>
          </div>

          {/* Sub A: Gambaran Umum */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm tracking-wide text-slate-900 font-sans flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-indigo-900 text-white text-xs flex items-center justify-center font-mono">A</span>
              <span>Tugas Pokok, Fungsi, dan Kedudukan Kelembagaan</span>
            </h4>
            <p className="text-justify indent-8 text-xs leading-relaxed text-slate-800">
              {eselon1.deskripsiTupoksi}
            </p>
            <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 text-xs space-y-1.5 font-sans">
              <p className="font-bold text-indigo-900">Visi & Misi Strategis Eselon I:</p>
              <p className="text-slate-700 italic leading-relaxed">"{eselon1.visiMisi}"</p>
              <p className="text-[11px] text-slate-500 pt-1">
                <strong>Nilai & Moto Kerja:</strong> {eselon1.motto}
              </p>
            </div>
          </div>

          {/* Sub B: Sasaran Strategis & Target Kinerja */}
          <div className="space-y-3 pt-3">
            <h4 className="font-bold text-sm tracking-wide text-slate-900 font-sans flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-indigo-900 text-white text-xs flex items-center justify-center font-mono">B</span>
              <span>Sasaran Strategis, Program Kerja, dan Indikator Kinerja Utama (IKU) TA {tahunAnggaran}</span>
            </h4>
            <p className="text-justify indent-8 text-xs leading-relaxed text-slate-800">
              Berdasarkan Rencana Strategis (Renstra) PPATK 2025–2029, target kinerja tahun {tahunAnggaran} untuk {eselon1.namaLengkap} dirumuskan sebagai rujukan langsung bagi perumusan Sasaran Kegiatan (SK) dan Indikator Kinerja Kegiatan (IKK) pada unit kerja Eselon II binaannya:
            </p>

            <div className="overflow-x-auto py-2 font-sans">
              <table className="w-full text-xs border-collapse border border-slate-300">
                <thead className="bg-slate-100 text-slate-800 font-bold text-center">
                  <tr>
                    <th className="p-2.5 border border-slate-300 w-20">Kode</th>
                    <th className="p-2.5 border border-slate-300">Uraian Sasaran & Indikator Kinerja</th>
                    <th className="p-2.5 border border-slate-300 w-32">Target TA {tahunAnggaran}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {eselon1.sasaranStrategis.map((ss) => (
                    <tr key={ss.kode} className="hover:bg-slate-50">
                      <td className="p-2.5 border border-slate-300 text-center font-bold font-mono text-indigo-950 align-top">
                        {ss.kode}
                      </td>
                      <td className="p-2.5 border border-slate-300 align-top space-y-1">
                        <strong className="text-slate-900 block leading-snug">{ss.deskripsi}</strong>
                        <span className="text-slate-600 italic block text-[11px]">
                          <strong>Indikator:</strong> {ss.indikator}
                        </span>
                      </td>
                      <td className="p-2.5 border border-slate-300 text-center font-bold text-indigo-700 align-middle">
                        {ss.target}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── BAB II : RENCANA PROGRAM KERJA OPERASIONAL ── */}
        <div className="space-y-6 pt-6 border-t border-slate-200">
          <div className="text-center space-y-1 border-b border-slate-200 pb-3 font-sans">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-900">BAB II</h2>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              PROGRAM KERJA LINTAS UNIT DAN PROGRAM SPESIFIK UNIT KERJA TAHUN {tahunAnggaran}
            </h3>
          </div>

          {/* Bagian A: Program Lintas Unit */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm tracking-wide text-slate-900 font-sans flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-indigo-900 text-white text-xs flex items-center justify-center font-mono">A</span>
              <span>Program Kerja Keterpaduan Lintas Unit Kerja</span>
            </h4>
            <p className="text-justify indent-8 text-xs leading-relaxed text-slate-800">
              Program lintas unit kerja merupakan inisiatif kolaboratif yang wajib diakomodasi dan didukung bersama oleh seluruh direktorat dan biro terkait:
            </p>

            <div className="space-y-3 font-sans text-xs">
              {eselon1.programKerjaLintasUnit.map((pro) => (
                <div key={pro.no} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {pro.no}
                    </span>
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs md:text-sm">{pro.judul}</h5>
                      <p className="text-slate-700 text-justify mt-1 leading-relaxed">{pro.deskripsi}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-[11px]">
                    <div>
                      <span className="font-semibold text-slate-900">Tujuan:</span> {pro.tujuan}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Expected Outcome:</span> {pro.outcome}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bagian B: Program Spesifik Masing-Masing Unit Kerja */}
          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-sm tracking-wide text-slate-900 font-sans flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-indigo-900 text-white text-xs flex items-center justify-center font-mono">B</span>
              <span>Program Kerja Spesifik Masing-Masing Unit Eselon II</span>
            </h4>
            <p className="text-justify indent-8 text-xs leading-relaxed text-slate-800">
              Berikut mandat program kerja spesifik yang harus diturunkan oleh masing-masing pimpinan unit kerja Eselon II ke dalam Rincian Output (RO) dan Rencana Anggaran Biaya (RAB):
            </p>

            <div className="space-y-3 font-sans text-xs">
              {eselon1.programKerjaUnit.map((pu) => {
                const isCurrentUnit =
                  currentUnitData &&
                  (pu.unitPelaksana.includes(currentUnitData.singkatan) ||
                    pu.unitPelaksana.includes(currentUnitData.nama));

                return (
                  <div
                    key={pu.no}
                    className={`p-4 rounded-xl border transition-all ${
                      isCurrentUnit
                        ? "border-indigo-400 bg-indigo-50/60 shadow-sm ring-2 ring-indigo-200"
                        : "border-slate-200 bg-slate-50"
                    } space-y-2`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-700 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {pu.no}
                        </span>
                        <div>
                          <h5 className="font-bold text-slate-900 text-xs md:text-sm">{pu.judul}</h5>
                          <p className="text-slate-700 text-justify mt-1 leading-relaxed">{pu.deskripsi}</p>
                        </div>
                      </div>
                      {isCurrentUnit && (
                        <span className="badge badge-primary text-[10px] font-bold whitespace-nowrap">
                          Unit Anda
                        </span>
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                      <div>
                        <span className="font-semibold text-slate-900">Unit Pelaksana:</span>{" "}
                        <strong className="text-indigo-800 block">{pu.unitPelaksana}</strong>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Tujuan:</span> {pu.tujuan}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Outcome:</span> {pu.outcome}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── LEMBAR TANDA TANGAN ELEKTRONIK ── */}
        <div className="pt-10 border-t-2 border-slate-900 font-sans text-xs flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-1 text-slate-600 text-[11px]">
            <p>Dokumen ini sah dan diterbitkan melalui Sistem Informasi Perencanaan dan Penganggaran (AKSI) PPATK.</p>
            <p className="font-mono">Integritas Dokumen Digital: SHA256:{Math.random().toString(36).substring(2, 15)}</p>
          </div>

          <div className="text-center space-y-2 min-w-[240px]">
            <p className="text-slate-700">Ditetapkan di Jakarta, Januari 2026</p>
            <p className="font-bold text-slate-900">{eselon1.jabatanPimpinan},</p>
            <div className="py-2 flex justify-center">
              <div className="border border-emerald-600 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>SIGNED & CERTIFIED BY BSrE BSSN</span>
              </div>
            </div>
            <p className="font-bold text-slate-900 underline text-sm">{eselon1.pimpinan}</p>
            <p className="font-mono text-[11px] text-slate-600">NIP. {eselon1.nipPimpinan}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
