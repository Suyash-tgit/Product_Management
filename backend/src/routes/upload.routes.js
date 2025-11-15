const controller = require("../controllers/upload.controller");
const { verifyToken } = require("../middleware/auth.jwt");
const { uploadCsv } = require("../middleware/upload.middleware");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  // Protected route, uses 'uploadCsv' middleware
  app.post(
    "/api/upload/products",
    [verifyToken, uploadCsv.single("file")], // 'file' is the field name
    controller.bulkUpload
  );
};