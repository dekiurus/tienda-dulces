import mongoose from 'mongoose';
import ProveedorSchema from './schemas/Proveedor.js';

const Proveedor = mongoose.model('Proveedor', ProveedorSchema);

const getAll = () => Proveedor.find();

const getById = (id) => Proveedor.findById(id);

const create = (data) => Proveedor.create(data);

const update = (id, data) =>
  Proveedor.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const remove = (id) => Proveedor.findByIdAndDelete(id);

export default { getAll, getById, create, update, remove };
