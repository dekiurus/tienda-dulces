import mongoose from 'mongoose';
import CategoriaSchema from './schemas/Categoria.js';

const Categoria = mongoose.model('Categoria', CategoriaSchema);

const getAll = () => Categoria.find();

const getById = (id) => Categoria.findById(id);

const create = (data) => Categoria.create(data);

const update = (id, data) =>
  Categoria.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const remove = (id) => Categoria.findByIdAndDelete(id);

export default { getAll, getById, create, update, remove };
