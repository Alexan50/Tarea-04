// app.js
const express = require('express');
const app = express();
const port = 3300;

// Importar conexión a la BD
const db = require('./config/db');

// Middleware para manejar JSON
app.use(express.json());
// Servir archivos estáticos (carpeta "public")
app.use(express.static('public'));

// ==================== RUTA DE PRUEBA ====================
app.get('/', (req, res) => {
  res.send('Servidor corriendo y conectado a MySQL 🎉');
});


// ==================== CRUD de Productos ====================

// 📌 Crear producto (CREATE)
app.post('/productos', (req, res) => {
  const { nombre, precio, stock, imagen } = req.body;

  if (!nombre || !precio || !stock) {
    return res.status(400).json({ error: 'Faltan datos obligatorios (nombre, precio, stock)' });
  }

  const sql = 'INSERT INTO productos (nombre, precio, stock, imagen) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, precio, stock, imagen || ''], (err, result) => {
    if (err) {
      console.error('❌ Error al insertar producto:', err);
      return res.status(500).json({ error: 'Error al insertar producto' });
    }
    res.json({ message: '✅ Producto agregado correctamente', id: result.insertId });
  });
});


// 📌 Listar todos los productos (READ ALL)
app.get('/productos', (req, res) => {
  const sql = 'SELECT * FROM productos';
  db.query(sql, (err, rows) => {
    if (err) {
      console.error('❌ Error al obtener productos:', err);
      return res.status(500).json({ error: 'Error al obtener productos' });
    }
    res.json(rows);
  });
});


// 📌 Obtener un producto por ID (READ ONE)
app.get('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM productos WHERE id = ?';
  db.query(sql, [id], (err, rows) => {
    if (err) {
      console.error('❌ Error al obtener producto:', err);
      return res.status(500).json({ error: 'Error al obtener producto' });
    }
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(rows[0]);
  });
});


// 📌 Actualizar un producto por ID (UPDATE)
app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock, imagen } = req.body;

  const sql = 'UPDATE productos SET nombre = ?, precio = ?, stock = ?, imagen = ? WHERE id = ?';
  db.query(sql, [nombre, precio, stock, imagen || '', id], (err, result) => {
    if (err) {
      console.error('❌ Error al actualizar producto:', err);
      return res.status(500).json({ error: 'Error al actualizar producto' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({ message: '✅ Producto actualizado correctamente' });
  });
});


// 📌 Eliminar un producto por ID (DELETE)
app.delete('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM productos WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('❌ Error al eliminar producto:', err);
      return res.status(500).json({ error: 'Error al eliminar producto' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({ message: '✅ Producto eliminado correctamente' });
  });
});


// ==================== INICIAR SERVIDOR ====================
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
