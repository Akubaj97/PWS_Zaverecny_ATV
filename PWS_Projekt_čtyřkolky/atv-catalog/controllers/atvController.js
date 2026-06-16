const Atv  = require("../models/Atv");
const fs   = require("fs");
const path = require("path");

exports.index = async (req, res) => {
  const atvs = await Atv.find().sort({ createdAt: -1 });
  res.render("animals/index", { atvs });
};

exports.newForm = (req, res) => res.render("animals/new", { error: null });

exports.create = async (req, res) => {
  try {
    const { model, znacka, vykon, objem, rok, popis } = req.body;
    const obrazek = req.file ? req.file.filename : null;
    await Atv.create({ model, znacka, vykon, objem, rok, popis, obrazek });
    res.redirect("/atvs");
  } catch (err) {
    res.render("animals/new", { error: err.message });
  }
};

exports.show = async (req, res) => {
  const atv = await Atv.findById(req.params.id);
  if (!atv) return res.status(404).send("Čtyřkolka nenalezena");
  res.render("animals/show", { atv });
};

exports.editForm = async (req, res) => {
  const atv = await Atv.findById(req.params.id);
  if (!atv) return res.status(404).send("Čtyřkolka nenalezena");
  res.render("animals/edit", { atv });
};

exports.update = async (req, res) => {
  const atv = await Atv.findById(req.params.id);
  if (!atv) return res.status(404).send("Čtyřkolka nenalezena");
  const { model, znacka, vykon, objem, rok, popis } = req.body;
  if (req.file) {
    if (atv.obrazek) {
      const old = path.join(__dirname, "../public/uploads", atv.obrazek);
      if (fs.existsSync(old)) fs.unlinkSync(old);
    }
    atv.obrazek = req.file.filename;
  }
  Object.assign(atv, { model, znacka, vykon, objem, rok, popis });
  await atv.save();
  res.redirect(`/atvs/${atv._id}`);
};

exports.destroy = async (req, res) => {
  const atv = await Atv.findByIdAndDelete(req.params.id);
  if (atv && atv.obrazek) {
    const img = path.join(__dirname, "../public/uploads", atv.obrazek);
    if (fs.existsSync(img)) fs.unlinkSync(img);
  }
  res.redirect("/atvs");
};
