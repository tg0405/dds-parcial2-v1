const express = require("express");
const router = express.Router();
const Comentario = require("../models/Comentario.js");

router.delete("/:id", async (req, res, next) => {
  try {
    const c = await Comentario.findByPk(req.params.id);
    if (!c)
      return res
        .status(404)
        .json({ error: true, mensaje: "Comentario no encontrado" });
    await c.destroy();
    res.json({ error: false, mensaje: "Eliminado" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
