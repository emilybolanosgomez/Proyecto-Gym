const supabase = require('../config/supabase');
const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleware');

const {
  getClients,
  createClient,
  updateClient,
  deleteClient
} = require('../controllers/clientController');


// RUTAS CLIENTES
router.get('/', getClients);
router.post('/', verifyToken, createClient);
router.put('/:id', verifyToken, updateClient);
router.delete('/:id', verifyToken, deleteClient);


// STATS CLIENTES 
router.get('/stats', verifyToken, async (req, res) => {
  try {

    const { data: clientes, error } = await supabase
      .from('cliente')
      .select(`
        id_cliente,
        persona (
          nombre,
          apellido1,
          apellido2
        )
      `);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json({
      totalClientes: clientes.length
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;