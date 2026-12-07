const STORAGE_KEYS = {
  accounts: "cuba_empleo_accounts_v1",
  activeEmail: "cuba_empleo_active_email_v1",
  posts: "cuba_empleo_posts_v1"
};

const PROVINCIAS_CUBA = {
  "Todas las provincias": ["Todos los municipios"],
  "Pinar del Río": ["Todos los municipios", "Pinar del Río", "Consolación del Sur", "San Juan y Martínez", "Viñales", "Guane", "Sandino"],
  "Artemisa": ["Todos los municipios", "Artemisa", "San Antonio de los Baños", "Bauta", "Guanajay", "Mariel", "Güira de Melena"],
  "La Habana": ["Todos los municipios", "Playa", "Plaza de la Revolución", "Centro Habana", "Habana Vieja", "Cerro", "Marianao", "La Lisa", "Boyeros", "Diez de Octubre", "Arroyo Naranjo", "San Miguel del Padrón", "Habana del Este", "Guanabacoa", "Regla", "Cotorro"],
  "Mayabeque": ["Todos los municipios", "San José de las Lajas", "Güines", "Santa Cruz del Norte", "Bejucal", "Madruga"],
  "Matanzas": ["Todos los municipios", "Matanzas", "Cárdenas", "Varadero", "Colón", "Jovellanos", "Jagüey Grande"],
  "Villa Clara": ["Todos los municipios", "Santa Clara", "Caibarién", "Camajuaní", "Placetas", "Remedios", "Sagua la Grande", "Manicaragua", "Ranchuelo", "Santo Domingo", "Cifuentes", "Encrucijada", "Corralillo", "Quemado de Güines"],
  "Cienfuegos": ["Todos los municipios", "Cienfuegos", "Cumanayagua", "Cruces", "Rodas", "Palmira", "Aguada de Pasajeros"],
  "Sancti Spíritus": ["Todos los municipios", "Sancti Spíritus", "Trinidad", "Cabaiguán", "Yaguajay", "Jatibonico", "Fomento"],
  "Ciego de Ávila": ["Todos los municipios", "Ciego de Ávila", "Morón", "Chambas", "Ciro Redondo", "Majagua"],
  "Camagüey": ["Todos los municipios", "Camagüey", "Florida", "Nuevitas", "Guáimaro", "Santa Cruz del Sur"],
  "Las Tunas": ["Todos los municipios", "Las Tunas", "Puerto Padre", "Amancio", "Jobabo", "Colombia"],
  "Holguín": ["Todos los municipios", "Holguín", "Moa", "Mayarí", "Banes", "Gibara", "Calixto García"],
  "Granma": ["Todos los municipios", "Bayamo", "Manzanillo", "Jiguaní", "Niquero", "Yara"],
  "Santiago de Cuba": ["Todos los municipios", "Santiago de Cuba", "Palma Soriano", "Contramaestre", "San Luis", "Songo - La Maya"],
  "Guantánamo": ["Todos los municipios", "Guantánamo", "Baracoa", "El Salvador", "Maisí"],
  "Isla de la Juventud": ["Todos los municipios", "Nueva Gerona"]
};

const CATEGORIAS = [
  "Todas",
  "Gastronomía y Cocina",
  "Construcción y Albañilería",
  "Mecánica y Transporte",
  "Comercio y Dependientes",
  "Informática y Reparaciones",
  "Electricidad y Clima",
  "Salud y Cuidado",
  "Agropecuario",
  "Servicios y Limpieza",
  "Otros oficios"
];

const MODALIDADES = ["Todas", "Fijo", "Por proyecto", "Temporal", "Por turnos", "Desde casa"];
const JORNADAS = ["Tiempo completo", "Medio tiempo", "Turnos rotativos", "Fines de semana", "Flexible"];

