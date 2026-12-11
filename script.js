/* ==========================================================================
   MERCADO VIVO — LÓGICA INTERACTIVA (JAVASCRIPT PURO)
   Garantiza navegación entre los 3 segmentos y funcionamiento de todos los botones
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --------------------------------------------------------------------------
  // 1. DATOS SIMULADOS EN ESPAÑOL
  // --------------------------------------------------------------------------
  const MERCADOS = [
    {
      id: 1,
      nombre: "Mercado San Miguel",
      ubicacion: "cerca",
      distanciaTexto: "650 m (8 min a pie)",
      horarioTipo: ["abierto", "manana", "tarde"],
      horarioTexto: "6:30 am – 8:00 pm",
      abiertoAhora: true,
      estadoTexto: "Abierto ahora",
      presupuesto: "economico",
      presupuestoTexto: "Económico (S/ 20 - S/ 50)",
      puestos: "42 puestos activos (frutas, verduras, carnes, abarrotes)",
      normas: "Acepta efectivo y Yape · Estacionamiento bici · Trae envases retornables · Mascotas con correa."
    },
    {
      id: 2,
      nombre: "Feria Dominical de Productores",
      ubicacion: "media",
      distanciaTexto: "1.8 km (15 min)",
      horarioTipo: ["abierto", "manana"],
      horarioTexto: "7:00 am – 2:00 pm",
      abiertoAhora: true,
      estadoTexto: "Abierto ahora",
      presupuesto: "medio",
      presupuestoTexto: "Medio (S/ 50 - S/ 100)",
      puestos: "28 productores directos (orgánicos, quesos artesanales, miel)",
      normas: "Efectivo, tarjeta y billeteras digitales · Pet-friendly · Descuento por envases retornables."
    },
    {
      id: 3,
      nombre: "Mercado Central del Valle",
      ubicacion: "cerca",
      distanciaTexto: "900 m (10 min a pie)",
      horarioTipo: ["tarde"],
      horarioTexto: "8:00 am – 6:30 pm",
      abiertoAhora: false,
      estadoTexto: "Por cerrar pronto",
      presupuesto: "economico",
      presupuestoTexto: "Económico (S/ 20 - S/ 50)",
      puestos: "55 puestos (pescadería, tubérculos, frutas de estación)",
      normas: "Solo efectivo y Yape · Estacionamiento público cercano · No se permiten mascotas en pasillos."
    },
    {
      id: 4,
      nombre: "Bioferia Parque Verde",
      ubicacion: "lejos",
      distanciaTexto: "3.4 km (22 min)",
      horarioTipo: ["abierto", "manana", "tarde"],
      horarioTexto: "8:00 am – 7:00 pm",
      abiertoAhora: true,
      estadoTexto: "Abierto ahora",
      presupuesto: "amplio",
      presupuestoTexto: "Amplio (Más de S/ 100)",
      puestos: "34 puestos gourmet y ecológicos (pan masa madre, café, lácteos)",
      normas: "Todos los medios de pago · Estacionamiento gratis · Mascotas bienvenidas con correa."
    }
  ];

  const PRODUCTOS = [
    { id: "p1", nombre: "Palta Hass (1 kg)", categoria: "Frutas", temporada: true, gusto: "saludable", precio: 9.50, emoji: "🥑", actualizado: "Hoy, 9:00 am" },
    { id: "p2", nombre: "Tomate Italiano (1 kg)", categoria: "Verduras", temporada: true, gusto: "ahorro", precio: 4.20, emoji: "🍅", actualizado: "Hoy, 9:00 am" },
    { id: "p3", nombre: "Mandarina Dulce (1 kg)", categoria: "Frutas", temporada: true, gusto: "ahorro", precio: 4.80, emoji: "🍊", actualizado: "Hoy, 9:15 am" },
    { id: "p4", nombre: "Brócoli Fresco (unidad)", categoria: "Verduras", temporada: true, gusto: "saludable", precio: 3.50, emoji: "🥦", actualizado: "Hoy, 8:45 am" },
    { id: "p5", nombre: "Pechuga de Pollo (1 kg)", categoria: "Carnes", temporada: false, gusto: "proteina", precio: 16.50, emoji: "🍗", actualizado: "Hoy, 9:30 am" },
    { id: "p6", nombre: "Queso Fresco Serrano (500 g)", categoria: "Lácteos", temporada: true, gusto: "proteina", precio: 14.00, emoji: "🧀", actualizado: "Hoy, 8:30 am" },
    { id: "p7", nombre: "Fresa de Huaral (500 g)", categoria: "Frutas", temporada: true, gusto: "saludable", precio: 7.50, emoji: "🍓", actualizado: "Hoy, 9:10 am" },
    { id: "p8", nombre: "Papa Amarilla (1 kg)", categoria: "Verduras", temporada: false, gusto: "ahorro", precio: 5.50, emoji: "🥔", actualizado: "Hoy, 8:50 am" }
  ];

  const state = {
    aiMarketIndex: 0,
    categoriaActiva: "todos",
    listaCompras: [],
    descartadosIA: new Set(),
    asistencia: {
      paso: 1,
      productoId: null,
      cantidad: 1,
      confirmandoEnvio: false
    }
  };

  // --------------------------------------------------------------------------
  // 2. FEEDBACK GLOBAL (TOAST)
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(mensaje) {
    const toast = document.getElementById("toast-region");
    if (!toast) return;
    toast.textContent = mensaje;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // 3. NAVEGACIÓN ENTRE LOS 3 SEGMENTOS (CON DELEGACIÓN SEGURA)
  // --------------------------------------------------------------------------
  function cambiarSegmento(targetId) {
    const navTabs = document.querySelectorAll(".nav-tab");
    const views = document.querySelectorAll(".segment-view");

    navTabs.forEach((tab) => {
      const activo = tab.dataset.target === targetId;
      tab.classList.toggle("is-active", activo);
      tab.setAttribute("aria-selected", String(activo));
    });

    views.forEach((view) => {
      const mostrar = view.id === targetId;
      view.classList.toggle("is-active", mostrar);
      view.hidden = !mostrar;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".nav-tab");
    if (tab && tab.dataset.target) {
      cambiarSegmento(tab.dataset.target);
    }
  });

  // --------------------------------------------------------------------------
  // 4. INTERFAZ 1: PLANIFICADORES
  // --------------------------------------------------------------------------
  const formBuscarMercados = document.getElementById("form-buscar-mercados");
  const inputBuscarMercado = document.getElementById("buscar-mercado-input");
  const filtroUbicacion = document.getElementById("filtro-ubicacion");
  const filtroHorario = document.getElementById("filtro-horario");
  const filtroPresupuesto = document.getElementById("filtro-presupuesto");
  const listaMercadosEl = document.getElementById("lista-mercados");
  const contadorMercadosEl = document.getElementById("contador-mercados");

  function renderMercados(lista) {
    contadorMercadosEl.textContent =
      lista.length === 1
        ? "Mostrando 1 mercado disponible"
        : `Mostrando ${lista.length} mercados disponibles`;

    if (lista.length === 0) {
      listaMercadosEl.innerHTML = `
        <div class="panel">
          <p>No encontramos mercados con esos filtros. Usa "Limpiar filtros" para ver todas las opciones.</p>
        </div>`;
      return;
    }

    listaMercadosEl.innerHTML = lista
      .map(
        (m) => `
        <article class="market-card">
          <div class="market-info">
            <div class="market-top">
              <h3>${m.nombre}</h3>
              <span class="status-pill ${m.abiertoAhora ? "status-open" : "status-soon"}">
                ${m.abiertoAhora ? "● " : "◐ "}${m.estadoTexto}
              </span>
            </div>
            <ul class="market-meta">
              <li><strong>📍 Distancia:</strong> ${m.distanciaTexto}</li>
              <li><strong>🕒 Horario:</strong> ${m.horarioTexto}</li>
              <li><strong>💰 Presupuesto:</strong> ${m.presupuestoTexto}</li>
              <li><strong>🏪 Puestos:</strong> ${m.puestos}</li>
            </ul>
          </div>

          <div class="market-actions">
            <button type="button" class="btn btn-accent btn-sm" data-planificar="${m.id}">
              ✔ Planificar visita
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-toggle-detalle="${m.id}" aria-expanded="false">
              Ver normas y pagos
            </button>
          </div>

          <div class="market-details" id="detalles-${m.id}" hidden>
            <strong>Normas y facilidades:</strong> ${m.normas}
          </div>
        </article>`
      )
      .join("");
  }

  function aplicarFiltrosMercados() {
    const texto = inputBuscarMercado.value.trim().toLowerCase();
    const ubi = filtroUbicacion.value;
    const hor = filtroHorario.value;
    const pre = filtroPresupuesto.value;

    const filtrados = MERCADOS.filter((m) => {
      const coincideTexto =
        !texto ||
        m.nombre.toLowerCase().includes(texto) ||
        m.puestos.toLowerCase().includes(texto);
      const coincideUbi = ubi === "todas" || m.ubicacion === ubi;
      const coincideHor = hor === "todos" || m.horarioTipo.includes(hor);
      const coincidePre = pre === "todos" || m.presupuesto === pre;
      return coincideTexto && coincideUbi && coincideHor && coincidePre;
    });

    renderMercados(filtrados);
  }

  formBuscarMercados.addEventListener("submit", (e) => {
    e.preventDefault();
    aplicarFiltrosMercados();
    showToast("Resultados de mercados actualizados.");
  });

  [filtroUbicacion, filtroHorario, filtroPresupuesto].forEach((el) =>
    el.addEventListener("change", aplicarFiltrosMercados)
  );

  document.getElementById("btn-abierto-ahora").addEventListener("click", () => {
    filtroHorario.value = "abierto";
    aplicarFiltrosMercados();
    showToast("Mostrando solo mercados abiertos ahora.");
  });

  document.getElementById("btn-limpiar-filtros-m").addEventListener("click", () => {
    inputBuscarMercado.value = "";
    filtroUbicacion.value = "todas";
    filtroHorario.value = "todos";
    filtroPresupuesto.value = "todos";
    renderMercados(MERCADOS);
    showToast("Filtros restablecidos.");
  });

  listaMercadosEl.addEventListener("click", (e) => {
    const btnDetalle = e.target.closest("[data-toggle-detalle]");
    if (btnDetalle) {
      const id = btnDetalle.dataset.toggleDetalle;
      const box = document.getElementById(`detalles-${id}`);
      const abierto = !box.hidden;
      box.hidden = abierto;
      btnDetalle.setAttribute("aria-expanded", String(!abierto));
      btnDetalle.textContent = abierto ? "Ver normas y pagos" : "Ocultar detalles";
    }

    const btnPlan = e.target.closest("[data-planificar]");
    if (btnPlan) {
      const mercado = MERCADOS.find((m) => m.id === Number(btnPlan.dataset.planificar));
      if (mercado) {
        const aviso = mercado.abiertoAhora
          ? `✔ Visita planificada a ${mercado.nombre} (${mercado.horarioTexto}).`
          : `⚠️ Atención: ${mercado.nombre} cierra pronto (${mercado.horarioTexto}). Visita guardada.`;
        showToast(aviso);
      }
    }
  });

  // IA Planificadores
  const aiPlanBox = document.getElementById("ai-planificadores-box");
  const aiPlanText = document.getElementById("ai-planificadores-text");
  const aiPlanWhy = document.getElementById("ai-planificadores-why");

  function actualizarSugerenciaMercadoIA() {
    const sugerido = MERCADOS[state.aiMarketIndex % MERCADOS.length];
    aiPlanBox.hidden = false;
    aiPlanText.innerHTML = `Según distancia, horario y presupuesto, te recomendamos <strong>${sugerido.nombre}</strong> (${sugerido.distanciaTexto}, ${sugerido.estadoTexto.toLowerCase()}, ${sugerido.presupuestoTexto.toLowerCase()}).`;
  }

  document.getElementById("btn-ia-mercados").addEventListener("click", () => {
    actualizarSugerenciaMercadoIA();
    showToast("Recomendación IA generada. Tú decides si aplicarla.");
  });

  document.getElementById("btn-why-ia-m").addEventListener("click", () => {
    aiPlanWhy.hidden = !aiPlanWhy.hidden;
  });

  document.getElementById("btn-aceptar-ia-m").addEventListener("click", () => {
    const sugerido = MERCADOS[state.aiMarketIndex % MERCADOS.length];
    inputBuscarMercado.value = sugerido.nombre;
    filtroUbicacion.value = "todas";
    filtroHorario.value = "todos";
    filtroPresupuesto.value = "todos";
    aplicarFiltrosMercados();
    showToast(`✔ Sugerencia aceptada: ${sugerido.nombre}.`);
  });

  document.getElementById("btn-otra-ia-m").addEventListener("click", () => {
    state.aiMarketIndex = (state.aiMarketIndex + 1) % MERCADOS.length;
    actualizarSugerenciaMercadoIA();
  });

  document.getElementById("btn-rechazar-ia-m").addEventListener("click", () => {
    aiPlanBox.hidden = true;
    showToast("Sugerencia IA ocultada. Puedes buscar manualmente cuando quieras.");
  });

  // --------------------------------------------------------------------------
  // 5. INTERFAZ 2: EXPLORADORES
  // --------------------------------------------------------------------------
  const catalogoEl = document.getElementById("catalogo-productos");
  const listaComprasEl = document.getElementById("lista-compras-items");
  const listaTotalEl = document.getElementById("lista-total");
  const listaBadgeEl = document.getElementById("lista-cantidad-badge");
  const iaGustoSelect = document.getElementById("ia-gusto");
  const iaPresupuestoRange = document.getElementById("ia-presupuesto-e");
  const iaPresupuestoVal = document.getElementById("ia-presupuesto-val");
  const aiExplGrid = document.getElementById("ai-exploradores-grid");

  function renderCatalogo() {
    const filtrados = PRODUCTOS.filter((p) => {
      if (state.categoriaActiva === "todos") return true;
      if (state.categoriaActiva === "Temporada") return p.temporada;
      return p.categoria === state.categoriaActiva;
    });

    catalogoEl.innerHTML = filtrados
      .map(
        (p) => `
        <article class="product-card">
          <div class="product-visual" role="img" aria-label="${p.nombre}">${p.emoji}</div>
          <div class="product-body">
            <span class="product-cat">${p.categoria}${p.temporada ? " · Temporada" : ""}</span>
            <h4 class="product-name">${p.nombre}</h4>
            <div class="product-price">S/ ${p.precio.toFixed(2)}</div>
            <span class="product-updated">Actualizado: ${p.actualizado}</span>
          </div>
          <button type="button" class="btn btn-accent btn-sm" data-add-prod="${p.id}">
            + Agregar
          </button>
        </article>`
      )
      .join("");
  }

  function renderListaCompras() {
    const totalItems = state.listaCompras.reduce((acc, item) => acc + item.cantidad, 0);
    const totalMonto = state.listaCompras.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

    listaBadgeEl.textContent = totalItems === 1 ? "1 ítem" : `${totalItems} ítems`;
    listaTotalEl.textContent = `S/ ${totalMonto.toFixed(2)}`;

    if (state.listaCompras.length === 0) {
      listaComprasEl.innerHTML = `<li class="empty-msg">Tu lista está vacía. Selecciona productos del catálogo o de las sugerencias IA.</li>`;
      return;
    }

    listaComprasEl.innerHTML = state.listaCompras
      .map(
        (item) => `
        <li class="shopping-item">
          <div class="shopping-item-info">
            <strong>${item.emoji} ${item.nombre}</strong>
            <span>S/ ${(item.precio * item.cantidad).toFixed(2)} (${item.cantidad} u.)</span>
          </div>
          <div class="shopping-item-actions">
            <button type="button" class="btn-mini" data-dec-item="${item.id}" aria-label="Quitar uno de ${item.nombre}">−</button>
            <button type="button" class="btn-mini" data-inc-item="${item.id}" aria-label="Agregar uno de ${item.nombre}">+</button>
            <button type="button" class="btn-mini btn-mini-del" data-del-item="${item.id}" aria-label="Eliminar ${item.nombre}">✕</button>
          </div>
        </li>`
      )
      .join("");
  }

  function agregarALista(prodId) {
    const prod = PRODUCTOS.find((p) => p.id === prodId);
    if (!prod) return;
    const existente = state.listaCompras.find((i) => i.id === prodId);
    if (existente) {
      existente.cantidad += 1;
    } else {
      state.listaCompras.push({ ...prod, cantidad: 1 });
    }
    renderListaCompras();
    showToast(`✔ "${prod.nombre}" agregado a tu lista.`);
  }

  document.querySelectorAll(".category-bar .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".category-bar .chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      state.categoriaActiva = chip.dataset.cat;
      renderCatalogo();
    });
  });

  catalogoEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-prod]");
    if (btn) agregarALista(btn.dataset.addProd);
  });

  listaComprasEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc-item]");
    const dec = e.target.closest("[data-dec-item]");
    const del = e.target.closest("[data-del-item]");

    if (inc) {
      const item = state.listaCompras.find((i) => i.id === inc.dataset.incItem);
      if (item) item.cantidad += 1;
      renderListaCompras();
    } else if (dec) {
      const item = state.listaCompras.find((i) => i.id === dec.dataset.decItem);
      if (item) {
        item.cantidad -= 1;
        if (item.cantidad <= 0) {
          state.listaCompras = state.listaCompras.filter((i) => i.id !== item.id);
        }
      }
      renderListaCompras();
    } else if (del) {
      state.listaCompras = state.listaCompras.filter((i) => i.id !== del.dataset.delItem);
      renderListaCompras();
      showToast("Producto eliminado de tu lista.");
    }
  });

  document.getElementById("btn-confirmar-lista").addEventListener("click", () => {
    if (state.listaCompras.length === 0) {
      showToast("⚠️ Agrega al menos un producto antes de guardar tu lista.");
      return;
    }
    showToast(`✔ Lista guardada (${listaTotalEl.textContent}). ¡Lista para tu visita!`);
  });

  document.getElementById("btn-vaciar-lista").addEventListener("click", () => {
    if (state.listaCompras.length === 0) return;
    state.listaCompras = [];
    renderListaCompras();
    showToast("Lista vaciada.");
  });

  function renderRecomendacionesIA() {
    const gusto = iaGustoSelect.value;
    const maxPresupuesto = Number(iaPresupuestoRange.value);
    iaPresupuestoVal.textContent = `S/ ${maxPresupuesto}`;

    let recs = PRODUCTOS.filter(
      (p) => p.temporada && p.precio <= maxPresupuesto && !state.descartadosIA.has(p.id)
    );
    recs.sort((a, b) => (b.gusto === gusto ? 1 : 0) - (a.gusto === gusto ? 1 : 0));
    recs = recs.slice(0, 3);

    if (recs.length === 0) {
      aiExplGrid.innerHTML = `
        <div class="ai-rec-item">
          <p>No quedan sugerencias con estos filtros.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-ia-e">Restaurar sugerencias</button>
        </div>`;
      return;
    }

    aiExplGrid.innerHTML = recs
      .map(
        (p) => `
        <div class="ai-rec-item">
          <h4>${p.emoji} ${p.nombre}</h4>
          <p><strong>S/ ${p.precio.toFixed(2)}</strong> · De temporada</p>
          <div class="ai-controls">
            <button type="button" class="btn btn-accent btn-sm" data-ia-add="${p.id}">+ Agregar</button>
            <button type="button" class="btn btn-ghost btn-sm" data-ia-dismiss="${p.id}">Descartar</button>
          </div>
        </div>`
      )
      .join("");
  }

  iaGustoSelect.addEventListener("change", renderRecomendacionesIA);
  iaPresupuestoRange.addEventListener("input", renderRecomendacionesIA);

  document.getElementById("btn-why-ia-e").addEventListener("click", () => {
    const why = document.getElementById("ai-exploradores-why");
    why.hidden = !why.hidden;
  });

  aiExplGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-ia-add]");
    if (addBtn) agregarALista(addBtn.dataset.iaAdd);

    const disBtn = e.target.closest("[data-ia-dismiss]");
    if (disBtn) {
      state.descartadosIA.add(disBtn.dataset.iaDismiss);
      renderRecomendacionesIA();
      showToast("Sugerencia descartada.");
    }

    if (e.target.id === "btn-reset-ia-e") {
      state.descartadosIA.clear();
      renderRecomendacionesIA();
    }
  });

  // --------------------------------------------------------------------------
  // 6. INTERFAZ 3: ASISTENCIA DIGITAL
  // --------------------------------------------------------------------------
  const PRODUCTOS_ASISTIDOS = PRODUCTOS.slice(0, 4);
  const productosAsistidosEl = document.getElementById("productos-asistidos");
  const asistenteMensajeEl = document.getElementById("asistente-mensaje");
  const asistenciaFeedbackEl = document.getElementById("asistencia-feedback");
  const btnPasoAnterior = document.getElementById("btn-paso-anterior");
  const btnPasoSiguiente = document.getElementById("btn-paso-siguiente");
  const confirmacionFinalBox = document.getElementById("confirmacion-final-box");

  const INSTRUCCIONES_ASISTENTE = {
    1: '<strong>Paso 1 de 3:</strong> Toca el botón rojo <em>"Elegir este producto"</em> en el alimento que quieras comprar hoy.',
    2: '<strong>Paso 2 de 3:</strong> Usa los botones grandes <em>"+ Agregar 1"</em> o <em>"− Quitar 1"</em> para elegir cuántos kilos o unidades necesitas.',
    3: '<strong>Paso 3 de 3:</strong> Revisa que tu producto y cantidad sean correctos. Si todo está bien, toca <em>"Confirmar pedido"</em>.'
  };

  function mostrarFeedbackAsistencia(texto) {
    asistenciaFeedbackEl.textContent = texto;
    asistenciaFeedbackEl.hidden = false;
  }

  function renderProductosAsistidos() {
    productosAsistidosEl.innerHTML = PRODUCTOS_ASISTIDOS.map((p) => {
      const seleccionado = state.asistencia.productoId === p.id;
      return `
        <article class="assisted-product-card ${seleccionado ? "is-selected" : ""}">
          <div class="assisted-emoji" aria-hidden="true">${p.emoji}</div>
          <h4>${p.nombre}</h4>
          <div class="assisted-price">S/ ${p.precio.toFixed(2)}</div>
          <button
            type="button"
            class="btn ${seleccionado ? "btn-secondary" : "btn-accent"} btn-large btn-full"
            data-select-asist="${p.id}"
          >
            ${seleccionado ? "✔ Elegido" : "Elegir este producto"}
          </button>
        </article>`;
    }).join("");
  }

  function actualizarVistaAsistencia() {
    const { paso, productoId, cantidad } = state.asistencia;
    const producto = PRODUCTOS_ASISTIDOS.find((p) => p.id === productoId);

    [1, 2, 3].forEach((n) => {
      document.getElementById(`paso-${n}`).hidden = n !== paso;
      const stepItem = document.getElementById(`stepper-${n}`);
      stepItem.classList.toggle("is-current", n === paso);
      stepItem.classList.toggle("is-done", n < paso);
    });

    asistenteMensajeEl.innerHTML = INSTRUCCIONES_ASISTENTE[paso];
    btnPasoAnterior.disabled = paso === 1;
    btnPasoSiguiente.textContent = paso === 3 ? "✔ Confirmar pedido" : "Continuar →";
    confirmacionFinalBox.hidden = !state.asistencia.confirmandoEnvio;

    if (paso === 1) {
      renderProductosAsistidos();
    } else if (paso === 2 && producto) {
      document.getElementById("paso2-producto-nombre").textContent = `${producto.emoji} ${producto.nombre}`;
      document.getElementById("paso2-producto-precio").textContent = `S/ ${producto.precio.toFixed(2)}`;
      document.getElementById("paso2-cantidad").textContent = cantidad;
      document.getElementById("paso2-subtotal").textContent = `S/ ${(producto.precio * cantidad).toFixed(2)}`;
    } else if (paso === 3 && producto) {
      document.getElementById("paso3-producto").textContent = `${producto.emoji} ${producto.nombre}`;
      document.getElementById("paso3-cantidad").textContent = `${cantidad} unidad(es)`;
      document.getElementById("paso3-total").textContent = `S/ ${(producto.precio * cantidad).toFixed(2)}`;
    }
  }

  productosAsistidosEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-asist]");
    if (!btn) return;
    const prod = PRODUCTOS_ASISTIDOS.find((p) => p.id === btn.dataset.selectAsist);
    if (!prod) return;
    state.asistencia.productoId = prod.id;
    renderProductosAsistidos();
    mostrarFeedbackAsistencia(`✔ Elegiste "${prod.nombre}". Ahora toca el botón rojo "Continuar →".`);
  });

  document.getElementById("btn-mas-qty").addEventListener("click", () => {
    if (state.asistencia.cantidad >= 10) {
      mostrarFeedbackAsistencia("⚠️ Máximo 10 unidades por pedido asistido.");
      return;
    }
    state.asistencia.cantidad += 1;
    actualizarVistaAsistencia();
  });

  document.getElementById("btn-menos-qty").addEventListener("click", () => {
    if (state.asistencia.cantidad <= 1) {
      mostrarFeedbackAsistencia("⚠️ La cantidad mínima es 1 unidad.");
      return;
    }
    state.asistencia.cantidad -= 1;
    actualizarVistaAsistencia();
  });

  btnPasoSiguiente.addEventListener("click", () => {
    if (state.asistencia.paso === 1) {
      if (!state.asistencia.productoId) {
        mostrarFeedbackAsistencia("⚠️ Primero elige un producto tocando el botón rojo.");
        return;
      }
      state.asistencia.paso = 2;
      asistenciaFeedbackEl.hidden = true;
      actualizarVistaAsistencia();
    } else if (state.asistencia.paso === 2) {
      state.asistencia.paso = 3;
      state.asistencia.confirmandoEnvio = false;
      asistenciaFeedbackEl.hidden = true;
      actualizarVistaAsistencia();
    } else if (state.asistencia.paso === 3) {
      state.asistencia.confirmandoEnvio = true;
      actualizarVistaAsistencia();
    }
  });

  btnPasoAnterior.addEventListener("click", () => {
    if (state.asistencia.paso > 1) {
      state.asistencia.paso -= 1;
      state.asistencia.confirmandoEnvio = false;
      asistenciaFeedbackEl.hidden = true;
      actualizarVistaAsistencia();
    }
  });

  document.getElementById("btn-si-enviar").addEventListener("click", () => {
    const prod = PRODUCTOS_ASISTIDOS.find((p) => p.id === state.asistencia.productoId);
    const total = (prod.precio * state.asistencia.cantidad).toFixed(2);
    mostrarFeedbackAsistencia(
      `✔ ¡Pedido confirmado! ${state.asistencia.cantidad}x ${prod.nombre} (S/ ${total}). Recógelo en Puesto 12.`
    );
    showToast("✔ Pedido enviado correctamente.");
    state.asistencia = { paso: 1, productoId: null, cantidad: 1, confirmandoEnvio: false };
    actualizarVistaAsistencia();
  });

  document.getElementById("btn-no-revisar").addEventListener("click", () => {
    state.asistencia.confirmandoEnvio = false;
    actualizarVistaAsistencia();
  });

  document.getElementById("btn-cancelar-pedido").addEventListener("click", () => {
    state.asistencia = { paso: 1, productoId: null, cantidad: 1, confirmandoEnvio: false };
    actualizarVistaAsistencia();
    mostrarFeedbackAsistencia("Pedido cancelado. Puedes empezar de nuevo cuando gustes.");
  });

  document.getElementById("btn-voz-asistente").addEventListener("click", () => {
    const textoPlano = asistenteMensajeEl.textContent.trim();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const voz = new SpeechSynthesisUtterance(textoPlano);
      voz.lang = "es-PE";
      window.speechSynthesis.speak(voz);
      showToast("🔊 Leyendo instrucción en voz alta...");
    } else {
      showToast("🔊 Instrucción: " + textoPlano);
    }
  });

  document.getElementById("btn-sugerencia-asistente").addEventListener("click", () => {
    state.asistencia.paso = 1;
    state.asistencia.productoId = PRODUCTOS_ASISTIDOS[0].id;
    actualizarVistaAsistencia();
    mostrarFeedbackAsistencia(
      `💡 Sugerencia IA: seleccionamos "${PRODUCTOS_ASISTIDOS[0].nombre}". Puedes cambiarlo o tocar "Continuar →".`
    );
  });

  document.getElementById("btn-ayuda-humana").addEventListener("click", () => {
    mostrarFeedbackAsistencia("📞 Un asesor de Mercado Vivo te atenderá al 01-555-0192 (gratis, de 7 am a 8 pm).");
  });

  // --------------------------------------------------------------------------
  // 7. INICIALIZACIÓN
  // --------------------------------------------------------------------------
  renderMercados(MERCADOS);
  renderCatalogo();
  renderListaCompras();
  renderRecomendacionesIA();
  actualizarVistaAsistencia();
});