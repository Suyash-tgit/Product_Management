const controller = require("../controllers/product.controller");
const { verifyToken } = require("../middleware/auth.jwt");
const { uploadImage } = require("../middleware/upload.middleware");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Public routes
  app.get("/api/products", controller.findAll); // The main list API
  app.get("/api/products/:id", controller.findOne);

  // Protected routes
  // 'uploadImage.single('image')' handles the file upload
  app.post(
    "/api/products",
    [verifyToken, uploadImage.single("image")],
    controller.create
  );
  
  app.put(
    "/api/products/:id",
    [verifyToken, uploadImage.single("image")],
    controller.update
  );

  app.delete("/api/products/:id", [verifyToken], controller.delete);
};