const SEMILLA_ANUNCIOS = [
  {
    id: 101,
    autorCorreo: "sistema@cubaempleo.cu",
    esOfertaPersonal: true,
    titulo: "Cocinero / Auxiliar de cocina",
    categoria: "Gastronomía y Cocina",
    provincia: "Villa Clara",
    municipio: "Santa Clara",
    modalidad: "Fijo",
    jornada: "Turnos rotativos",
    salarioMonto: "22 000 CUP/mes + propinas",
    experiencia: "Mínimo 1 año en cocina criolla o rápida",
    descripcion: "Se busca cocinero responsable para restaurante en el centro de Santa Clara. Buen ambiente y pago puntual.",
    contactoNombre: "Administración Centro",
    telefono: "+53 52418890"
  },
  {
    id: 102,
    autorCorreo: "sistema@cubaempleo.cu",
    esOfertaPersonal: false,
    titulo: "Mecánico automotriz y de motos",
    categoria: "Mecánica y Transporte",
    provincia: "Villa Clara",
    municipio: "Santa Clara",
    modalidad: "Por proyecto",
    jornada: "Flexible",
    salarioMonto: "A convenir según diagnóstico",
    experiencia: "5 años en mecánica ligera y ajuste de motores",
    descripcion: "Disponible para reparaciones a domicilio o en taller en Santa Clara y municipios cercanos.",
    contactoNombre: "Carlos M.",
    telefono: "+53 53891024"
  },
  {
    id: 103,
    autorCorreo: "sistema@cubaempleo.cu",
    esOfertaPersonal: true,
    titulo: "Dependiente para cafetería y punto de venta",
    categoria: "Comercio y Dependientes",
    provincia: "La Habana",
    municipio: "Plaza de la Revolución",
    modalidad: "Fijo",
    jornada: "Tiempo completo",
    salarioMonto: "25 000 CUP/mes",
    experiencia: "Buena presencia y trato al público",
    descripcion: "Horario de 8:00 AM a 5:00 PM en Vedado. Incorporación inmediata.",
    contactoNombre: "Cafetería El Parque",
    telefono: "+53 54127731"
  },
  {
    id: 104,
    autorCorreo: "sistema@cubaempleo.cu",
    esOfertaPersonal: false,
    titulo: "Técnico en refrigeración y aire acondicionado",
    categoria: "Electricidad y Clima",
    provincia: "Matanzas",
    municipio: "Cárdenas",
    modalidad: "Por proyecto",
    jornada: "Tiempo completo",
    salarioMonto: "Tarifa por servicio o contrato",
    experiencia: "4 años en splits, refrigeradores y cámaras frías",
    descripcion: "Mantenimiento, carga de gas y reparación eléctrica para negocios y viviendas.",
    contactoNombre: "Yosvani R.",
    telefono: "+53 55903412"
  }
];

let state = {
  cuentas: JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || "[]"),
  correoActivo: localStorage.getItem(STORAGE_KEYS.activeEmail) || null,
  publicaciones: JSON.parse(localStorage.getItem(STORAGE_KEYS.posts) || "null") || SEMILLA_ANUNCIOS,
  seccion: "INICIO",
  pinDesbloqueado: false,
  busqueda: "",
  filtroProvincia: "Todas las provincias",
  filtroMunicipio: "Todos los municipios",
  filtroCategoria: "Todas",
  filtroModalidad: "Todas",
  modoRegistro: false,
  pubEsOferta: true,
  deferredPrompt: null
};

function saveAccounts() {
  localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(state.cuentas));
}

function savePosts() {
  localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(state.publicaciones));
}

function getCuentaActual() {
  return state.cuentas.find(c => c.correo === state.correoActivo) || null;
}

async function sha256(text) {
  const data = new TextEncoder().encode("cuba_empleo_2026:" + text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function fillSelect(selectEl, items, selectedValue) {
  selectEl.innerHTML = "";
  items.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item;
    opt.textContent = item;
    if (item === selectedValue) opt.selected = true;
    selectEl.appendChild(opt);
  });
}

function updateMunicipiosSelect(provincia, selectEl, includeTodos = true) {
  const list = PROVINCIAS_CUBA[provincia] || ["Todos los municipios"];
  const filtered = includeTodos ? list : list.filter(m => m !== "Todos los municipios");
  fillSelect(selectEl, filtered, filtered[0]);
}

