import React, { useState, useRef, useEffect, useCallback } from "react";
import { GripVertical } from "lucide-react";

interface ResizableSplitPaneProps {
  showLeft: boolean;
  left: React.ReactNode;
  right: React.ReactNode;
  storageKey?: string;
  defaultRatio?: number;
}

export const ResizableSplitPane: React.FC<ResizableSplitPaneProps> = ({
  showLeft,
  left,
  right,
  storageKey = "aksi_eval_split_ratio",
  defaultRatio = 45,
}) => {
  const [leftRatio, setLeftRatio] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const num = Number(saved);
        if (!isNaN(num) && num >= 25 && num <= 75) return num;
      }
    } catch {}
    return defaultRatio;
  });

  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, String(Math.round(leftRatio)));
    } catch {}
  }, [leftRatio, storageKey]);

  const updateRatioFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(75, Math.max(25, rawPct));
    setLeftRatio(Math.round(clamped * 10) / 10);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      updateRatioFromClientX(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateRatioFromClientX(e.touches[0].clientX);
      }
    };

    const stopDragging = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", stopDragging);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDragging);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isDragging, updateRatioFromClientX]);

  if (!showLeft) {
    return <div className="w-full">{right}</div>;
  }

  const presets = [
    { label: "30:70", value: 30, title: "Fokus Lembar Kerja (30% Dokumen : 70% Evaluasi)" },
    { label: "50:50", value: 50, title: "Seimbang (50% Dokumen : 50% Evaluasi)" },
    { label: "70:30", value: 70, title: "Fokus Dokumen (70% Dokumen : 30% Evaluasi)" },
  ];

  return (
    <div className="space-y-2">
      {/* Bar Preset Rasio Cepat (Desktop) */}
      <div className="hidden lg:flex items-center justify-between px-1 text-[11px] text-[var(--text-muted)]">
        <span className="flex items-center gap-1.5">
          <GripVertical className="w-3.5 h-3.5 text-indigo-500" />
          Geser garis pemisah di tengah untuk menyesuaikan lebar panel (atau{" "}
          <span className="font-semibold text-[var(--text)]">double-click</span> untuk 50:50)
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-medium mr-1">
            Rasio: <b className="text-[var(--text)]">{Math.round(leftRatio)}%</b> :{" "}
            <b className="text-[var(--text)]">{Math.round(100 - leftRatio)}%</b>
          </span>
          {presets.map((p) => {
            const active = Math.abs(leftRatio - p.value) < 2;
            return (
              <button
                key={p.label}
                type="button"
                title={p.title}
                onClick={() => setLeftRatio(p.value)}
                className={`px-2 py-0.5 rounded-md font-semibold border transition-colors ${
                  active
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-indigo-400"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Container */}
      <div
        ref={containerRef}
        className="flex flex-col lg:flex-row items-start w-full gap-4 lg:gap-0"
      >
        <div
          className="w-full lg:w-[var(--left-w)] min-w-0 shrink-0"
          style={{ "--left-w": `${leftRatio}%` } as React.CSSProperties}
        >
          {left}
        </div>

        {/* Draggable Divider (Desktop) */}
        <div
          role="separator"
          aria-orientation="vertical"
          title="Geser kiri/kanan untuk ubah lebar panel (Double-click untuk 50:50)"
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onTouchStart={() => setIsDragging(true)}
          onDoubleClick={() => setLeftRatio(50)}
          className="hidden lg:flex w-4 self-stretch items-center justify-center cursor-col-resize group select-none shrink-0"
        >
          <div
            className={`w-1 h-24 rounded-full transition-colors flex items-center justify-center ${
              isDragging
                ? "bg-indigo-600 shadow-sm shadow-indigo-500/40"
                : "bg-slate-300 dark:bg-slate-700 group-hover:bg-indigo-500"
            }`}
          />
        </div>

        <div className="w-full lg:flex-1 min-w-0">{right}</div>
      </div>
    </div>
  );
};
