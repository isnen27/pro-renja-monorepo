/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayoutClient from "./components/layout/AdminLayoutClient";

// Lazy load pages for fast load (<15ms per page transition)
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const TestPage = lazy(() => import("./pages/TestPage"));
const ModulePage = lazy(() => import("./pages/ModulePage"));

// Eselon 1
const PilihHistoriPage = lazy(() => import("./pages/eselon1/PilihHistoriPage"));
const IsianBab1Page = lazy(() => import("./pages/eselon1/IsianBab1Page"));
const IsianBab2Page = lazy(() => import("./pages/eselon1/IsianBab2Page"));
const EvaluasiRenjaStrategisPage = lazy(() => import("./pages/eselon1/EvaluasiRenjaStrategisPage"));
const MonitoringPenilaianRenjaPage = lazy(() => import("./pages/eselon1/MonitoringPenilaianRenjaPage"));
const MonitoringSubmitApprovePage = lazy(() => import("./pages/eselon1/MonitoringSubmitApprovePage"));

// Eselon 2
const PilihHistoriEselon2Page = lazy(() => import("./pages/eselon2/PilihHistoriEselon2Page"));
const PreviewRenjaEselon1Page = lazy(() => import("./pages/eselon2/PreviewRenjaEselon1Page"));
const IsianBab1Eselon2Page = lazy(() => import("./pages/eselon2/IsianBab1Eselon2Page"));
const IsianBab2Eselon2Page = lazy(() => import("./pages/eselon2/IsianBab2Eselon2Page"));
const IsianBab3Eselon2Page = lazy(() => import("./pages/eselon2/IsianBab3Eselon2Page"));
const IsianLampiranEselon2Page = lazy(() => import("./pages/eselon2/IsianLampiranEselon2Page"));
const EvaluasiRenjaEselon2Page = lazy(() => import("./pages/eselon2/EvaluasiRenjaEselon2Page"));
const MonitoringPenilaianRenjaEselon2Page = lazy(() => import("./pages/eselon2/MonitoringPenilaianRenjaEselon2Page"));
const MonitoringSubmitApproveEselon2Page = lazy(() => import("./pages/eselon2/MonitoringSubmitApproveEselon2Page"));

// KAK
const PilihHistoriKakPage = lazy(() => import("./pages/kak/PilihHistoriKakPage"));
const IsianKakPage = lazy(() => import("./pages/kak/IsianKakPage"));
const IsianKakPengadaanPage = lazy(() => import("./pages/kak/IsianKakPengadaanPage"));
const EvaluasiKakPage = lazy(() => import("./pages/kak/EvaluasiKakPage"));
const MonitoringPenilaianKakPage = lazy(() => import("./pages/kak/MonitoringPenilaianKakPage"));
const MonitoringSubmitApproveKakPage = lazy(() => import("./pages/kak/MonitoringSubmitApproveKakPage"));

// RAB (Rencana Anggaran Biaya)
const PilihHistoriRabPage = lazy(() => import("./pages/rab/PilihHistoriRabPage"));
const IsianRabPage = lazy(() => import("./pages/rab/IsianRabPage"));
const EvaluasiRabPage = lazy(() => import("./pages/rab/EvaluasiRabPage"));
const MonitoringPenilaianRabPage = lazy(() => import("./pages/rab/MonitoringPenilaianRabPage"));
const RevisiAnggaranPage = lazy(() => import("./pages/rab/RevisiAnggaranPage"));
const AutomaticAdjustmentPage = lazy(() => import("./pages/rab/AutomaticAdjustmentPage"));
const MatriksUsulanRevisiPage = lazy(() => import("./pages/rab/MatriksUsulanRevisiPage"));
const MonitoringBlokirPage = lazy(() => import("./pages/rab/MonitoringBlokirPage"));
const MonitoringRpdPage = lazy(() => import("./pages/rab/MonitoringRpdPage"));
const MonitoringSubmitApproveRabPage = lazy(() => import("./pages/rab/MonitoringSubmitApproveRabPage"));
const ForumPenelaahanPage = lazy(() => import("./pages/rab/ForumPenelaahanPage"));
const RpdPage = lazy(() => import("./pages/rab/RpdPage"));

// Referensi
const SeriesAnggaranPage = lazy(() => import("./pages/referensi/SeriesAnggaranPage"));
const LokasiPage = lazy(() => import("./pages/referensi/LokasiPage"));
const AsumsiMakroPage = lazy(() => import("./pages/referensi/AsumsiMakroPage"));
const DataPejabatPage = lazy(() => import("./pages/referensi/DataPejabatPage"));

// Administrasi & Pengguna
const DaftarPenggunaPage = lazy(() => import("./pages/admin/DaftarPenggunaPage"));
const TambahPenggunaPage = lazy(() => import("./pages/admin/TambahPenggunaPage"));
const HakAksesPeranPage = lazy(() => import("./pages/admin/HakAksesPeranPage"));
const KelolaNotifikasiPage = lazy(() => import("./pages/admin/KelolaNotifikasiPage"));

// Auth
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const PilihRolePage = lazy(() => import("./pages/auth/PilihRolePage"));

