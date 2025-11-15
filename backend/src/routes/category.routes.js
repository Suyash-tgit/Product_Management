const controller = require("../controllers/category.controller");
const { verifyToken } = require("../middleware/auth.jwt");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Public route
  app.get("/api/categories", controller.findAll);
  app.get("/api/categories/:id", controller.findOne);

  // Protected routes (requires token)
  app.post("/api/categories", [verifyToken], controller.create);
  app.put("/api/categories/:id", [verifyToken], controller.update);
  app.delete("/api/categories/:id", [verifyToken], controller.delete);
};