import categoriaModel from '../models/categoriaModel.js';

export const getAll = async (req, res) => {
  try {
    const categorias = await categoriaModel.getAll();
    res.status(200).json(categorias);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const categoria = await categoriaModel.getById(req.params.id);
    if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
    res.status(200).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    const categoria = await categoriaModel.create(req.body);
    res.status(201).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const categoria = await categoriaModel.update(req.params.id, req.body);
    if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
    res.status(200).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const categoria = await categoriaModel.remove(req.params.id);
    if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
    res.status(200).json({ message: 'Categoría eliminada correctamente' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
