import proveedorModel from '../models/proveedorModel.js';

export const getAll = async (req, res) => {
  try {
    const proveedores = await proveedorModel.getAll();
    res.status(200).json(proveedores);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const proveedor = await proveedorModel.getById(req.params.id);
    if (!proveedor) return res.status(404).json({ error: 'Proveedor no encontrado' });
    res.status(200).json(proveedor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    const proveedor = await proveedorModel.create(req.body);
    res.status(201).json(proveedor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const proveedor = await proveedorModel.update(req.params.id, req.body);
    if (!proveedor) return res.status(404).json({ error: 'Proveedor no encontrado' });
    res.status(200).json(proveedor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const proveedor = await proveedorModel.remove(req.params.id);
    if (!proveedor) return res.status(404).json({ error: 'Proveedor no encontrado' });
    res.status(200).json({ message: 'Proveedor eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
