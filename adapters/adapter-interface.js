/**
 * GLOSAURIO — adapter-interface.js
 *
 * Define el contrato (interfaz) que todos los adapters deben cumplir.
 * Incluye la implementación fallback con localStorage.
 *
 * Contrato del Adapter:
 *   getTerms(filters?)  → Promise<Term[]>
 *   getTerm(id)         → Promise<Term|null>
 *   createTerm(data)    → Promise<Term>
 *   updateTerm(id,data) → Promise<Term>
 *   deleteTerm(id)      → Promise<void>
 *   seedTerms(terms[])  → Promise<Term[]>
 *   testConnection()    → Promise<{ ok: boolean, message: string }>
 */

window.Glosaurio = window.Glosaurio || {};

// ─────────────────────────────────────────────────────────────
//  SEED DATA (shared between adapters)
// ─────────────────────────────────────────────────────────────
window.Glosaurio.SEED_TERMS = [
  {
    id: 'design-sprint',
    title: 'Design Sprint',
    category: '{"workArea":"diseño","contentType":"metodologia","targetResult":"crear_marca"}',
    description: 'Metodología de cinco días para resolver problemas críticos de negocio mediante diseño, prototipado y testeo de usuarios reales.',
    steps: [
      { label: 'Map & Understand', detail: 'Mapear el problema y establecer el objetivo a largo plazo. Identificar los actores clave del proceso.' },
      { label: 'Sketch & Ideate', detail: 'Cada miembro del equipo esboza soluciones de forma individual usando el método "Crazy 8s".' },
      { label: 'Decide', detail: 'El equipo vota la mejor solución usando el método del punto de pegatina.' },
      { label: 'Prototype', detail: 'Crear un prototipo realista de la solución seleccionada en Figma o papel.' },
      { label: 'Test', detail: 'Testear con 5 usuarios reales y documentar aprendizajes.' },
    ],
    problems: ['Decisiones de diseño lentas y costosas', 'Ciclos de feedback demasiado largos', 'Falta de alineación del equipo en el problema'],
    benefits: ['Reduce semanas de trabajo a 5 días', 'Valida ideas antes de implementarlas', 'Genera consenso rápido en equipos'],
    tools: ['Figma', 'Notion', 'Miro'],
    results: 'Un prototipo validado con usuarios reales y un informe de aprendizajes accionables.',
    metrics: 'Número de insights (mínimo 3 críticos). NPS del prototipo.',
    promptVars: ['nombre_producto', 'problema_central', 'audiencia'],
    prompt: `Actúa como facilitador experto de Design Sprint de Google Ventures.\n\nProducto: **[nombre_producto]**\nProblema: **[problema_central]**\nAudiencia: **[audiencia]**\n\nGenera el plan completo del sprint de 5 días.`,
    vibeScore: 6,
    isDraft: false
  },
  {
    id: 'cursor-ai-workflow',
    title: 'Cursor AI Workflow',
    category: '{"workArea":"codigo","contentType":"herramienta","targetResult":"reducir_tokens"}',
    description: 'Optimización extrema del flujo de desarrollo utilizando Composer, Cursor Rules y las capacidades nativas de AI en el editor.',
    steps: [
      { label: 'Setup & Rules', detail: 'Configurar `.cursorrules` con las convenciones del proyecto.' },
      { label: 'Composer Workflow', detail: 'Usar Composer para tareas multi-archivo. Describe el objetivo completo.' },
      { label: 'Context Injection', detail: 'Usar @-mentions para dar contexto preciso: @file, @docs, @web.' },
      { label: 'Review & Iterate', detail: 'Revisar siempre el diff antes de aceptar. Iterar con feedback preciso.' },
    ],
    problems: ['Velocidad de desarrollo limitada', 'Inconsistencias de estilo entre archivos'],
    benefits: ['3-10x velocidad de desarrollo', 'Consistencia de código garantizada por rules'],
    tools: ['Cursor', 'VS Code', 'Claude', 'Gemini'],
    results: 'Features complejas implementadas en horas. Base de código consistente.',
    metrics: 'Líneas de código generadas por hora. Ratio de aceptación de sugerencias.',
    promptVars: ['nombre_proyecto', 'stack_tecnologico', 'convenciones'],
    prompt: `Actúa como senior engineer especializado en [stack_tecnologico].\n\nProyecto: **[nombre_proyecto]**\nConvenciones: **[convenciones]**\n\nGenera el archivo .cursorrules completo.`,
    vibeScore: 10,
    isDraft: false
  },
  {
    id: 'brand-voice-guide',
    title: 'Brand Voice Guide',
    category: '{"workArea":"diseño","contentType":"metodologia","targetResult":"crear_marca"}',
    description: 'Framework para definir la personalidad lingüística de una marca y su aplicación en interfaces conversacionales y comunicación digital.',
    steps: [
      { label: 'Audit de Voz', detail: 'Recopilar ejemplos de comunicación existente y mapear atributos de personalidad.' },
      { label: 'Arquetipos', detail: 'Usar los 12 arquetipos de Jung para posicionar la marca.' },
      { label: 'Vocabulary Chart', detail: 'Crear el glosario de palabras permitidas y prohibidas por canal.' },
      { label: 'Apply to Touchpoints', detail: 'Implementar en: UI copy, emails, redes sociales y AI/chatbot.' },
    ],
    problems: ['Comunicación inconsistente entre canales', 'Copy genérico sin personalidad'],
    benefits: ['Reconocimiento de marca instantáneo', 'Velocidad de producción de contenido'],
    tools: ['Notion', 'Figma', 'ChatGPT'],
    results: 'Manual de voz de marca con ejemplos concretos por canal.',
    metrics: 'Coherencia de tono (auditoría mensual). Tiempo de aprobación de copy.',
    promptVars: ['nombre_marca', 'sector', 'arquetipo_jungiano'],
    prompt: `Actúa como estratega de marca y copywriter senior.\n\nMarca: **[nombre_marca]**\nSector: **[sector]**\nArquetipo: **[arquetipo_jungiano]**\n\nGenera un Brand Voice Guide completo.`,
    vibeScore: 7,
    isDraft: false
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    category: '{"workArea":"codigo","contentType":"herramienta","targetResult":"no_parezca_ai"}',
    description: 'Arte y ciencia de diseñar instrucciones precisas para LLMs que maximizan la calidad y consistencia de las respuestas generadas.',
    steps: [
      { label: 'Define Objective', detail: 'Especificar el output deseado con ejemplos concretos.' },
      { label: 'Chain of Thought', detail: 'Pedir al modelo que razone paso a paso.' },
      { label: 'Few-Shot Examples', detail: 'Proveer 2-3 ejemplos del formato de respuesta esperado.' },
      { label: 'Test & Iterate', detail: 'Probar con 5+ casos. Documentar fallos y refinar.' },
    ],
    problems: ['Respuestas de AI inconsistentes', 'Outputs que no siguen el formato requerido'],
    benefits: ['Outputs predecibles de alta calidad', 'Templates reutilizables por el equipo'],
    tools: ['Claude', 'GPT-4', 'Gemini', 'LangChain'],
    results: 'Library de prompts validados. Reducción de iteraciones manuales en 60%.',
    metrics: 'Tasa de aceptación del primer output (target: 70%).',
    promptVars: ['tarea_objetivo', 'formato_output', 'ejemplo_ideal'],
    prompt: `Actúa como Prompt Engineer experto en LLMs.\n\nTarea: **[tarea_objetivo]**\nFormato: **[formato_output]**\nEjemplo ideal: **[ejemplo_ideal]**\n\nDiseña el prompt perfecto.`,
    vibeScore: 9,
    isDraft: false
  }
];

