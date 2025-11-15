const db = require("../models");
const Category = db.Category;

// POST /api/categories
exports.create = async (req, res) => {
  if (!req.body.name) {
    return res.status(400).send({ message: "Category name cannot be empty." });
  }
  try {
    const category = await Category.create({ name: req.body.name });
    res.status(201).send(category);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// GET /api/categories
exports.findAll = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.send(categories);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// GET /api/categories/:id
exports.findOne = async (req, res) => {
  const id = req.params.id; // This is the uniqueId
  try {
    const category = await Category.findByPk(id);
    if (category) {
      res.send(category);
    } else {
      res.status(404).send({ message: `Category not found with id=${id}` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// PUT /api/categories/:id
exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const [num] = await Category.update(req.body, { where: { uniqueId: id } });
    if (num == 1) {
      res.send({ message: "Category was updated successfully." });
    } else {
      res.status(404).send({ message: `Cannot update Category with id=${id}. Maybe not found or req.body is empty.`});
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// DELETE /api/categories/:id
exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    const num = await Category.destroy({ where: { uniqueId: id } });
    if (num == 1) {
      res.send({ message: "Category was deleted successfully!" });
    } else {
      res.status(404).send({ message: `Cannot delete Category with id=${id}. Maybe it was not found. `});
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};