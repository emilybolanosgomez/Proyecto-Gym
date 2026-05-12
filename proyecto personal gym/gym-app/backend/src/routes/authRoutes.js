const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');


// LOGIN
router.post('/login', async (req, res) => {

  try {

    const { email, clave } = req.body;


    // BUSCAR PERSONA
    const { data, error } = await supabase
      .from('persona')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !data) {

      return res.status(401).json({
        error: 'Usuario no encontrado'
      });

    }


    // VALIDAR CLAVE
    const passwordCorrecta =
      await bcrypt.compare(clave, data.clave);

    if (!passwordCorrecta) {

      return res.status(401).json({
        error: 'Clave incorrecta'
      });

    }


    // TOKEN
    const token = jwt.sign(

      {

        id: data.id_persona,

        rol: data.rol

      },

      process.env.JWT_SECRET,

      {

        expiresIn: '8h'

      }

    );


    // RESPUESTA
    res.json({

      token,

      usuario: {

        id: data.id_persona,

        nombre: data.nombre,

        apellido1: data.apellido1,

        rol: data.rol,

        email: data.email

      }

    });

  } catch (err) {

    res.status(500).json({

      error: err.message

    });

  }

});



// REGISTER
router.post('/register', async (req, res) => {

  try {

    const {

      nombre,
      apellido1,
      apellido2,
      cedula,
      telefono,
      email,
      direccion,
      fecha_nac,
      clave,
      rol,
      especialidad

    } = req.body;


    // ENCRIPTAR CLAVE
    const hashedPassword =
      await bcrypt.hash(clave, 10);



    // CREAR PERSONA
    const { data: personaData, error: personaError }
      = await supabase
        .from('persona')
        .insert([{

          nombre,
          apellido1,
          apellido2,
          cedula,
          telefono,
          email,
          direccion,
          fecha_nac,

          clave: hashedPassword,

          rol

        }])
        .select()
        .single();

    if (personaError) {

      return res.status(500).json({
        error: personaError.message
      });

    }


    // CLIENTE

    if (rol === 'cliente') {

      await supabase
        .from('cliente')
        .insert([{

          id_persona:
            personaData.id_persona

        }]);

    }



    // ENTRENADOR
    if (rol === 'entrenador') {

      await supabase
        .from('entrenador')
        .insert([{

          id_persona:
            personaData.id_persona,

          especialidad

        }]);

    }


    // TOKEN
    const token = jwt.sign(

      {

        id: personaData.id_persona,

        rol: personaData.rol

      },

      process.env.JWT_SECRET,

      {

        expiresIn: '8h'

      }

    );



    // RESPUESTA
    res.status(201).json({

      token,

      usuario: {

        id: personaData.id_persona,

        nombre: personaData.nombre,

        rol: personaData.rol,

        email: personaData.email

      }

    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


module.exports = router;