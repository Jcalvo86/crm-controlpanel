import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';

export const ACTIVITY_CATEGORIES = [
  { value: 'breakfast', label: 'Desayuno', icon: 'bakery_dining' },
  { value: 'morning', label: 'Por la mañana', icon: 'wb_sunny' },
  { value: 'lunch', label: 'Almuerzo', icon: 'restaurant' },
  { value: 'afternoon', label: 'Por la tarde', icon: 'partly_cloudy_day' },
  { value: 'night', label: 'Por la noche', icon: 'nights_stay' },
  { value: 'accommodation', label: 'Alojamiento', icon: 'hotel' },
  { value: 'arrival', label: 'Llegada', icon: 'flight_land' },
  { value: 'departure', label: 'Salida', icon: 'flight_takeoff' },
  { value: 'transfer', label: 'Traslado', icon: 'directions_bus' },
  { value: 'optional', label: 'Opcional', icon: 'auto_awesome' },
];

const normalizeStr = (s) =>
  (s || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

/** Strict searchable combobox for itinerary activity categories. */
export default function ActivityCategorySelect({ value = '', onChange, disabled = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [menuStyle, setMenuStyle] = useState({});
  const containerRef = useRef(null);
  const menuRef = useRef(null);

  const selectedOption = useMemo(() => {
    const norm = normalizeStr(value);
    return norm ? ACTIVITY_CATEGORIES.find((c) => normalizeStr(c.value) === norm || normalizeStr(c.label) === norm) || null : null;
  }, [value]);

  const filtered = useMemo(() => {
    const q = normalizeStr(query);
    if (!q) return ACTIVITY_CATEGORIES;
    return ACTIVITY_CATEGORIES.filter((c) => normalizeStr(c.label).includes(q) || normalizeStr(c.value).includes(q));
  }, [query]);

  useEffect(() => {
    if (!isOpen) setQuery(selectedOption?.label || '');
  }, [selectedOption, isOpen]);

  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    const updatePosition = () => {
      const rect = containerRef.current.getBoundingClientRect();
      const openUp = window.innerHeight - rect.bottom < 220 && rect.top > 220;
      setMenuStyle({
        position: 'fixed',
        left: `${rect.left}px`,
        width: `${rect.width}px`,
        ...(openUp ? { bottom: `${window.innerHeight - rect.top + 4}px` } : { top: `${rect.bottom + 4}px` }),
        zIndex: 9999,
      });
    };
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e) => {
      if (!containerRef.current?.contains(e.target) && !menuRef.current?.contains(e.target)) {
        setIsOpen(false);
        setQuery(selectedOption?.label || '');
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [isOpen, selectedOption]);

  const selectOption = (opt) => {
    onChange(opt.value);
    setQuery(opt.label);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      setHighlightIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && isOpen) {
      e.preventDefault();
      if (filtered[highlightIdx]) selectOption(filtered[highlightIdx]);
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setIsOpen(false);
      setQuery(selectedOption?.label || '');
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--primary)] pointer-events-none" style={{ fontSize: '16px' }}>
        {selectedOption?.icon || 'schedule'}
      </span>
      <input
        type="text"
        value={isOpen ? query : (selectedOption?.label || '')}
        disabled={disabled}
        placeholder="Seleccionar categoría..."
        className="form-input text-xs w-full"
        style={{ paddingLeft: '2.1rem', paddingRight: '1.75rem' }}
        onFocus={() => {
          if (disabled) return;
          setIsOpen(true);
          setQuery('');
          setHighlightIdx(0);
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlightIdx(0);
          if (!isOpen) setIsOpen(true);
        }}
        onBlur={() => {
          setTimeout(() => {
            if (menuRef.current?.contains(document.activeElement)) return;
            if (query.trim() === '' && value) onChange('');
            setIsOpen(false);
            setQuery(selectedOption?.label || '');
          }, 120);
        }}
        onKeyDown={handleKeyDown}
      />
      <button
        type="button"
        tabIndex={-1}
        disabled={disabled}
        onMouseDown={(e) => {
          e.preventDefault();
          if (disabled) return;
          if (isOpen) {
            setIsOpen(false);
            setQuery(selectedOption?.label || '');
          } else {
            setIsOpen(true);
            setQuery('');
            setHighlightIdx(0);
          }
        }}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] border-none bg-transparent cursor-pointer flex items-center"
      >
        <span className="material-symbols-outlined transition-transform duration-200" style={{ fontSize: '16px', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          expand_more
        </span>
      </button>
      {isOpen && !disabled && createPortal(
        <div ref={menuRef} style={menuStyle} className="bg-[var(--surface-container-low)] border border-[var(--outline-variant)] rounded-lg shadow-xl max-h-56 overflow-y-auto py-1">
          {filtered.length > 0 ? filtered.map((opt, idx) => (
            <button
              key={opt.value}
              type="button"
              onMouseDown={(e) => { e.preventDefault(); selectOption(opt); }}
              onMouseEnter={() => setHighlightIdx(idx)}
              className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 border-none cursor-pointer transition-colors ${
                idx === highlightIdx ? 'bg-[var(--surface-container-highest)] text-[var(--primary)] font-semibold' : 'bg-transparent text-[var(--on-surface)]'
              }`}
            >
              <span className="material-symbols-outlined text-[var(--primary)]" style={{ fontSize: '16px' }}>{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          )) : (
            <div className="px-3 py-2 text-xs text-[var(--on-surface-variant)] italic">Sin coincidencias</div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