function initSelectors() {
  const provinciasConTodas = Object.keys(PROVINCIAS_CUBA);
  const provinciasReales = provinciasConTodas.filter(p => p !== "Todas las provincias");

  fillSelect(document.getElementById("selectFiltroProvincia"), provinciasConTodas, state.filtroProvincia);
  updateMunicipiosSelect(state.filtroProvincia, document.getElementById("selectFiltroMunicipio"), true);
  fillSelect(document.getElementById("selectFiltroCategoria"), CATEGORIAS, state.filtroCategoria);
  fillSelect(document.getElementById("selectFiltroModalidad"), MODALIDADES, state.filtroModalidad);

  fillSelect(document.getElementById("pubProvincia"), provinciasReales, "Villa Clara");
  updateMunicipiosSelect("Villa Clara", document.getElementById("pubMunicipio"), false);
  fillSelect(document.getElementById("pubCategoria"), CATEGORIAS.filter(c => c !== "Todas"), CATEGORIAS[1]);
  fillSelect(document.getElementById("pubModalidad"), MODALIDADES.filter(m => m !== "Todas"), "Fijo");
  fillSelect(document.getElementById("pubJornada"), JORNADAS, JORNADAS[0]);

  fillSelect(document.getElementById("authProvincia"), provinciasReales, "Villa Clara");
  updateMunicipiosSelect("Villa Clara", document.getElementById("authMunicipio"), false);
}

