const { Schema, model } = require("mongoose");

const contactSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es requerido.'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'El email es requerido.'],
      lowercase: true,
      trim: true
    },
    empresa: {
      type: String,
      trim: true,
      default: ''
    },
    telefono: {
      type: String,
      trim: true,
      default: ''
    },
    mensaje: {
      type: String,
      required: [true, 'El mensaje es requerido.'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Contact = model("Contact", contactSchema);

module.exports = Contact;
