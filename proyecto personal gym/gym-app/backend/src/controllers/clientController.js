const supabase = require('../config/supabase');


 
// OBTENER CLIENTES
const getClients = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('cliente')
      .select(`
        *,
        persona (
          nombre,
          apellido1,
          apellido2,
          email,
          telefono
        )
      `);

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno'
    });

  }

};


// CREAR CLIENTE
const createClient = async (req, res) => {

  try {

    const {
      id_persona,
      peso,
      altura,
      objetivo
    } = req.body;

    const { data, error } = await supabase
      .from('cliente')
      .insert([
        {
          id_persona,
          peso,
          altura,
          objetivo
        }
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.status(201).json(data);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno'
    });

  }

};


// ACTUALIZAR CLIENTE

const updateClient = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      peso,
      altura,
      objetivo,
      estado_cliente
    } = req.body;

    const { data, error } = await supabase
      .from('cliente')
      .update({
        peso,
        altura,
        objetivo,
        estado_cliente
      })
      .eq('id_cliente', id)
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno'
    });

  }

};



// ELIMINAR CLIENTE

const deleteClient = async (req, res) => {

  try {

    const { id } = req.params;

    const { error } = await supabase
      .from('cliente')
      .delete()
      .eq('id_cliente', id);

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json({
      mensaje: 'Cliente eliminado'
    });

  } catch (error) {

    res.status(500).json({
      error: 'Error interno'
    });

  }

};


module.exports = {
  getClients,
  createClient,
  updateClient,
  deleteClient
};