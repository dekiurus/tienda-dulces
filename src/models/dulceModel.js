import mongoose from 'mongoose';
import DulceSchema from './schemas/Dulce.js';

const Dulce = mongoose.model('Dulce', DulceSchema);

const getAll = () =>
  Dulce.find().populate('categoria').populate('proveedor');

const getById = (id) =>
  Dulce.findById(id).populate('categoria').populate('proveedor');

const create = (data) => Dulce.create(data);

const update = (id, data) =>
  Dulce.findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate('categoria')
    .populate('proveedor');

const remove = (id) => Dulce.findByIdAndDelete(id);

export default { getAll, getById, create, update, remove };
