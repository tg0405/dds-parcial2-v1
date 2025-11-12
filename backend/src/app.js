const express = require("express");
const cors = require("cors");
const sequelize = require("./db");
const Usuario = require("./models/Usuario");
const Publicacion = require("./models/Publicacion");
const Comentario = require("./models/Comentario");

const usuariosRoutes = require("./routes/usuarios.routes");
const publicacionesRoutes = require("./routes/publicaciones.routes");
const comentariosRoutes = require("./routes/comentarios.routes");

const port = 4000;
const app = express();
app.use(cors());
app.use(express.json());

sequelize
  .authenticate()
  .then(() => {
    console.log("Conexión exitosa a la base de datos");
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log("Tablas sincronizadas correctamente");
  })
  .catch((err) => console.error("Error de conexión o sincronización:", err));

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/publicaciones", publicacionesRoutes);
app.use("/api/comentarios", comentariosRoutes);

app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente");
});

app.use((req, res) => {
  res.status(404).json({ error: true, mensaje: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    error: true,
    mensaje: err.message || "Error interno del servidor",
  });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}/api`);
});
