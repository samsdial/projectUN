const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// Conectar DB
connectDB();

// Middleware
app.use(express.json());

// Rutas
app.use("/api/usuarios", require("./routes/usuarioRoutes"));

// Ruta base
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});