// Minimal loading placeholder for fast transitions
function PageLoading() {
  return (
    <div className="flex items-center justify-center min-h-[300px] text-slate-400 text-xs">
      <div className="animate-spin rounded-full h-5 w-5 border-2 border-indigo-600 border-t-transparent mr-2" />
      Memuat halaman...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminLayoutClient>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            {/* Auth Pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/pilih-role" element={<PilihRolePage />} />

            {/* Root redirects to /dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Dashboard utama */}
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Test Page dari template Next.js */}
            <Route path="/test" element={<TestPage />} />

            {/* Renja Eselon I - sub pages */}
            <Route path="/eselon1/pilih-histori" element={<PilihHistoriPage />} />
            <Route path="/eselon1/bab-1" element={<IsianBab1Page />} />
            <Route path="/eselon1/bab-2" element={<IsianBab2Page />} />
            <Route path="/eselon1/evaluasi-strategis" element={<EvaluasiRenjaStrategisPage />} />
            <Route path="/eselon1/monitoring-penilaian" element={<MonitoringPenilaianRenjaPage />} />
            <Route path="/eselon1/monitoring" element={<MonitoringSubmitApprovePage />} />

            {/* Renja Eselon II - sub pages */}
            <Route path="/eselon2/pilih-histori" element={<PilihHistoriEselon2Page />} />
            <Route path="/eselon2/preview-renja-eselon1" element={<PreviewRenjaEselon1Page />} />
            <Route path="/eselon2/bab-1" element={<IsianBab1Eselon2Page />} />
            <Route path="/eselon2/bab-1/*" element={<IsianBab1Eselon2Page />} />
            <Route path="/eselon2/bab-2" element={<IsianBab2Eselon2Page />} />
            <Route path="/eselon2/bab-3" element={<IsianBab3Eselon2Page />} />
            <Route path="/eselon2/lampiran" element={<IsianLampiranEselon2Page />} />
            <Route path="/eselon2/evaluasi" element={<EvaluasiRenjaEselon2Page />} />
            <Route path="/eselon2/monitoring-penilaian" element={<MonitoringPenilaianRenjaEselon2Page />} />
            <Route path="/eselon2/monitoring" element={<MonitoringSubmitApproveEselon2Page />} />

            {/* Kerangka Acuan Kerja (TOR) - sub pages */}
            <Route path="/kak/pilih-histori" element={<PilihHistoriKakPage />} />
            <Route path="/kak/isian" element={<IsianKakPage />} />
            <Route path="/kak/pengadaan" element={<IsianKakPengadaanPage />} />
            <Route path="/kak/evaluasi" element={<EvaluasiKakPage />} />
            <Route path="/kak/monitoring-penilaian" element={<MonitoringPenilaianKakPage />} />
            <Route path="/kak/monitoring" element={<MonitoringSubmitApproveKakPage />} />

            {/* Rencana Anggaran Biaya (RAB) - sub pages */}
            <Route path="/rab/pilih-histori" element={<PilihHistoriRabPage />} />
            <Route path="/rab/isian" element={<IsianRabPage />} />
            <Route path="/rab/rpd" element={<RpdPage />} />
            <Route path="/rab/evaluasi" element={<EvaluasiRabPage />} />
            <Route path="/rab/monitoring-penilaian" element={<MonitoringPenilaianRabPage />} />
            <Route path="/rab/forum-penelaahan" element={<ForumPenelaahanPage />} />
            <Route path="/rab/input-rinci" element={<Navigate to="/rab/isian" replace />} />
            <Route path="/rab/revisi" element={<RevisiAnggaranPage />} />
            <Route path="/rab/automatic-adjustment" element={<AutomaticAdjustmentPage />} />
            <Route path="/rab/matriks-usulan-revisi" element={<MatriksUsulanRevisiPage />} />
            <Route path="/rab/monitoring-blokir" element={<MonitoringBlokirPage />} />
            <Route path="/rab/monitoring-rpd" element={<MonitoringRpdPage />} />
            <Route path="/rab/monitoring" element={<MonitoringSubmitApproveRabPage />} />

            {/* Referensi - Series Anggaran (2020-2025) */}
            <Route path="/referensi/series-anggaran" element={<SeriesAnggaranPage />} />
            <Route path="/referensi/lokasi" element={<LokasiPage />} />
            <Route path="/referensi/asumsi-makro" element={<AsumsiMakroPage />} />
            <Route path="/referensi/pejabat" element={<DataPejabatPage />} />

            {/* Administrasi & Pengguna */}
            <Route path="/admin/pengguna" element={<DaftarPenggunaPage />} />
            <Route path="/admin/pengguna/tambah" element={<TambahPenggunaPage />} />
            <Route path="/admin/peran" element={<Navigate to="/admin/pengguna" replace />} />
            <Route path="/admin/notifikasi" element={<KelolaNotifikasiPage />} />

            {/* Seluruh sub-modul perencanaan, penganggaran, monev, referensi, dan administrasi */}
            <Route path="*" element={<ModulePage />} />
          </Routes>
        </Suspense>
      </AdminLayoutClient>
    </BrowserRouter>
  );
}
