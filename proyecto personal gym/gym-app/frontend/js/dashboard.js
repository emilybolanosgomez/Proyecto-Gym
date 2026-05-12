const token = localStorage.getItem('token');

const user = JSON.parse(
  localStorage.getItem('user')
);

if (!token) {
  window.location.href = './login.html';
}

document.getElementById('welcome').textContent =
  `Bienvenida ${user.nombre}`;


document.getElementById('logoutBtn')
.addEventListener('click', () => {

  localStorage.removeItem('token');

  localStorage.removeItem('user');

  window.location.href = './login.html';

});

document.addEventListener('DOMContentLoaded', async () => {

  try {

    const res = await fetch('http://localhost:3000/api/clientes/stats');
    const data = await res.json();

    // Cambiar número de clientes
    document.querySelector('.stat-card p').textContent = data.totalClientes;

  } catch (error) {
    console.log(error);
  }

});