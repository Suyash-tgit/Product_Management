const reportService = require("../services/report.service.js");

// GET /api/reports/products
exports.downloadProductReport = async (req, res) => {
  try {
    // The service handles setting headers and streaming the response
    await reportService.generateProductReport(res);
  } catch (err) {
    console.error("Failed to generate report:", err);
    // If headers are not sent, send an error.
    if (!res.headersSent) {
      res.status(500).send({ message: "Could not generate report.", error: err.message });
    }
  }
};