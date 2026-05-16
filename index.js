import 'dotenv/config';
import express from 'express';
import connectDB from './src/config/mongoose.js';
import categoriasRouter from './src/routes/categorias.js';
import proveedoresRouter from './src/routes/proveedores.js';
import dulcesRouter from './src/routes/dulces.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Rutas
app.use('/api/categorias', categoriasRouter);
app.use('/api/proveedores', proveedoresRouter);
app.use('/api/dulces', dulcesRouter);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: '🍬 API Tienda de Dulces funcionando correctamente' });
});

// Conectar a MongoDB y arrancar servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
});
