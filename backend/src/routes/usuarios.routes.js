const express = require("express");
const router = express.Router();
const Usuario = require("../models/Usuario.js");
const Publicacion = require("../models/Publicacion.js");
const { Op } = require("sequelize");

router.get("/", async (req, res, next) => {
  try {
    const q = (req.query.q || "").trim();
    const pagina = Math.max(1, parseInt(req.query.pagina) || 1);
    const limite = Math.max(1, Math.min(100, parseInt(req.query.limite) || 10));
    const where = {};
    if (q) {
      where[Op.or] = [
        { nombre: { [Op.like]: `%${q}%` } },
        { correo: { [Op.like]: `%${q}%` } },
        { ciudad: { [Op.like]: `%${q}%` } },
      ];
    }
    const usuarios = await Usuario.findAll({
      where,
      order: [["id", "ASC"]],
      offset: (pagina - 1) * limite,
      limit: limite,
    });
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const u = await Usuario.findByPk(req.params.id);
    if (!u)
      return res
        .status(404)
        .json({ error: true, mensaje: "Usuario no encontrado" });
    res.json(u);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { nombre, correo, ciudad } = req.body;
    const nuevo = await Usuario.create({ nombre, correo, ciudad });
    res.status(201).json(nuevo);
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError")
      return res.status(409).json({
        error: true,
        mensaje: err.errors[0].message || "Correo repetido",
      });
    if (err.name === "SequelizeValidationError")
      return res
        .status(400)
        .json({ error: true, mensaje: err.errors[0].message });
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const u = await Usuario.findByPk(req.params.id);
    if (!u)
      return res
        .status(404)
        .json({ error: true, mensaje: "Usuario no encontrado" });
    const { nombre, correo, ciudad } = req.body;
    if (nombre !== undefined) u.nombre = nombre;
    if (correo !== undefined) u.correo = correo;
    if (ciudad !== undefined) u.ciudad = ciudad;
    await u.save();
    res.json(u);
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError")
      return res.status(409).json({
        error: true,
        mensaje: err.errors[0].message || "Correo repetido",
      });
    if (err.name === "SequelizeValidationError")
      return res
        .status(400)
        .json({ error: true, mensaje: err.errors[0].message });
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const u = await Usuario.findByPk(req.params.id);
    if (!u)
      return res
        .status(404)
        .json({ error: true, mensaje: "Usuario no encontrado" });
    await u.destroy();
    res.json({ error: false, mensaje: "Eliminado" });
  } catch (err) {
    next(err);
  }
});

router.get("/:id/publicaciones", async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario)
      return res
        .status(404)
        .json({ error: true, mensaje: "Usuario no encontrado" });

    const pagina = Math.max(1, parseInt(req.query.pagina) || 1);
    const limite = Math.max(1, Math.min(100, parseInt(req.query.limite) || 10));
    const q = (req.query.q || "").trim();

    const where = { usuarioId: usuario.id };
    if (q) {
      const { Op } = require("sequelize");
      where[Op.or] = [
        { titulo: { [Op.like]: `%${q}%` } },
        { cuerpo: { [Op.like]: `%${q}%` } },
      ];
    }
    const publicaciones = await Publicacion.findAll({
      where,
      order: [["id", "ASC"]],
      offset: (pagina - 1) * limite,
      limit: limite,
    });
    res.json(publicaciones);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
