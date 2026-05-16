import dulceModel from '../models/dulceModel.js';
import ResumenTienda from '../models/ResumenTienda.js';

export const getAll = async (req, res) => {
  try {
    const dulces = await dulceModel.getAll();
    res.status(200).json(dulces);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const dulce = await dulceModel.getById(req.params.id);
    if (!dulce) return res.status(404).json({ error: 'Dulce no encontrado' });
    res.status(200).json(dulce);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    const dulce = await dulceModel.create(req.body);
    res.status(201).json(dulce);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const dulce = await dulceModel.update(req.params.id, req.body);
    if (!dulce) return res.status(404).json({ error: 'Dulce no encontrado' });
    res.status(200).json(dulce);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const dulce = await dulceModel.remove(req.params.id);
    if (!dulce) return res.status(404).json({ error: 'Dulce no encontrado' });
    res.status(200).json({ message: 'Dulce eliminado correctamente' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getResumen = async (req, res) => {
  try {
    const dulces = await dulceModel.getAll();
    const resumen = new ResumenTienda(dulces);

    const masEconomico = resumen.getMasEconomico();
    const masCostoso = resumen.getMasCostoso();

    res.status(200).json({
      totalDulces: dulces.length,
      stockTotal: resumen.getTotalStock(),
      masEconomico: masEconomico
        ? { nombre: masEconomico.nombre, precio: masEconomico.precio }
        : null,
      masCostoso: masCostoso
        ? { nombre: masCostoso.nombre, precio: masCostoso.precio }
        : null,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
