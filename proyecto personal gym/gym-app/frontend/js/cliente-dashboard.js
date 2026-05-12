const token = localStorage.getItem('token');
const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!token || !usuario) {
  window.location.href = '../pages/login.html';
}

// INFO USUARIO
document.getElementById('nombreUsuario').textContent = usuario.nombre;
document.getElementById('emailUsuario').textContent = usuario.email;

// HEADERS JWT
const headers = {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${token}`
};

// LOGOUT
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = '../pages/login.html';
}


// RUTINAS (REALES)
async function cargarRutinas() {

  try {

    const res = await fetch('http://localhost:3000/api/rutinas', {
      headers
    });

    const data = await res.json();

    const lista = document.getElementById('rutinas');

    lista.innerHTML = "";

    data.forEach(r => {
      const li = document.createElement('li');
      li.textContent = r.nombre || "Rutina";
      lista.appendChild(li);
    });

  } catch (err) {
    console.log(err);
  }

}


// EJERCICIOS
async function cargarEjercicios() {

  try {

    const res = await fetch('http://localhost:3000/api/rutinas/ejercicios', {
      headers
    });

    const data = await res.json();

    const lista = document.getElementById('ejercicios');

    lista.innerHTML = "";

    data.forEach(e => {
      const li = document.createElement('li');
      li.textContent = e.nombre;
      lista.appendChild(li);
    });

  } catch (err) {
    console.log(err);
  }

}


// ASISTENCIAS
async function cargarAsistencias() {

  try {

    const res = await fetch('http://localhost:3000/api/asistencias', {
      headers
    });

    const data = await res.json();

    document.getElementById('asistencias').textContent =
      `Total: ${data.length}`;

  } catch (err) {
    console.log(err);
  }

}


// PAGOS
async function cargarPagos() {

  try {

    const res = await fetch('http://localhost:3000/api/pagos', {
      headers
    });

    const data = await res.json();

    document.getElementById('pagos').textContent =
      data.length > 0 ? "Pagos al día 💳" : "Sin pagos registrados";

  } catch (err) {
    console.log(err);
  }

}


// PROGRESO
async function cargarProgreso() {

  try {

    const res = await fetch('http://localhost:3000/api/progreso', {
      headers
    });

    const data = await res.json();

    document.getElementById('progreso').textContent =
      `Registros: ${data.length}`;

  } catch (err) {
    console.log(err);
  }

}


cargarRutinas();
cargarEjercicios();
cargarAsistencias();
cargarPagos();
cargarProgreso();