// app.js - frontend para consumir la API REST
const apiBase = '/api/equipos';

const form = document.getElementById('equipo-form');
const tableBody = document.querySelector('#equipos-table tbody');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const formTitle = document.getElementById('form-title');
const searchInput = document.getElementById('search');

async function loadEquipos(){
  try{
    const res = await fetch(apiBase);
    const data = await res.json();
    renderTable(data);
  }catch(err){
    console.error('Error cargando equipos', err);
  }
}

function renderTable(equipos){
  tableBody.innerHTML = '';
  const q = searchInput.value.trim().toLowerCase();
  const filtered = equipos.filter(e => {
    if(!q) return true;
    return (e.nombre || '').toLowerCase().includes(q) || (e.pais || '').toLowerCase().includes(q);
  });

  filtered.forEach(e => {
    const tr = document.createElement('tr');

    const imgTd = document.createElement('td');
    const img = document.createElement('img');
    img.src = e.crestUrl || 'https://via.placeholder.com/40?text=Esc';
    img.alt = e.nombre || 'Escudo';
    imgTd.appendChild(img);

    tr.appendChild(imgTd);
    tr.appendChild(td(e.nombre));
    tr.appendChild(td(e.pais));
    tr.appendChild(td(e.fundado || ''));
    tr.appendChild(td(e.estadio || ''));
    tr.appendChild(td(e.director_tecnico || ''));
    tr.appendChild(td(e.titulos || 0));

    const actionsTd = document.createElement('td');
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Editar';
    editBtn.className = 'edit';
    editBtn.onclick = () => editEquipo(e);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Eliminar';
    delBtn.className = 'delete';
    delBtn.onclick = () => deleteEquipo(e._id);

    const container = document.createElement('div');
    container.className = 'actions-btns';
    container.appendChild(editBtn);
    container.appendChild(delBtn);
    actionsTd.appendChild(container);

    tr.appendChild(actionsTd);

    tableBody.appendChild(tr);
  });
}

function td(text){ const cell = document.createElement('td'); cell.textContent = text; return cell; }

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  submitBtn.disabled = true;
  const id = document.getElementById('equipo-id').value;
  const payload = {
    nombre: document.getElementById('nombre').value,
    pais: document.getElementById('pais').value,
    fundado: Number(document.getElementById('fundado').value) || undefined,
    estadio: document.getElementById('estadio').value,
    director_tecnico: document.getElementById('director_tecnico').value,
    titulos: Number(document.getElementById('titulos').value) || 0,
    crestUrl: document.getElementById('crestUrl').value
  };

  try{
    if(id){
      const res = await fetch(apiBase + '/' + id, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('Error actualizando');
    }else{
      const res = await fetch(apiBase, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('Error creando');
    }
    resetForm();
    await loadEquipos();
  }catch(err){
    alert('Ocurrió un error: ' + err.message);
    console.error(err);
  }finally{
    submitBtn.disabled = false;
  }
});

resetBtn.addEventListener('click', resetForm);

function resetForm(){
  form.reset();
  document.getElementById('equipo-id').value = '';
  formTitle.textContent = 'Crear equipo';
  submitBtn.textContent = 'Guardar';
}

function editEquipo(e){
  document.getElementById('equipo-id').value = e._id;
  document.getElementById('nombre').value = e.nombre || '';
  document.getElementById('pais').value = e.pais || '';
  document.getElementById('fundado').value = e.fundado || '';
  document.getElementById('estadio').value = e.estadio || '';
  document.getElementById('director_tecnico').value = e.director_tecnico || '';
  document.getElementById('titulos').value = e.titulos || 0;
  document.getElementById('crestUrl').value = e.crestUrl || '';
  formTitle.textContent = 'Editar equipo';
  submitBtn.textContent = 'Actualizar';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteEquipo(id){
  if(!confirm('¿Eliminar este equipo?')) return;
  try{
    const res = await fetch(apiBase + '/' + id, { method: 'DELETE' });
    if(!res.ok) throw new Error('Error eliminando');
    await loadEquipos();
  }catch(err){
    alert('Ocurrió un error: ' + err.message);
  }
}

searchInput.addEventListener('input', () => loadEquipos());

// Inicializar
loadEquipos();
