// ─── Estado: array de objetos ─────────────────────────────────────────────────
const tasks = [];  // cada tarea: { id, text, done }
let nextId = 1;

// ─── Referencias DOM ──────────────────────────────────────────────────────────
const input      = document.getElementById('task-input');
const btnAdd     = document.getElementById('btn-add');
const errorMsg   = document.getElementById('error-msg');
const taskList   = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const countTotal = document.getElementById('count-total');
const countDone  = document.getElementById('count-done');

// ─── Agregar tarea ────────────────────────────────────────────────────────────
function addTask() {
  const text = input.value.trim();

  // Validación: no vacío
  if (!text) {
    errorMsg.textContent = '⚠ El campo no puede estar vacío.';
    input.classList.add('input-error');
    input.focus();
    return;
  }

  // Limpiar error
  errorMsg.textContent = '';
  input.classList.remove('input-error');

  // Guardar en el array
  tasks.push({ id: nextId++, text, done: false });

  // Limpiar input y re-renderizar
  input.value = '';
  render();
  input.focus();
}

// ─── Marcar/desmarcar como completada ────────────────────────────────────────
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  render();
}

// ─── Renderizar lista en el DOM ───────────────────────────────────────────────
function render() {
  // Vaciar lista actual
  taskList.innerHTML = '';

  // Estado vacío
  emptyState.style.display = tasks.length === 0 ? 'block' : 'none';

  // Construir ítems
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.dataset.id = task.id;

    li.innerHTML = `
      <div class="check-circle">
        <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
          <path d="M1 4L4 7L10 1" stroke="#0d0f0f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="task-text">${escapeHtml(task.text)}</span>
      <span class="task-index">#${String(index + 1).padStart(2, '0')}</span>
    `;

    // Toggle con classList
    li.addEventListener('click', () => toggleTask(task.id));

    taskList.appendChild(li);
  });

  // Actualizar contadores
  countTotal.textContent = tasks.length;
  countDone.textContent  = tasks.filter(t => t.done).length;
}

// ─── Sanitizar para evitar XSS ───────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── Eventos ──────────────────────────────────────────────────────────────────
btnAdd.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Limpiar error al tipear
input.addEventListener('input', () => {
  if (input.value.trim()) {
    errorMsg.textContent = '';
    input.classList.remove('input-error');
  }
});

// Render inicial
render();
