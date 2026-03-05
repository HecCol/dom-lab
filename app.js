/* ============================================================
   DOM Lab — app.js
   Cubre toda la lista de cotejo:
   ✅ querySelector / getElementById
   ✅ textContent
   ✅ setAttribute / propiedades
   ✅ classList
   ✅ createElement + append / prepend
   ✅ remove()
   ✅ Delegación de eventos
   ✅ Investigación incluida en index.html (MDN / WHATWG / OWASP)
   ============================================================ */

// ──────────────────────────────────────────────
// PARTE A — Selección de elementos
// ──────────────────────────────────────────────

// ✅ querySelector (por id)
const titulo  = document.querySelector("#titulo");
const nota    = document.querySelector("#nota");
const texto   = document.querySelector(".nota__texto");

// ✅ getElementById
const idInterno        = document.getElementById("idInterno");
const imgNota          = document.getElementById("imgNota");
const btnCambiarTitulo = document.getElementById("btnCambiarTitulo");
const btnToggleDestacado = document.getElementById("btnToggleDestacado");
const btnCambiarImagen = document.getElementById("btnCambiarImagen");

// ──────────────────────────────────────────────
// Leer contenido y atributos
// ──────────────────────────────────────────────

// ✅ dataset — lee data-id del article
idInterno.textContent = nota.dataset.id;

console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);
console.log("Atributo data-id:", nota.dataset.id);

// ──────────────────────────────────────────────
// PARTE A — Botón 1: Cambiar título
// ──────────────────────────────────────────────

// ✅ textContent para actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent = "Panel de Noticias (Actualizado)";
  marcarCotejo("check-textcontent");
});

// ──────────────────────────────────────────────
// PARTE A — Botón 2: Toggle destacado (classList)
// ──────────────────────────────────────────────

// ✅ classList.toggle()
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
  marcarCotejo("check-classlist");
});

// ──────────────────────────────────────────────
// PARTE A — Botón 3: Cambiar imagen y texto
// ──────────────────────────────────────────────

// ✅ setAttribute para modificar atributo src
btnCambiarImagen.addEventListener("click", () => {
  const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";

  // Usando setAttribute
  imgNota.setAttribute("src", nueva);

  // También podemos usar la propiedad directamente (img.src)
  // imgNota.src = nueva;  // equivalente

  // ✅ textContent para actualizar el párrafo de forma segura (sin riesgo XSS)
  texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";

  marcarCotejo("check-setattribute");
  marcarCotejo("check-textcontent");
});

// ──────────────────────────────────────────────
// PARTE B — Administrador de noticias
// ──────────────────────────────────────────────

const formAdd   = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag    = document.querySelector("#inpTag");
const lista     = document.querySelector("#lista");
const inpBuscar = document.querySelector("#inpBuscar");

// ✅ createElement — crea un <li> con todo su contenido
//    Se usa textContent en partes críticas (Opción 3 de seguridad — OWASP XSS)
function crearItem(titulo, tag) {
  // ✅ createElement
  const li = document.createElement("li");
  li.className = "item";

  // Estructura interior (esqueleto seguro con innerHTML de strings fijos)
  li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">⭐ Destacar</button>
      <button data-action="delete">🗑 Eliminar</button>
    </div>
  `;

  // ✅ textContent para datos del usuario → previene XSS (OWASP)
  li.querySelector(".item__title").textContent = titulo;
  li.querySelector(".pill").textContent        = tag;
  li.querySelector(".muted").textContent       = `Creado: ${new Date().toLocaleString("es-MX")}`;

  return li;
}

// ✅ Evento submit — agrega noticias con prepend
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal = inpTitulo.value.trim();
  const tagVal    = inpTag.value.trim();
  if (!tituloVal || !tagVal) return;

  const item = crearItem(tituloVal, tagVal);

  // ✅ prepend — inserta al inicio de la lista
  lista.prepend(item);

  formAdd.reset();
  inpTitulo.focus();

  marcarCotejo("check-createelement");
  marcarCotejo("check-prepend");
});

// ──────────────────────────────────────────────
// ✅ DELEGACIÓN DE EVENTOS — un solo listener en <ul>
// Maneja clics de todos los botones de items hijos
// ──────────────────────────────────────────────
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;                           // clic fuera de botón

  const li     = e.target.closest(".item");
  const action = btn.dataset.action;

  if (action === "delete") {
    // ✅ remove() — elimina el nodo del DOM
    li.remove();
    marcarCotejo("check-remove");
  }

  if (action === "toggle") {
    // ✅ classList.toggle en items dinámicos
    li.classList.toggle("destacada");
    marcarCotejo("check-classlist");
    marcarCotejo("check-delegacion");
  }
});

// ──────────────────────────────────────────────
// PARTE C — Opción 1: Búsqueda local (filtrar por texto)
// Usa el evento `input` — MDN: HTMLElement/input_event
// ──────────────────────────────────────────────
inpBuscar.addEventListener("input", () => {
  const query = inpBuscar.value.trim().toLowerCase();

  // querySelectorAll devuelve todos los <li> actuales
  const items = lista.querySelectorAll(".item");

  items.forEach(item => {
    const tituloItem = item.querySelector(".item__title").textContent.toLowerCase();
    const tagItem    = item.querySelector(".pill").textContent.toLowerCase();
    const coincide   = tituloItem.includes(query) || tagItem.includes(query);

    // Muestra u oculta el item según coincidencia
    if (coincide) {
      item.classList.remove("oculto");
    } else {
      item.classList.add("oculto");
    }
  });
});

// ──────────────────────────────────────────────
// Lista de cotejo interactiva (UI helper)
// ──────────────────────────────────────────────

// Inyectar badge y panel de cotejo
document.body.insertAdjacentHTML("beforeend", `
  <button id="checklist-badge" onclick="toggleChecklist()">✅ Lista de cotejo</button>
  <div id="checklist-panel">
    <h3>Lista de cotejo</h3>
    <div class="check-item" id="check-queryselector">
      <div class="check-dot ok"></div>
      <span>querySelector / getElementById</span>
    </div>
    <div class="check-item" id="check-textcontent">
      <div class="check-dot"></div>
      <span>textContent (actualizar contenido)</span>
    </div>
    <div class="check-item" id="check-setattribute">
      <div class="check-dot"></div>
      <span>setAttribute / img.src</span>
    </div>
    <div class="check-item" id="check-classlist">
      <div class="check-dot"></div>
      <span>classList (toggle/add/remove)</span>
    </div>
    <div class="check-item" id="check-createelement">
      <div class="check-dot"></div>
      <span>createElement + append/prepend</span>
    </div>
    <div class="check-item" id="check-prepend">
      <div class="check-dot"></div>
      <span>prepend (agregar al inicio)</span>
    </div>
    <div class="check-item" id="check-remove">
      <div class="check-dot"></div>
      <span>remove() (eliminar nodo)</span>
    </div>
    <div class="check-item" id="check-delegacion">
      <div class="check-dot"></div>
      <span>Delegación de eventos</span>
    </div>
  </div>
`);

// querySelector está demostrado desde el inicio — marcar inmediatamente
marcarCotejo("check-queryselector");

function toggleChecklist() {
  document.getElementById("checklist-panel").classList.toggle("visible");
}

function marcarCotejo(id) {
  const el = document.getElementById(id);
  if (el) el.querySelector(".check-dot").classList.add("ok");
}