function openDrawer() {
  document.getElementById("sideDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.remove("hidden");
}

function closeDrawer() {
  document.getElementById("sideDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.add("hidden");
}

function setSection(sec) {
  state.seccion = sec;
  closeDrawer();

  document.querySelectorAll(".nav-item[data-section]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === sec);
  });

  document.querySelectorAll(".view-section").forEach(el => el.classList.add("hidden"));
  document.getElementById("btnOpenFilters").classList.add("hidden");
  document.getElementById("fabPublish").classList.toggle("hidden", sec === "SEGURIDAD_CUENTA");

  const titles = {
    INICIO: ["Inicio", "Cuba Empleo • Red laboral en toda Cuba"],
    BUSCO_TRABAJO: ["Busco trabajo", "Personas disponibles por oficio y provincia"],
    NECESITO_PERSONAL: ["Necesito personal", "Ofertas activas de empleo en Cuba"],
    MIS_ANUNCIOS: ["Mis anuncios", "Publicaciones creadas con tu cuenta"],
    SEGURIDAD_CUENTA: ["Cuenta y seguridad", "Protección de sesión y PIN opcional"]
  };

  document.getElementById("headerTitle").textContent = titles[sec][0];
  document.getElementById("headerSubtitle").textContent = titles[sec][1];

  if (sec === "INICIO") {
    document.getElementById("sec-INICIO").classList.remove("hidden");
  } else if (sec === "BUSCO_TRABAJO" || sec === "NECESITO_PERSONAL") {
    document.getElementById("sec-LISTADO").classList.remove("hidden");
    document.getElementById("btnOpenFilters").classList.remove("hidden");
    renderListado();
  } else if (sec === "MIS_ANUNCIOS") {
    document.getElementById("sec-MIS_ANUNCIOS").classList.remove("hidden");
    renderMisAnuncios();
  } else if (sec === "SEGURIDAD_CUENTA") {
    document.getElementById("sec-SEGURIDAD_CUENTA").classList.remove("hidden");
    renderSeguridad();
  }
}

function renderHeaderAndHome() {
  const cuenta = getCuentaActual();
  document.getElementById("countBuscando").textContent = state.publicaciones.filter(p => !p.esOfertaPersonal).length;
  document.getElementById("countOfertas").textContent = state.publicaciones.filter(p => p.esOfertaPersonal).length;

  if (cuenta) {
    document.getElementById("drawerUserSubtitle").textContent = `${cuenta.nombre} • ${cuenta.municipio}`;
    document.getElementById("btnDrawerAuthLabel").textContent = "Cerrar sesión";
    document.getElementById("btnHeaderAccount").textContent = cuenta.nombre.split(" ")[0];
    document.getElementById("welcomeKicker").textContent = `Tu cuenta • ${cuenta.municipio}, ${cuenta.provincia}`;
    document.getElementById("welcomeHeading").textContent = `Hola, ${cuenta.nombre.split(" ")[0]}.`;
  } else {
    document.getElementById("drawerUserSubtitle").textContent = "Visitante • Toda Cuba";
    document.getElementById("btnDrawerAuthLabel").textContent = "Iniciar sesión / Crear cuenta";
    document.getElementById("btnHeaderAccount").textContent = "Entrar";
    document.getElementById("welcomeKicker").textContent = "Cuba Empleo • Toda Cuba";
    document.getElementById("welcomeHeading").textContent = "El trabajo en Cuba, dicho claro.";
  }
}

function renderListado() {
  const esOferta = state.seccion === "NECESITO_PERSONAL";
  const q = state.busqueda.trim().toLowerCase();

  const filtrados = state.publicaciones.filter(p => {
    if (p.esOfertaPersonal !== esOferta) return false;
    if (state.filtroProvincia !== "Todas las provincias" && p.provincia !== state.filtroProvincia) return false;
    if (state.filtroMunicipio !== "Todos los municipios" && p.municipio !== state.filtroMunicipio) return false;
    if (state.filtroCategoria !== "Todas" && p.categoria !== state.filtroCategoria) return false;
    if (state.filtroModalidad !== "Todas" && p.modalidad !== state.filtroModalidad) return false;
    if (q && !(
      p.titulo.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q) ||
      p.municipio.toLowerCase().includes(q) ||
      p.provincia.toLowerCase().includes(q)
    )) return false;
    return true;
  });

  const hayFiltros = state.filtroProvincia !== "Todas las provincias" ||
    state.filtroMunicipio !== "Todos los municipios" ||
    state.filtroCategoria !== "Todas" ||
    state.filtroModalidad !== "Todas" ||
    q.length > 0;

  const banner = document.getElementById("activeFiltersBar");
  if (hayFiltros) {
    banner.classList.remove("hidden");
    document.getElementById("activeFiltersText").textContent =
      `${state.filtroProvincia} • ${state.filtroMunicipio} • ${state.filtroCategoria}`;
  } else {
    banner.classList.add("hidden");
  }

  const listEl = document.getElementById("anunciosList");
  const emptyEl = document.getElementById("emptyListState");
  listEl.innerHTML = "";

  if (filtrados.length === 0) {
    emptyEl.classList.remove("hidden");
    return;
  }
  emptyEl.classList.add("hidden");

  filtrados.forEach(item => {
    const card = document.createElement("article");
    card.className = "post-card";
    card.innerHTML = `
      <div class="post-top">
        <span class="post-loc">${item.municipio}, ${item.provincia}</span>
        <span class="post-mode">${item.modalidad} • ${item.jornada}</span>
      </div>
      <h3 class="post-title">${item.titulo}</h3>
      <p class="post-desc">${item.descripcion}</p>
      <div class="post-pay">${item.salarioMonto}</div>
    `;
    card.addEventListener("click", () => openDetalle(item));
    listEl.appendChild(card);
  });
}

function renderMisAnuncios() {
  const cuenta = getCuentaActual();
  const listEl = document.getElementById("misAnunciosList");
  const emptyEl = document.getElementById("emptyMyPostsState");
  listEl.innerHTML = "";

  if (!cuenta) {
    emptyEl.classList.remove("hidden");
    emptyEl.textContent = "Inicia sesión para ver y administrar tus anuncios publicados.";
    return;
  }

  const mios = state.publicaciones.filter(p => p.autorCorreo === cuenta.correo);
  if (mios.length === 0) {
    emptyEl.classList.remove("hidden");
    emptyEl.textContent = "Aún no has publicado ningún anuncio con esta cuenta.";
    return;
  }
  emptyEl.classList.add("hidden");

  mios.forEach(item => {
    const card = document.createElement("article");
    card.className = "post-card";
    card.innerHTML = `
      <div class="post-top">
        <span class="post-loc">${item.esOfertaPersonal ? "Necesito personal" : "Busco trabajo"} • ${item.municipio}</span>
        <span class="post-mode">${item.modalidad}</span>
      </div>
      <h3 class="post-title">${item.titulo}</h3>
      <div class="post-row-actions">
        <span class="post-pay">${item.salarioMonto}</span>
        <button class="link-danger" data-del="${item.id}">Eliminar</button>
      </div>
    `;
    card.querySelector("[data-del]").addEventListener("click", e => {
      e.stopPropagation();
      state.publicaciones = state.publicaciones.filter(p => p.id !== item.id);
      savePosts();
      renderHeaderAndHome();
      renderMisAnuncios();
    });
    card.addEventListener("click", () => openDetalle(item));
    listEl.appendChild(card);
  });
}

