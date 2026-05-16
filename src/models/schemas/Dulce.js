import { Schema } from 'mongoose';

const DulceSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del dulce es obligatorio'],
      trim: true,
    },
    precio: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0.01, 'El precio debe ser mayor a 0'],
    },
    stock: {
      type: Number,
      default: 0,
    },
    categoria: {
      type: Schema.Types.ObjectId,
      ref: 'Categoria',
    },
    proveedor: {
      type: Schema.Types.ObjectId,
      ref: 'Proveedor',
    },
  },
  { timestamps: true }
);

export default DulceSchema;
