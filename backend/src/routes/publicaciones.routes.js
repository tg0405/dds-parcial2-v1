const express = require("express");
const router = express.Router();
const Publicacion = require("../models/Publicacion.js");
const Usuario = require("../models/Usuario.js");
const Comentario = require("../models/Comentario.js");
const { Op } = require("sequelize");

router.get("/", async (req, res, next) => {
  try {
    const q = (req.query.q || "").trim();
    const usuarioId = req.query.usuarioId
      ? parseInt(req.query.usuarioId)
      : undefined;
    const pagina = Math.max(1, parseInt(req.query.pagina) || 1);
    const limite = Math.max(1, Math.min(100, parseInt(req.query.limite) || 10));

    const where = {};
    if (usuarioId) where.usuarioId = usuarioId;
    if (q)
      where[Op.or] = [
        { titulo: { [Op.like]: `%${q}%` } },
        { cuerpo: { [Op.like]: `%${q}%` } },
      ];
    if (req.query.titulo) where.titulo = { [Op.like]: `%${req.query.titulo}%` };
    if (req.query.cuerpo) where.cuerpo = { [Op.like]: `%${req.query.cuerpo}%` };

    const items = await Publicacion.findAll({
      where,
      order: [["id", "ASC"]],
      offset: (pagina - 1) * limite,
      limit: limite,
    });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const p = await Publicacion.findByPk(req.params.id);
    if (!p)
      return res
        .status(404)
        .json({ error: true, mensaje: "Publicación no encontrada" });
    res.json(p);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { usuarioId, titulo, cuerpo } = req.body;
    const usuario = await Usuario.findByPk(usuarioId);
    if (!usuario)
      return res
        .status(400)
        .json({ error: true, mensaje: "usuarioId no existe" });
    const nueva = await Publicacion.create({ usuarioId, titulo, cuerpo });
    res.status(201).json(nueva);
  } catch (err) {
    if (err.name === "SequelizeValidationError")
      return res
        .status(400)
        .json({ error: true, mensaje: err.errors[0].message });
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const p = await Publicacion.findByPk(req.params.id);
    if (!p)
      return res
        .status(404)
        .json({ error: true, mensaje: "Publicación no encontrada" });
    const { titulo, cuerpo } = req.body;
    if (titulo !== undefined) p.titulo = titulo;
    if (cuerpo !== undefined) p.cuerpo = cuerpo;
    await p.save();
    res.json(p);
  } catch (err) {
    if (err.name === "SequelizeValidationError")
      return res
        .status(400)
        .json({ error: true, mensaje: err.errors[0].message });
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const p = await Publicacion.findByPk(req.params.id);
    if (!p)
      return res
        .status(404)
        .json({ error: true, mensaje: "Publicación no encontrada" });
    await p.destroy();
    res.json({ error: false, mensaje: "Eliminada" });
  } catch (err) {
    next(err);
  }
});

router.get("/:id/comentarios", async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub)
      return res
        .status(404)
        .json({ error: true, mensaje: "Publicación no encontrada" });

    const comentarios = await Comentario.findAll({
      where: { publicacionId: pub.id },
      order: [["id", "ASC"]],
    });
    res.json(comentarios);
  } catch (err) {
    next(err);
  }
});

router.post("/:id/comentarios", async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub)
      return res
        .status(404)
        .json({ error: true, mensaje: "Publicación no encontrada" });
    const { nombre, correo, cuerpo } = req.body;
    const nuevo = await Comentario.create({
      nombre,
      correo,
      cuerpo,
      publicacionId: pub.id,
    });
    res.status(201).json(nuevo);
  } catch (err) {
    if (err.name === "SequelizeValidationError")
      return res
        .status(400)
        .json({ error: true, mensaje: err.errors[0].message });
    next(err);
  }
});

module.exports = router;