function renderSeguridad() {
  const container = document.getElementById("accountContent");
  const cuenta = getCuentaActual();
  if (!cuenta) {
    container.innerHTML = `
      <div class="modal-card">
        <h3 class="modal-title">Acceso de usuario</h3>
        <p class="lead-text">Crea una cuenta gratuita en Cuba Empleo para publicar ofertas, guardar tus anuncios y activar un PIN opcional de privacidad.</p>
        <button id="btnSecOpenAuth" class="btn-primary full">Iniciar sesión o registrarme</button>
      </div>
    `;
    document.getElementById("btnSecOpenAuth").addEventListener("click", () => openAuthModal(false));
    return;
  }

  container.innerHTML = `
    <div class="cards-grid">
      <div class="modal-card">
        <h3 class="modal-title">Identidad verificada</h3>
        <p><strong>Nombre:</strong> ${cuenta.nombre}</p>
        <p><strong>Correo:</strong> ${cuenta.correo}</p>
        <p><strong>Ubicación base:</strong> ${cuenta.municipio}, ${cuenta.provincia}</p>
        <p class="primary-text" style="margin-top:6px;font-size:0.85rem;">Cifrado SHA-256 activo • Token: ${cuenta.tokenSesion.slice(0, 14)}...</p>
      </div>
      <div class="modal-card">
        <h3 class="modal-title">PIN opcional de bloqueo</h3>
        <div class="form-stack">
          <input id="secPinInput" type="text" maxlength="4" inputmode="numeric" class="input-field" value="${cuenta.pinSeguridad || ""}" placeholder="PIN de 4 dígitos (vacío para quitar)" />
          <button id="btnSavePin" class="btn-primary">Guardar PIN</button>
          <p id="secPinMsg" class="primary-text hidden" style="font-size:0.85rem;"></p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btnSavePin").addEventListener("click", () => {
    const val = document.getElementById("secPinInput").value.replace(/\D/g, "");
    const msg = document.getElementById("secPinMsg");
    if (val.length !== 0 && val.length !== 4) {
      msg.textContent = "El PIN debe tener exactamente 4 dígitos.";
      msg.classList.remove("hidden");
      return;
    }
    cuenta.pinSeguridad = val || null;
    saveAccounts();
    msg.textContent = val ? "PIN de 4 dígitos guardado." : "PIN desactivado.";
    msg.classList.remove("hidden");
  });
}

function openDetalle(item) {
  document.getElementById("detalleBadge").textContent =
    `${item.esOfertaPersonal ? "NECESITO PERSONAL" : "BUSCO TRABAJO"} • ${item.modalidad.toUpperCase()}`;
  document.getElementById("detalleTitulo").textContent = item.titulo;
  document.getElementById("detalleCategoria").textContent = item.categoria;
  document.getElementById("detalleUbicacion").textContent = `${item.municipio}, ${item.provincia}`;
  document.getElementById("detalleJornada").textContent = item.jornada;
  document.getElementById("detalleSalario").textContent = item.salarioMonto;
  document.getElementById("detalleExperiencia").textContent = item.experiencia;
  document.getElementById("detalleDescripcion").textContent = item.descripcion;
  document.getElementById("detalleContacto").textContent = item.contactoNombre;
  document.getElementById("detalleTelefono").textContent = item.telefono;

  const cleanPhone = item.telefono.replace(/[^0-9+]/g, "");
  const waPhone = cleanPhone.replace(/^\+/, "");
  document.getElementById("btnDetalleLlamar").href = `tel:${cleanPhone}`;
  document.getElementById("btnDetalleWhatsapp").href =
    `https://wa.me/${waPhone}?text=${encodeURIComponent("Hola, vi tu anuncio en Cuba Empleo: " + item.titulo)}`;

  document.getElementById("modalDetalle").classList.remove("hidden");
}

