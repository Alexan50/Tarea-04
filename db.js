// config/db.js
const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',   // cámbialo si usas otra cuenta
  password: '',   // pon tu contraseña de MySQL
  database: 'inventario_tienda'
});

connection.connect(err => {
  if (err) throw err;
  console.log("✅ Conectado a la base de datos MySQL");
});

module.exports = connection;