window.Glosaurio.SEED_ARTICLES = [
  {
    id: 'egipto-magico',
    title: 'Egipto Mágico: El Legado de los Faraones',
    tag: 'Destino Destacado',
    excerpt: 'Acompáñame a descubrir por qué la tierra de los faraones sigue siendo uno de los rincones más fascinantes y transformadores del planeta.',
    author: 'Jessica Lagos',
    authorRole: 'Operadora para Sueño Travel Chile • Especialista en Egipto',
    authorAvatar: 'Imagenes/JessicaLagos.webp',
    headerImage: 'Imagenes/Egipto3.webp',
    content: `<p>
        Egipto no es simplemente un destino de viaje; es un encuentro directo con los cimientos de la historia humana. Para mí, tras visitarlo año tras año durante casi una década, se ha convertido en mi segundo hogar. En este post quiero compartir contigo un poco de esa fascinación que hace que cada viajero regrese con el alma encendida.
    </p>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">El Misterio en las Arenas de Giza</h3>
    <p>
        Ninguna fotografía te prepara para el momento en que contemplas las Pirámides de Giza por primera vez. Levantándose con orgullo contra el horizonte desértico, la Gran Pirámide es la única de las Siete Maravillas del Mundo Antiguo que aún permanece en pie. Su construcción sigue albergando enigmas que desafían la lógica moderna y pasear entre ellas al amanecer es una experiencia que redefine tu perspectiva del tiempo.
    </p>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">Luxor y el Valle de los Reyes</h3>
    <p>
        Cruzando el río Nilo, nos adentramos en la antigua Tebas, hoy conocida como Luxor. Aquí se concentra la mayor densidad de monumentos del mundo. Caminar por las colosales salas hipóstilas del Templo de Karnak, con sus imponentes columnas talladas en bajorrelieve, te hace sentir el verdadero peso de la devoción y el poder faraónico. Y al cruzar a la orilla occidental, el Valle de los Reyes resguarda en sus profundidades las tumbas policromadas de los gobernantes del Imperio Nuevo, cuyos colores y detalles siguen tan vivos hoy como hace tres mil años.
    </p>
    
    <blockquote class="border-l-4 border-secondary pl-6 my-8 italic text-lg text-primary font-medium">
        "Navegar el Nilo en una Dahabiya tradicional es como deslizarse silenciosamente a través de un lienzo vivo de palmeras, templos antiguos y puestas de sol eternas."
    </blockquote>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">El Nilo: El Alma de Egipto</h3>
    <p>
        El verdadero ritmo de Egipto se comprende desde sus aguas. Recomiendo siempre huir de los grandes cruceros masificados y optar por una Dahabiya, la embarcación tradicional a vela. Esta experiencia nos permite detenernos en pequeños pueblos ribereños, visitar templos menos conocidos como Silsila y disfrutar de la hospitalidad nubia más auténtica sin prisas, sintiendo la brisa que ha guiado a navegantes desde los albores de la civilización.
    </p>
    
    <p>
        Planificar un viaje aquí requiere delicadeza y conocimiento local para evitar las trampas turísticas y capturar la verdadera esencia del destino. Si estás listo para dejarte cautivar por la magia de Egipto, estaré encantada de guiarte y diseñar un itinerario a tu medida.
    </p>`,
    createdAt: new Date().toISOString()
  },
  {
    id: 'turquia',
    title: 'Turquía: Un Puente de Culturas y Colores',
    tag: 'Inspiración',
    excerpt: 'Desde el bullicio de los bazares de Estambul hasta los valles lunares de Capadocia. Un viaje visual y sensorial a través de tierras de leyendas.',
    author: 'Jessica Lagos',
    authorRole: 'Operadora para Sueño Travel Chile • Especialista en Destinos Clásicos',
    authorAvatar: 'Imagenes/JessicaLagos.webp',
    headerImage: 'Imagenes/turquia-mar-cerdeira.webp',
    content: `<p>
        Turquía es un destino de contrastes deslumbrantes. Situado físicamente entre Europa y Asia, no es solo un puente geográfico, sino también un punto de encuentro donde Oriente y Occidente se fusionan en la arquitectura, la gastronomía y las tradiciones cotidianas. En cada uno de mis viajes, Turquía me ha sorprendido con su vitalidad y hospitalidad sin límites.
    </p>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">Estambul: La Joya del Bósforo</h3>
    <p>
        Ningún viaje a Turquía está completo sin perderse en las calles de Estambul. Contemplar la silueta de la Mezquita Azul y Santa Sofía recortadas contra el atardecer es simplemente inolvidable. Cruzar el Estrecho del Bósforo en un transbordador público, oliendo el aroma de las castañas asadas y escuchando el llamado a la oración, te envuelve en una atmósfera de magia pura. Y para los amantes de las compras, el Gran Bazar y el Bazar de las Especias son un laberinto de colores, aromas a té de manzana y regateos amistosos que despiertan todos los sentidos.
    </p>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">Capadocia: Un Sueño Geológico</h3>
    <p>
        Si hay un lugar que parece sacado de un cuento de hadas, es Capadocia. Sus famosas "chimeneas de hadas", formadas por la erosión del viento y el agua sobre la roca volcánica suave, crean un paisaje verdaderamente lunar. Ver el amanecer suspendido en un globo aerostático junto a cientos de otros globos pintando el cielo de colores pastel es una experiencia que te quita el aliento. Recomiendo siempre alojarse en un hotel cueva tradicional restaurado para vivir la experiencia al máximo.
    </p>
    
    <blockquote class="border-l-4 border-secondary pl-6 my-8 italic text-lg text-primary font-medium">
        "En Turquía, cada taza de té turco (çay) o café es una invitación a la conversación, al descanso y a conectar de verdad con la calidez de su gente."
    </blockquote>
    
    <h3 class="text-2xl font-bold text-primary font-display-lg mt-8 mb-4">Éfeso: El Esplendor del Pasado</h3>
    <p>
        Cerca de la costa egea se alza Éfeso, una de las ciudades grecorromanas mejor conservadas del Mediterráneo. Al caminar por sus antiguas calzadas de mármol y contemplar la fachada reconstruida de la magnífica Biblioteca de Celso, uno puede casi escuchar el eco de los filósofos y senadores romanos que alguna vez la habitaron. Es un testimonio majestuoso del paso del tiempo y la historia viva.
    </p>
    
    <p>
        Turquía es un destino seguro, vibrante y lleno de historias listas para ser descubiertas. Ya sea que busques el lujo de un resort en el mar Egeo o la aventura en los valles de Capadocia, puedo asesorarte para crear el viaje perfecto que combine confort y descubrimiento real.
    </p>`,
    createdAt: new Date().toISOString()
  },
  {
    id: 'viajar-en-grupo',
    slug: 'viajar-en-grupo',
    title: 'Descubre el mundo en buena compañía',
    tag: 'Viajes Grupales',
    excerpt: 'Viajar en grupo es mucho más que compartir un itinerario. Es crear amistades, descubrir nuevas culturas y vivir momentos que se transforman en recuerdos para toda la vida.',
    author: 'Jessica Lagos',
    authorRole: 'Operadora para Sueño Travel Chile • Coordinadora de Grupos Acompañados',
    authorAvatar: 'Imagenes/JessicaLagos.webp',
    headerImage: 'Imagenes/ParejaEgipto.webp',
    content: `<p>
        Mi pasión por conocer el mundo me ha llevado a recorrer numerosos países de forma independiente. Cada experiencia me ha permitido descubrir lugares auténticos, entender cada destino en profundidad y aprender qué hace que un viaje sea realmente inolvidable.
    </p>
    
    <p>
        Egipto ocupa un lugar muy especial en mi vida. Desde hace más de nueve años viajo allí cada año y se ha convertido en mi segundo hogar. Además, en cada aventura incorporo un nuevo destino, enriqueciendo constantemente mi experiencia para ofrecer viajes cada vez más completos y especiales.
    </p>
    
    <p>
        Hoy quiero compartir todo ese conocimiento contigo a través de viajes grupales acompañados, donde no solo visitarás los lugares más emblemáticos de Egipto, Jordania, Grecia y Turquía, sino que vivirás cada destino con la tranquilidad de estar acompañado por alguien que lo conoce de primera mano.
    </p>
    
    <blockquote class="border-l-4 border-secondary pl-6 my-8 italic text-lg text-primary font-medium">
        "Porque los mejores viajes no solo se recuerdan por los lugares que visitamos, sino también por las personas con las que los vivimos."
    </blockquote>
    
    <p>
        Cada grupo está cuidadosamente organizado para que solo tengas que disfrutar. Desde el momento en que decides viajar, cuentas con mi asesoría y acompañamiento. Durante el recorrido estaré contigo, coordinando cada detalle, resolviendo cualquier inquietud y compartiendo recomendaciones y experiencias que solo se adquieren después de haber recorrido estos lugares una y otra vez.
    </p>
    
    <p>
        Mi objetivo es que viajes con la confianza de sentirte acompañado en todo momento, compartiendo esta experiencia con personas que, como tú, sueñan con descubrir el mundo.
    </p>
    
    <p>
        Te invito a formar parte de mi próximo grupo y descubrir destinos fascinantes con la tranquilidad, el respaldo y la experiencia de viajar junto a alguien que conoce el camino.
    </p>`,
    createdAt: new Date().toISOString()
  }
];

