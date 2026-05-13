const Usuario = require("../models/Usuario");

// GET
exports.getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST
exports.createUsuario = async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    const saved = await usuario.save();
    res.json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT
exports.updateUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(usuario);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE
exports.deleteUsuario = async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Usuario eliminado" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};