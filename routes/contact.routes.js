const router = require("express").Router();
const Contact = require("../models/Contact.model");
const validator = require("validator");

// Función para sanitizar strings (prevenir XSS)
const sanitizeString = (str) => {
  if (typeof str !== 'string') return '';
  return validator.escape(validator.trim(str));
};

// POST /api/contact - Crear nuevo contacto
router.post("/", async (req, res, next) => {
  try {
    const { nombre, email, empresa, telefono, mensaje } = req.body;

    // Validación de tipos (prevenir NoSQL injection)
    if (typeof nombre !== 'string' || typeof email !== 'string' || typeof mensaje !== 'string') {
      return res.status(400).json({ 
        message: "Datos inválidos." 
      });
    }

    // Validación básica
    if (!nombre || !email || !mensaje) {
      return res.status(400).json({ 
        message: "Nombre, email y mensaje son campos requeridos." 
      });
    }

    // Validación de email
    if (!validator.isEmail(email)) {
      return res.status(400).json({ 
        message: "El email no es válido." 
      });
    }

    // Sanitizar inputs
    const sanitizedData = {
      nombre: sanitizeString(nombre),
      email: validator.normalizeEmail(email),
      empresa: empresa ? sanitizeString(empresa) : '',
      telefono: telefono ? sanitizeString(telefono) : '',
      mensaje: sanitizeString(mensaje)
    };

    // Validar longitudes máximas
    if (sanitizedData.nombre.length > 100 || sanitizedData.mensaje.length > 2000) {
      return res.status(400).json({ 
        message: "El nombre o mensaje excede la longitud máxima permitida." 
      });
    }

    const newContact = await Contact.create(sanitizedData);

    res.status(201).json({ 
      message: "Mensaje enviado correctamente. Te contactaremos en menos de 24h.",
      contact: newContact 
    });

  } catch (error) {
    next(error);
  }
});

// // GET /api/contact - Obtener todos los contactos (opcional, para admin)
// router.get("/", async (req, res, next) => {
//   try {
//     const contacts = await Contact.find().sort({ createdAt: -1 });
//     res.json(contacts);
//   } catch (error) {
//     next(error);
//   }
// });

module.exports = router;
