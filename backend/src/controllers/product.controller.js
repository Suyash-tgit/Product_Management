const db = require("../models");
const productService = require("../services/product.service");
const Product = db.Product;

// POST /api/products
// Note: This assumes image is uploaded separately or path is provided
// I'll adjust this to use our uploadImage middleware for a single upload
exports.create = async (req, res) => {
  const { name, price, categoryId } = req.body;

  if (!name || !price || !categoryId) {
    return res.status(400).send({ message: "Name, price, and categoryId are required." });
  }

  let imagePath = null;
  if (req.file) {
    // We get 'req.file' from the 'uploadImage.single('image')' middleware
    // We store the web-accessible path
    imagePath = `/uploads/${req.file.filename}`;
  }

  try {
    const product = await Product.create({
      name,
      price: parseFloat(price),
      categoryId,
      image: imagePath
    });
    res.status(201).send(product);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// GET /api/products (The complex list API)
exports.findAll = async (req, res) => {
  try {
    // Delegate all logic to the service
    const result = await productService.getProducts(req.query);
    res.send(result);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// GET /api/products/:id
exports.findOne = async (req, res) => {
  const id = req.params.id; // uniqueId
  try {
    const product = await Product.findOne({
      where: { uniqueId: id },
      include: [{ model: db.Category, as: "category", attributes: ["name"] }]
    });
    if (product) {
      res.send(product);
    } else {
      res.status(404).send({ message: `Product not found with id=${id}` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// PUT /api/products/:id
exports.update = async (req, res) => {
  const id = req.params.id;
  
  let updateData = { ...req.body };
  if (req.file) {
    updateData.image = `/uploads/${req.file.filename}`;
  }

  try {
    const [num] = await Product.update(updateData, { where: { uniqueId: id } });
    if (num == 1) {
      res.send({ message: "Product was updated successfully." });
    } else {
      res.status(404).send({ message: `Cannot update Product with id=${id}.` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// DELETE /api/products/:id
exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    const num = await Product.destroy({ where: { uniqueId: id } });
    if (num == 1) {
      res.send({ message: "Product was deleted successfully!" });
    } else {
      res.status(404).send({ message: `Cannot delete Product with id=${id}.` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};