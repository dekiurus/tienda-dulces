import { Schema } from 'mongoose';

const ProveedorSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del proveedor es obligatorio'],
      trim: true,
    },
    telefono: {
      type: String,
      trim: true,
    },
    ciudad: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export default ProveedorSchema;
