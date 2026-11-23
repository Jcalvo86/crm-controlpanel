import React from 'react';

/**
 * Editor de comentarios/testimonios de pasajeros para crónicas de viaje en la Bitácora.
 */
export default function PassengerCommentsEditor({ comments = [], onChange }) {
  const handleAdd = () => {
    onChange([...comments, { author: '', origin: '', text: '' }]);
  };

  const handleFieldChange = (index, field, value) => {
    const next = comments.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    onChange(next);
  };

  const handleRemove = (index) => {
    onChange(comments.filter((_, idx) => idx !== index));
  };

  return (
    <div className="glass-panel p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--outline-variant)] pb-3">
        <div>
          <h3 className="font-headline-sm text-[var(--on-surface)]">
            Comentarios de Pasajeros
          </h3>
          <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">
            Agrega testimonios reales de quienes vivieron este viaje. Se mostrarán al final del artículo.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="btn-secondary flex items-center gap-1.5 text-xs px-3 py-2 rounded-md shrink-0"
        >
          <span className="material-symbols-outlined text-sm">add_comment</span>
          Agregar Comentario
        </button>
      </div>

      {comments.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-[var(--outline-variant)] rounded-xl text-xs text-[var(--on-surface-variant)]">
          Aún no hay comentarios de pasajeros. Haz clic en &ldquo;Agregar Comentario&rdquo; para añadir uno.
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface-container-low)] space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  Testimonio #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="text-xs text-[var(--error)] hover:underline inline-flex items-center gap-1 bg-transparent border-none cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  Eliminar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="form-label">Nombre del Pasajero *</label>
                  <input
                    type="text"
                    value={comment.author || ''}
                    onChange={(e) => handleFieldChange(idx, 'author', e.target.value)}
                    className="form-input"
                    placeholder="Ej: María José Silva"
                  />
                </div>
                <div className="space-y-1">
                  <label className="form-label">Ciudad / Origen (Opcional)</label>
                  <input
                    type="text"
                    value={comment.origin || ''}
                    onChange={(e) => handleFieldChange(idx, 'origin', e.target.value)}
                    className="form-input"
                    placeholder="Ej: Santiago, Chile"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="form-label">Comentario / Experiencia *</label>
                <textarea
                  value={comment.text || ''}
                  onChange={(e) => handleFieldChange(idx, 'text', e.target.value)}
                  className="form-input"
                  rows="3"
                  placeholder="Ej: Fue un viaje inolvidable, la organización y el acompañamiento superaron todas nuestras expectativas..."
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
