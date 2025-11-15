const uploadService = require("../services/upload.service");

// POST /api/upload/products
exports.bulkUpload = (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: "Please upload a CSV file." });
  }
  
  try {
    // * IMPORTANT *
    // We do NOT 'await' this. We start the process and return a response immediately.
    uploadService.processBulkUpload(req.file.path);
    
    res.status(202).send({
      message: "Upload accepted. File is being processed in the background.",
      file: req.file.originalname,
    });

  } catch (err) {
    res.status(500).send({
      message: "Failed to start upload process.",
      error: err.message
    });
  }
};