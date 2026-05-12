const token = localStorage.getItem('token');

if (!token) {
  window.location.href = './login.html';
}

const API_URL = 'http://localhost:3000/api';

const clientsTable = document.getElementById('clientsTable');

const clientForm = document.getElementById('clientForm');


// LOGOUT
document.getElementById('logoutBtn')
.addEventListener('click', () => {

  localStorage.removeItem('token');

  localStorage.removeItem('user');

  window.location.href = './login.html';

});


// OBTENER CLIENTES
const getClients = async () => {

  try {

    const response = await fetch(
      `${API_URL}/clientes`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    clientsTable.innerHTML = '';

    data.forEach(client => {

      clientsTable.innerHTML += `
        <tr>

          <td>
            ${client.persona.nombre}
            ${client.persona.apellido1}
          </td>

          <td>
            ${client.persona.email}
          </td>

          <td>
            ${client.persona.telefono || '-'}
          </td>

          <td>

            <button onclick="deleteClient('${client.id_cliente}')">
              Eliminar
            </button>

          </td>

        </tr>
      `;

    });

  } catch (error) {

    console.log(error);

  }

};


// CREAR CLIENTE
clientForm.addEventListener('submit', async (e) => {

  e.preventDefault();

  try {

    const registerResponse = await fetch(
      `${API_URL}/auth/register`,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          nombre: document.getElementById('nombre').value,
          apellido1: document.getElementById('apellido1').value,
          apellido2: '',
          cedula: document.getElementById('cedula').value,
          telefono: document.getElementById('telefono').value,
          email: document.getElementById('email').value,
          direccion: '',
          fecha_nac: '2000-01-01',
          clave: document.getElementById('clave').value,
          rol: 'cliente'
        })
      }
    );

    const registerData = await registerResponse.json();

    if (!registerResponse.ok) {
      alert(registerData.error);
      return;
    }

    alert('Cliente agregado correctamente');

    clientForm.reset();

    getClients();

  } catch (error) {

    console.log(error);

    alert('Error al crear cliente');

  }

});


// ELIMINAR CLIENTE
const deleteClient = async (id) => {

  const confirmDelete = confirm('¿Eliminar cliente?');

  if (!confirmDelete) return;

  try {

    await fetch(
      `${API_URL}/clientes/${id}`,
      {
        method: 'DELETE',

        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    getClients();

  } catch (error) {

    console.log(error);

  }

};


getClients();