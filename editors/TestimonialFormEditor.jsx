import React from 'react';
import ImageUploader from '../components/ImageUploader.jsx';

export default function TestimonialFormEditor({ formData, setFormData, travels = [], locations = [], blogPosts = [] }) {
  const photos = Array.isArray(formData.photos) && formData.photos.length === 3
    ? formData.photos
    : [0, 1, 2].map(i => (formData.photos && formData.photos[i]) || { url: '', alt: '' });

  const regionLocations = (locations || [])
    .filter(l => l.type === 'region')
    .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const toggleSelection = (field, id) => {
    setFormData(prev => {
      const current = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = current.includes(id);
      return { ...prev, [field]: exists ? current.filter(x => x !== id) : [...current, id] };
    });
  };

  const updatePhoto = (idx, key, val) => {
    setFormData(prev => {
      const next = [0, 1, 2].map(i => ({ ...(prev.photos?.[i] || { url: '', alt: '' }) }));
      next[idx][key] = val;
      return { ...prev, photos: next };
    });
  };

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="glass-panel p-6 space-y-5">
        <h3 className="font-headline-sm text-[var(--on-surface)] border-b border-[var(--outline-variant)] pb-3">
          Datos del Testimonio (ES / EN)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label htmlFor="t-title" className="form-label">Nombre del Viajero / Grupo *</label>
            <input id="t-title" type="text" required value={formData.title || ''} onChange={(e) => setFormData(p => ({ ...p, title: e.target.value }))} className="form-input" placeholder="Ej: Camila y Andrés" />
          </div>
          <div className="space-y-1">
            <label htmlFor="t-title-en" className="form-label">Nombre en Inglés (Opcional)</label>
            <input id="t-title-en" type="text" value={formData.title_en || ''} onChange={(e) => setFormData(p => ({ ...p, title_en: e.target.value }))} className="form-input" placeholder="Ej: Camila & Andrés" />
          </div>
          <div className="space-y-1">
            <label htmlFor="t-order" className="form-label">Orden de Aparición</label>
            <input id="t-order" type="number" min="0" value={formData.sortOrder ?? 0} onChange={(e) => setFormData(p => ({ ...p, sortOrder: e.target.value }))} className="form-input tabular-nums" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="t-loc" className="form-label">Lugar / Ruta Visitada (ES) *</label>
            <input id="t-loc" type="text" required value={formData.locationLabel || ''} onChange={(e) => setFormData(p => ({ ...p, locationLabel: e.target.value }))} className="form-input" placeholder="Ej: Atenas y Santorini, Grecia" />
          </div>
          <div className="space-y-1">
            <label htmlFor="t-loc-en" className="form-label">Lugar / Ruta Visitada (EN)</label>
            <input id="t-loc-en" type="text" value={formData.locationLabel_en || ''} onChange={(e) => setFormData(p => ({ ...p, locationLabel_en: e.target.value }))} className="form-input" placeholder="Ej: Athens and Santorini, Greece" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="t-text" className="form-label">Testimonio (Español) *</label>
            <textarea id="t-text" rows="3" required value={formData.testimonialText || ''} onChange={(e) => setFormData(p => ({ ...p, testimonialText: e.target.value }))} className="form-input" placeholder="Relato del viajero..." />
          </div>
          <div className="space-y-1">
            <label htmlFor="t-text-en" className="form-label">Testimonio (Inglés)</label>
            <textarea id="t-text-en" rows="3" value={formData.testimonialText_en || ''} onChange={(e) => setFormData(p => ({ ...p, testimonialText_en: e.target.value }))} className="form-input" placeholder="Traveler story in English..." />
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 space-y-5">
        <div className="border-b border-[var(--outline-variant)] pb-3">
          <h3 className="font-headline-sm text-[var(--on-surface)]">Dónde mostrar este testimonio</h3>
          <p className="text-xs text-[var(--on-surface-variant)] mt-1">
            Las páginas de Viaje, Destino y Bitácora mostrarán automáticamente las recomendaciones asignadas (en Bitácora se muestra en formato de comentario con texto y la primera imagen).
          </p>
        </div>

        <label className="flex items-center gap-3 p-3 rounded-lg border border-[var(--outline-variant)] bg-[var(--surface-container-low)] cursor-pointer">
          <input type="checkbox" checked={Boolean(formData.showOnHome)} onChange={(e) => setFormData(p => ({ ...p, showOnHome: e.target.checked }))} className="w-4 h-4 accent-[var(--primary)]" />
          <div>
            <span className="font-semibold text-sm text-[var(--on-surface)] block">Mostrar en Página Principal (Home)</span>
            <span className="text-xs text-[var(--on-surface-variant)]">Aparece en el carrusel "Viajes que se recuerdan" de la portada.</span>
          </div>
        </label>

        <div className="space-y-2">
          <span className="form-label block">Viajes donde aparece ({(formData.travelIds || []).length} seleccionados)</span>
          <div className="flex flex-wrap gap-2">
            {travels.map(t => {
              const selected = (formData.travelIds || []).includes(t.id);
              return (
                <button key={t.id} type="button" onClick={() => toggleSelection('travelIds', t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selected ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface)] text-[var(--on-surface)] border-[var(--outline-variant)] hover:border-[var(--primary)]'}`}>
                  {selected ? '✓ ' : ''}{t.title || t.name}
                </button>
              );
            })}
            {travels.length === 0 && <span className="text-xs text-[var(--on-surface-variant)]">No hay viajes disponibles.</span>}
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label block">Destinos (Guías) donde aparece ({(formData.locationIds || []).length} seleccionados)</span>
          <div className="flex flex-wrap gap-2">
            {regionLocations.map(l => {
              const selected = (formData.locationIds || []).includes(l.id);
              return (
                <button key={l.id} type="button" onClick={() => toggleSelection('locationIds', l.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selected ? 'bg-[var(--secondary)] text-white border-[var(--secondary)]' : 'bg-[var(--surface)] text-[var(--on-surface)] border-[var(--outline-variant)] hover:border-[var(--secondary)]'}`}>
                  {selected ? '✓ ' : ''}{l.name}
                </button>
              );
            })}
            {regionLocations.length === 0 && <span className="text-xs text-[var(--on-surface-variant)]">No hay regiones cargadas.</span>}
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label block">Bitácoras donde aparece ({(formData.blogPostIds || []).length} seleccionadas)</span>
          <div className="flex flex-wrap gap-2">
            {blogPosts.map(b => {
              const selected = (formData.blogPostIds || []).includes(b.id);
              return (
                <button key={b.id} type="button" onClick={() => toggleSelection('blogPostIds', b.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selected ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface)] text-[var(--on-surface)] border-[var(--outline-variant)] hover:border-[var(--primary)]'}`}>
                  {selected ? '✓ ' : ''}{b.title || b.slug || b.id}
                </button>
              );
            })}
            {blogPosts.length === 0 && <span className="text-xs text-[var(--on-surface-variant)]">No hay bitácoras disponibles.</span>}
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <h3 className="font-headline-sm text-[var(--on-surface)] border-b border-[var(--outline-variant)] pb-3">
          Fotografías (hasta 3 fotos)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {photos.map((photo, idx) => (
            <div key={idx} className="p-3 rounded-xl border border-[var(--outline-variant)] space-y-2 bg-[var(--surface-container-lowest)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--on-surface-variant)]">Foto {idx + 1}</span>
              <ImageUploader
                value={photo.url || ''}
                onChange={(url) => updatePhoto(idx, 'url', url)}
                label={`Subir Foto ${idx + 1}`}
              />
              <input type="text" value={photo.url || ''} onChange={(e) => updatePhoto(idx, 'url', e.target.value)} className="form-input text-xs" placeholder="URL o ruta (ej: Imagenes/testimonios/...)" />
              <input type="text" value={photo.alt || ''} onChange={(e) => updatePhoto(idx, 'alt', e.target.value)} className="form-input text-xs" placeholder="Descripción de la foto (alt)" />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
