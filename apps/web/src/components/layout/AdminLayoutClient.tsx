import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { AlertTriangle, X } from "lucide-react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/pilih-role";

  /**
   * sidebarCollapsed:
   *  - Mobile (<lg): false = overlay terbuka, true = overlay tertutup
   *  - Desktop (>=lg): false = sidebar penuh (w-72), true = icon rail (w-16)
   */
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  const [activeDeviceCount, setActiveDeviceCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem("aksi_auth_user");
      if (raw) {
        const u = JSON.parse(raw);
        return u.activeDeviceCount || 1;
      }
    } catch {}
    return 1;
  });

  const [showMultiDeviceBanner, setShowMultiDeviceBanner] = useState<boolean>(false);
  const lastNotifiedCountRef = useRef<number>(1);

  useEffect(() => {
    if (activeDeviceCount > 1 && activeDeviceCount !== lastNotifiedCountRef.current) {
      lastNotifiedCountRef.current = activeDeviceCount;
      setShowMultiDeviceBanner(true);
    } else if (activeDeviceCount <= 1) {
      lastNotifiedCountRef.current = 1;
      setShowMultiDeviceBanner(false);
    }
  }, [activeDeviceCount]);

  useEffect(() => {
    if (!showMultiDeviceBanner) return;
    const hideTimer = setTimeout(() => {
      setShowMultiDeviceBanner(false);
    }, 10000);
    return () => clearTimeout(hideTimer);
  }, [showMultiDeviceBanner]);

  useEffect(() => {
    if (isAuthPage) return;

    let identifier: string | number | undefined;
    try {
      const raw = localStorage.getItem("aksi_auth_user");
      if (raw) {
        const u = JSON.parse(raw);
        identifier = u.dbId || u.nip;
      }
    } catch {}
    if (!identifier) return;

    const getDeviceId = () => {
      try {
        let id = localStorage.getItem("aksi_device_id");
        if (!id) {
          id = `dev-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
          localStorage.setItem("aksi_device_id", id);
        }
        return id;
      } catch {
        return "";
      }
    };

    const apiBase =
      (import.meta as any).env?.VITE_API_URL ||
      `http://${window.location.hostname}:3001`;

    const checkSessions = () => {
      const deviceId = getDeviceId();
      const qs = deviceId ? `?deviceId=${encodeURIComponent(deviceId)}` : "";
      fetch(`${apiBase}/users/sessions/${encodeURIComponent(String(identifier))}${qs}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && typeof data.activeDeviceCount === "number") {
            setActiveDeviceCount(data.activeDeviceCount);
          }
        })
        .catch(() => {});
    };

    checkSessions();
    const timer = setInterval(checkSessions, 10000);
    return () => clearInterval(timer);
  }, [isAuthPage, location.pathname]);

  // Jika di halaman login atau pilih role, render konten full tanpa sidebar & topbar
  if (isAuthPage) {
    return <div className="w-full min-h-screen">{children}</div>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg)]">
      {/* Sidebar vertikal */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onClose={() => setSidebarCollapsed(true)}
      />

      {/* Area kanan: topbar + konten */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar
          onMenuToggle={toggleSidebar}
          sidebarCollapsed={sidebarCollapsed}
        />
        <main className={`flex-1 overflow-y-auto ${sidebarCollapsed ? "p-2 sm:p-4 md:p-5" : "p-3 sm:p-4 md:p-6"}`}>
          <div className="w-full">
            {showMultiDeviceBanner && activeDeviceCount > 1 && (
              <div className="mb-4 rounded-2xl border border-amber-300 bg-amber-50/95 dark:bg-amber-950/50 dark:border-amber-800 px-4 py-3 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200 shadow-xs">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                  <span>
                    <b>Informasi Sesi Multi-Perangkat:</b> Akun Anda saat ini terdeteksi sedang login aktif di{" "}
                    <b>{activeDeviceCount} perangkat / browser</b> berbeda secara bersamaan. Pastikan seluruh sesi tersebut adalah Anda.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMultiDeviceBanner(false)}
                  title="Tutup notifikasi"
                  className="p-1 rounded-lg hover:bg-amber-200/70 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
