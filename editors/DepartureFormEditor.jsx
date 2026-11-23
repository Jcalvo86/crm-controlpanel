import React from 'react';

export default function DepartureFormEditor({ formData, setFormData, travels = [], blogPosts = [] }) {
  const handleChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const selectedPost = blogPosts.find(p => p.id === formData.blogPostId);
  const isClosedOrCompleted = formData.status === 'closed' || formData.status === 'completed';

  return (
    <div className="glass-panel p-8 space-y-6">
      <h3 className="text-lg font-bold text-[var(--on-surface)] border-b border-[var(--outline-variant)] pb-3">
        Información de la Salida de Viaje
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Viaje Relacionado */}
        <div className="md:col-span-2">
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Viaje / Plantilla Base *
          </label>
          <select
            value={formData.travelId || ''}
            onChange={(e) => handleChange('travelId', e.target.value)}
            className="form-input w-full"
            required
          >
            <option value="">-- Selecciona el viaje base --</option>
            {travels.map(t => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* Fecha Salida */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Fecha de Salida *
          </label>
          <input
            type="date"
            value={formData.departureDate || ''}
            onChange={(e) => handleChange('departureDate', e.target.value)}
            className="form-input w-full"
            required
          />
        </div>

        {/* Fecha Retorno */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Fecha de Retorno (Opcional)
          </label>
          <input
            type="date"
            value={formData.endDate || ''}
            onChange={(e) => handleChange('endDate', e.target.value)}
            className="form-input w-full"
          />
        </div>

        {/* Cupo */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Cupos Totales *
          </label>
          <input
            type="number"
            min="0"
            value={formData.capacity !== undefined ? formData.capacity : 10}
            onChange={(e) => handleChange('capacity', e.target.value)}
            className="form-input w-full"
            required
          />
        </div>

        {/* Pasajeros Registrados */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Pasajeros Registrados
          </label>
          <input
            type="number"
            min="0"
            value={formData.passengersCount !== undefined ? formData.passengersCount : 0}
            onChange={(e) => handleChange('passengersCount', e.target.value)}
            className="form-input w-full"
          />
        </div>

        {/* Precio Especial */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Precio Especial (Opcional)
          </label>
          <input
            type="number"
            min="0"
            placeholder="Ej: 3200 (dejar en blanco para precio base)"
            value={formData.priceOverride || ''}
            onChange={(e) => handleChange('priceOverride', e.target.value)}
            className="form-input w-full"
          />
        </div>

        {/* Estado */}
        <div>
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Estado de la Salida *
          </label>
          <select
            value={formData.status || 'open'}
            onChange={(e) => {
              const nextStatus = e.target.value;
              setFormData(prev => ({
                ...prev,
                status: nextStatus,
                useBlogCoverImage: nextStatus === 'completed' && prev.blogPostId ? true : prev.useBlogCoverImage
              }));
            }}
            className="form-input w-full"
            required
          >
            <option value="open">🟢 Abierta / Recibiendo Reservas</option>
            <option value="confirmed">💎 Confirmada / Salida Asegurada</option>
            <option value="closed">🔴 Cerrada / Sin Cupos</option>
            <option value="completed">✅ Realizado / Viaje Completado</option>
            <option value="cancelled">⚪ Cancelada</option>
          </select>
        </div>

        {/* Crónica / Post del Blog */}
        <div className="md:col-span-2">
          <label className="font-label-md block mb-2 text-[var(--on-surface-variant)]">
            Post del Blog / Crónica del Viaje (Opcional)
          </label>
          <select
            value={formData.blogPostId || ''}
            onChange={(e) => {
              const nextPostId = e.target.value;
              setFormData(prev => ({
                ...prev,
                blogPostId: nextPostId,
                useBlogCoverImage: nextPostId && prev.status === 'completed' ? true : prev.useBlogCoverImage
              }));
            }}
            className="form-input w-full"
          >
            <option value="">-- Sin crónica vinculada --</option>
            {blogPosts.map(p => (
              <option key={p.id} value={p.id}>
                {p.title || p.slug || p.id}{p.isDraft ? ' (Borrador)' : ''}
              </option>
            ))}
          </select>
          <p className="text-xs text-[var(--on-surface-variant)] mt-1.5">
            Al marcar la salida como <strong>Realizado</strong> y vincular un artículo de la Bitácora, la tarjeta pública mostrará el botón <strong>&ldquo;Ver Crónica&rdquo;</strong> hacia ese post.
          </p>

          {(isClosedOrCompleted || formData.blogPostId) && (
            <div className="mt-4 p-4 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface-container-low)] space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(formData.useBlogCoverImage)}
                  disabled={!formData.blogPostId}
                  onChange={(e) => handleChange('useBlogCoverImage', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[var(--outline-variant)] text-[var(--primary)] focus:ring-[var(--primary)] disabled:opacity-40"
                />
                <span className="text-sm font-semibold text-[var(--on-surface)]">
                  Usar la imagen de portada del post asociado en la tarjeta del viaje
                </span>
              </label>

              {!formData.blogPostId ? (
                <p className="text-xs text-[var(--on-surface-variant)] pl-7">
                  Selecciona un post del blog arriba para habilitar esta opción.
                </p>
              ) : formData.useBlogCoverImage ? (
                selectedPost?.coverImage ? (
                  <div className="pl-7 flex items-center gap-3">
                    <img
                      src={selectedPost.coverImage}
                      alt={selectedPost.title || 'Portada del post'}
                      className="w-20 h-14 object-cover rounded-lg border border-[var(--outline-variant)]"
                      style={{ objectPosition: `${selectedPost.coverFocusX ?? 50}% ${selectedPost.coverFocusY ?? 50}%` }}
                    />
                    <span className="text-xs text-[var(--on-surface-variant)]">
                      Vista previa de la portada de <strong>{selectedPost.title}</strong>.
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-amber-700 pl-7">
                    El post seleccionado aún no tiene imagen de portada. Puedes subirla editando el post en <strong>Bitácora / Blog</strong>.
                  </p>
                )
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