// ─────────────────────────────────────────────────────────────
//  LOCALSTORAGE ADAPTER (fallback offline)
// ─────────────────────────────────────────────────────────────
window.Glosaurio.LocalStorageAdapter = class LocalStorageAdapter {
  constructor() {
    this.provider = 'localStorage';
  }

  _getKey(collection) {
    return `glosaurio_${collection}`;
  }

  _ensureSeed(collection) {
    const key = this._getKey(collection);
    if (!localStorage.getItem(key)) {
      if (collection === 'terms') {
        localStorage.setItem(key, JSON.stringify(window.Glosaurio.SEED_TERMS));
      } else {
        localStorage.setItem(key, JSON.stringify([]));
      }
    }
  }

  _read(collection) {
    this._ensureSeed(collection);
    try {
      return JSON.parse(localStorage.getItem(this._getKey(collection))) || [];
    } catch { return []; }
  }

  _write(collection, items) {
    localStorage.setItem(this._getKey(collection), JSON.stringify(items));
  }

  // ── Generic Dynamic Methods ───────────────────────────────
  async getItems(collection, filters = {}) {
    let items = this._read(collection);
    if (filters.published) items = items.filter(t => !t.isDraft);
    if (filters.category)  items = items.filter(t => t.category === filters.category);
    return items;
  }

  async getItem(collection, id) {
    return this._read(collection).find(t => t.id === id) || null;
  }

  async createItem(collection, data) {
    const items = this._read(collection);
    const newItem = { ...data, id: data.id || `${collection}-${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    items.unshift(newItem);
    this._write(collection, items);
    return newItem;
  }

  async updateItem(collection, id, data) {
    const items = this._read(collection);
    const idx = items.findIndex(t => t.id === id);
    if (idx === -1) throw new Error(`Item ${id} not found in ${collection}`);
    items[idx] = { ...items[idx], ...data, updatedAt: new Date().toISOString() };
    this._write(collection, items);
    return items[idx];
  }

  async deleteItem(collection, id) {
    const items = this._read(collection).filter(t => t.id !== id);
    this._write(collection, items);
  }

  async getDbConfig() {
    try {
      const config = localStorage.getItem('glosaurio_datasource_config');
      if (!config) return null;
      const parsed = JSON.parse(config);
      return {
        activeModules: parsed.activeModules,
        taxonomies: parsed.taxonomies,
        branding: parsed.branding
      };
    } catch { return null; }
  }

  async saveDbConfig(config) {
    localStorage.setItem('glosaurio_datasource_config', JSON.stringify(config));
    return true;
  }

  // ── Backward Compatible Specific Methods ──────────────────
  async getTerms(filters = {}) {
    return this.getItems('terms', filters);
  }

  async getTerm(id) {
    return this.getItem('terms', id);
  }

  async createTerm(data) {
    return this.createItem('terms', data);
  }

  async updateTerm(id, data) {
    return this.updateItem('terms', id, data);
  }

  async deleteTerm(id) {
    return this.deleteItem('terms', id);
  }

  async seedTerms(terms) {
    this._write('terms', terms);
    return terms;
  }

  async testConnection(collection = 'terms') {
    return { ok: true, message: `LocalStorage disponible ✓ (colección: ${collection})` };
  }
};