function openAuthModal(register = false) {
  state.modoRegistro = register;
  document.getElementById("authModalTitle").textContent = register ? "Crear cuenta en Cuba Empleo" : "Iniciar sesión";
  document.getElementById("registerFields").classList.toggle("hidden", !register);
  document.getElementById("btnAuthSubmit").textContent = register ? "Crear cuenta y entrar" : "Entrar";
  document.getElementById("btnToggleAuthMode").textContent = register
    ? "¿Ya tienes cuenta? Inicia sesión"
    : "¿Primera vez en Cuba Empleo? Crea tu cuenta";
  document.getElementById("authErrorMsg").classList.add("hidden");
  document.getElementById("modalAuth").classList.remove("hidden");
}

function openPublicarModal() {
  const cuenta = getCuentaActual();
  if (!cuenta) {
    openAuthModal(false);
    return;
  }
  fillSelect(document.getElementById("pubProvincia"), Object.keys(PROVINCIAS_CUBA).filter(p => p !== "Todas las provincias"), cuenta.provincia);
  updateMunicipiosSelect(cuenta.provincia, document.getElementById("pubMunicipio"), false);
  document.getElementById("pubMunicipio").value = cuenta.municipio;
  document.getElementById("modalPublicar").classList.remove("hidden");
}

function checkPinLock() {
  const cuenta = getCuentaActual();
  if (cuenta && cuenta.pinSeguridad && !state.pinDesbloqueado) {
    document.getElementById("pinLockUser").textContent = `Hola, ${cuenta.nombre}`;
    document.getElementById("modalPinLock").classList.remove("hidden");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initSelectors();
  renderHeaderAndHome();
  checkPinLock();

  // Drawer & Navigation
  document.getElementById("btnOpenMenu").addEventListener("click", openDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.querySelectorAll(".nav-item[data-section]").forEach(btn => {
    btn.addEventListener("click", () => setSection(btn.dataset.section));
  });
  document.querySelectorAll(".action-card[data-goto]").forEach(card => {
    card.addEventListener("click", () => setSection(card.dataset.goto));
  });

  // Header & Drawer Auth
  const handleAuthBtn = () => {
    closeDrawer();
    const cuenta = getCuentaActual();
    if (cuenta) {
      state.correoActivo = null;
      state.pinDesbloqueado = false;
      localStorage.removeItem(STORAGE_KEYS.activeEmail);
      renderHeaderAndHome();
      setSection("INICIO");
    } else {
      openAuthModal(false);
    }
  };
  document.getElementById("btnDrawerAuth").addEventListener("click", handleAuthBtn);
  document.getElementById("btnHeaderAccount").addEventListener("click", () => {
    if (getCuentaActual()) setSection("SEGURIDAD_CUENTA");
    else openAuthModal(false);
  });

  // Search & Filters
  document.getElementById("inputSearch").addEventListener("input", e => {
    state.busqueda = e.target.value;
    renderListado();
  });

  document.getElementById("btnOpenFilters").addEventListener("click", () => {
    document.getElementById("modalFiltros").classList.remove("hidden");
  });
  document.getElementById("btnCerrarFiltros").addEventListener("click", () => {
    document.getElementById("modalFiltros").classList.add("hidden");
  });
  document.getElementById("selectFiltroProvincia").addEventListener("change", e => {
    updateMunicipiosSelect(e.target.value, document.getElementById("selectFiltroMunicipio"), true);
  });
  document.getElementById("btnAplicarFiltros").addEventListener("click", () => {
    state.filtroProvincia = document.getElementById("selectFiltroProvincia").value;
    state.filtroMunicipio = document.getElementById("selectFiltroMunicipio").value;
    state.filtroCategoria = document.getElementById("selectFiltroCategoria").value;
    state.filtroModalidad = document.getElementById("selectFiltroModalidad").value;
    document.getElementById("modalFiltros").classList.add("hidden");
    renderListado();
  });
  document.getElementById("btnClearFilters").addEventListener("click", () => {
    state.busqueda = "";
    state.filtroProvincia = "Todas las provincias";
    state.filtroMunicipio = "Todos los municipios";
    state.filtroCategoria = "Todas";
    state.filtroModalidad = "Todas";
    document.getElementById("inputSearch").value = "";
    initSelectors();
    renderListado();
  });

  // Detalle Modal
  document.getElementById("btnCerrarDetalle").addEventListener("click", () => {
    document.getElementById("modalDetalle").classList.add("hidden");
  });

  // Publicar Modal
  document.getElementById("fabPublish").addEventListener("click", openPublicarModal);
  document.getElementById("btnHomePublish").addEventListener("click", openPublicarModal);
  document.getElementById("btnCerrarPublicar").addEventListener("click", () => {
    document.getElementById("modalPublicar").classList.add("hidden");
  });
  document.getElementById("pubProvincia").addEventListener("change", e => {
    updateMunicipiosSelect(e.target.value, document.getElementById("pubMunicipio"), false);
  });
  document.getElementById("chipOferta").addEventListener("click", () => {
    state.pubEsOferta = true;
    document.getElementById("chipOferta").classList.add("active");
    document.getElementById("chipBusco").classList.remove("active");
  });
  document.getElementById("chipBusco").addEventListener("click", () => {
    state.pubEsOferta = false;
    document.getElementById("chipBusco").classList.add("active");
    document.getElementById("chipOferta").classList.remove("active");
  });

  document.getElementById("formPublicar").addEventListener("submit", e => {
    e.preventDefault();
    const cuenta = getCuentaActual();
    if (!cuenta) return;

    const nuevo = {
      id: Date.now(),
      autorCorreo: cuenta.correo,
      esOfertaPersonal: state.pubEsOferta,
      titulo: document.getElementById("pubTitulo").value.trim(),
      categoria: document.getElementById("pubCategoria").value,
      provincia: document.getElementById("pubProvincia").value,
      municipio: document.getElementById("pubMunicipio").value,
      modalidad: document.getElementById("pubModalidad").value,
      jornada: document.getElementById("pubJornada").value,
      salarioMonto: document.getElementById("pubSalario").value.trim() || "A convenir",
      experiencia: document.getElementById("pubExperiencia").value.trim() || "No especificada",
      descripcion: document.getElementById("pubDescripcion").value.trim() || "Contactar por teléfono o WhatsApp para más detalles.",
      contactoNombre: cuenta.nombre,
      telefono: document.getElementById("pubTelefono").value.trim()
    };

    state.publicaciones.unshift(nuevo);
    savePosts();
    e.target.reset();
    document.getElementById("modalPublicar").classList.add("hidden");
    renderHeaderAndHome();
    setSection(nuevo.esOfertaPersonal ? "NECESITO_PERSONAL" : "BUSCO_TRABAJO");
  });

  // Auth Modal
  document.getElementById("authProvincia").addEventListener("change", e => {
    updateMunicipiosSelect(e.target.value, document.getElementById("authMunicipio"), false);
  });
  document.getElementById("btnToggleAuthMode").addEventListener("click", () => {
    openAuthModal(!state.modoRegistro);
  });
  document.getElementById("btnCloseAuth").addEventListener("click", () => {
    document.getElementById("modalAuth").classList.add("hidden");
  });

  document.getElementById("formAuth").addEventListener("submit", async e => {
    e.preventDefault();
    const errEl = document.getElementById("authErrorMsg");
    errEl.classList.add("hidden");

    const email = document.getElementById("authCorreo").value.trim().toLowerCase();
    const pass = document.getElementById("authPassword").value;

    if (!email.includes("@") || !email.includes(".")) {
      errEl.textContent = "Introduce un correo electrónico válido.";
      errEl.classList.remove("hidden");
      return;
    }
    if (pass.length < 8) {
      errEl.textContent = "La contraseña debe tener al menos 8 caracteres.";
      errEl.classList.remove("hidden");
      return;
    }

    const passHash = await sha256(pass);

    if (state.modoRegistro) {
      const nombre = document.getElementById("authNombre").value.trim();
      if (!nombre) {
        errEl.textContent = "Escribe tu nombre completo.";
        errEl.classList.remove("hidden");
        return;
      }
      if (state.cuentas.some(c => c.correo === email)) {
        errEl.textContent = "Ya existe una cuenta registrada con ese correo.";
        errEl.classList.remove("hidden");
        return;
      }
      const nueva = {
        nombre,
        correo: email,
        provincia: document.getElementById("authProvincia").value,
        municipio: document.getElementById("authMunicipio").value,
        passwordHash: passHash,
        pinSeguridad: null,
        tokenSesion: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        intentosFallidos: 0,
        bloqueadaHasta: 0
      };
      state.cuentas.push(nueva);
      saveAccounts();
      state.correoActivo = email;
      state.pinDesbloqueado = true;
      localStorage.setItem(STORAGE_KEYS.activeEmail, email);
      document.getElementById("modalAuth").classList.add("hidden");
      renderHeaderAndHome();
    } else {
      const existente = state.cuentas.find(c => c.correo === email);
      if (!existente) {
        errEl.textContent = "No existe ninguna cuenta con ese correo.";
        errEl.classList.remove("hidden");
        return;
      }
      const ahora = Date.now();
      if (existente.bloqueadaHasta > ahora) {
        const segs = Math.ceil((existente.bloqueadaHasta - ahora) / 1000);
        errEl.textContent = `Cuenta bloqueada temporalmente. Espera ${segs}s.`;
        errEl.classList.remove("hidden");
        return;
      }
      if (existente.passwordHash !== passHash) {
        existente.intentosFallidos = (existente.intentosFallidos || 0) + 1;
        if (existente.intentosFallidos >= 4) {
          existente.intentosFallidos = 0;
          existente.bloqueadaHasta = ahora + 60000;
          errEl.textContent = "4 intentos fallidos: acceso bloqueado por 60 segundos.";
        } else {
          errEl.textContent = `Contraseña incorrecta (intento ${existente.intentosFallidos} de 4).`;
        }
        saveAccounts();
        errEl.classList.remove("hidden");
        return;
      }
      existente.intentosFallidos = 0;
      existente.bloqueadaHasta = 0;
      saveAccounts();
      state.correoActivo = email;
      state.pinDesbloqueado = true;
      localStorage.setItem(STORAGE_KEYS.activeEmail, email);
      document.getElementById("modalAuth").classList.add("hidden");
      renderHeaderAndHome();
    }
  });

  // PIN Unlock
  document.getElementById("btnUnlockPin").addEventListener("click", () => {
    const cuenta = getCuentaActual();
    const val = document.getElementById("inputPinUnlock").value;
    if (cuenta && val === cuenta.pinSeguridad) {
      state.pinDesbloqueado = true;
      document.getElementById("modalPinLock").classList.add("hidden");
    } else {
      document.getElementById("pinErrorMsg").classList.remove("hidden");
    }
  });
  document.getElementById("btnPinLogout").addEventListener("click", () => {
    state.correoActivo = null;
    localStorage.removeItem(STORAGE_KEYS.activeEmail);
    document.getElementById("modalPinLock").classList.add("hidden");
    renderHeaderAndHome();
  });

  // PWA Install
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    state.deferredPrompt = e;
    document.getElementById("btnInstallPwa").classList.remove("hidden");
  });

  document.getElementById("btnInstallPwa").addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    document.getElementById("btnInstallPwa").classList.add("hidden");
  });

  document.getElementById("btnHomeInstallGuide").addEventListener("click", () => {
    alert("Para instalar Cuba Empleo como App en tu teléfono:\n1. Abre el menú (⋮) de Chrome o Brave.\n2. Toca 'Añadir a pantalla de inicio' o 'Instalar aplicación'.\n3. Aparecerá el ícono 'C' de Cuba Empleo junto a tus apps.");
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
