import React, { useRef, useState } from 'react';

const clamp = (val) => Math.max(0, Math.min(100, Math.round(val)));

/**
 * Selector visual de punto focal para imágenes de portada.
 * Permite hacer clic o arrastrar sobre la imagen para definir el centro de atención (0-100%).
 */
export default function ImageFocalPointPicker({ imageUrl, focusX = 50, focusY = 50, onChange }) {
  const imgRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const safeX = Number.isFinite(Number(focusX)) ? clamp(Number(focusX)) : 50;
  const safeY = Number.isFinite(Number(focusY)) ? clamp(Number(focusY)) : 50;

  if (!imageUrl) return null;

  const updateFromPointer = (e) => {
    const img = imgRef.current;
    if (!img) return;
    const rect = img.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp(((e.clientX - rect.left) / rect.width) * 100);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 100);
    onChange({ x, y });
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromPointer(e);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updateFromPointer(e);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="p-4 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface-container-low)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[var(--on-surface)] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-[var(--primary)]">center_focus_strong</span>
            Punto Focal de la Portada
          </p>
          <p className="text-[11px] text-[var(--on-surface-variant)]">
            Haz clic o arrastra sobre la parte más importante de la foto para mantenerla centrada al recortarse.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono px-2 py-1 rounded bg-[var(--surface-container)] text-[var(--on-surface-variant)]">
            X: {safeX}% · Y: {safeY}%
          </span>
          <button
            type="button"
            onClick={() => onChange({ x: 50, y: 50 })}
            className="text-xs text-[var(--primary)] hover:underline bg-transparent border-none cursor-pointer font-semibold"
          >
            Centrar (50%, 50%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <div className="lg:col-span-2 flex justify-center bg-[var(--surface-container)] rounded-lg p-2 border border-[var(--outline-variant)]">
          <div
            className="relative inline-block cursor-crosshair select-none touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <img
              ref={imgRef}
              src={imageUrl}
              alt="Selector de punto focal"
              draggable={false}
              className="max-h-72 w-auto max-w-full block rounded pointer-events-none"
            />
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-white bg-[var(--primary)]/80 shadow-[0_0_0_2px_rgba(0,0,0,0.45)] flex items-center justify-center pointer-events-none"
              style={{ left: `${safeX}%`, top: `${safeY}%` }}
            >
              <span className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--on-surface-variant)]">
            Vista previa en tarjeta
          </p>
          <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--outline-variant)] shadow-sm bg-[var(--surface-container)]">
            <img
              src={imageUrl}
              alt="Vista previa de recorte"
              className="w-full h-full object-cover"
              style={{ objectPosition: `${safeX}% ${safeY}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
