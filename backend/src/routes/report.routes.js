const controller = require("../controllers/report.controller");
const { verifyToken } = require("../middleware/auth.jwt");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Protected route
  app.get(
    "/api/reports/products",
    [verifyToken],
    controller.downloadProductReport
  );
};