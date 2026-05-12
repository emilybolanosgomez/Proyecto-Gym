// OBTENER USUARIO
const usuario = JSON.parse(
  localStorage.getItem('usuario')
);



// NO LOGIN
if (!usuario) {


// SOLO ADMIN
if (usuario.rol !== 'admin') {

  alert('No autorizado');

  window.location.href =
    './login.html';

}

  window.location.href =
    './login.html';

}


// LOGOUT
function logout() {

  localStorage.removeItem('token');

  localStorage.removeItem('usuario');

  window.location.href =
    './login.html';

}