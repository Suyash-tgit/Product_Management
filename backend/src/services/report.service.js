// const { format } = require("fast-csv");
// const db = require("../models");
// const Product = db.Product;
// const Category = db.Category;

// exports.generateProductReport = async (res) => {
//   const csvStream = format({ headers: true });

//   // Set response headers for CSV download
//   const filename = `products-report-${Date.now()}.csv`;
//   res.setHeader("Content-Type", "text/csv");
//   res.setHeader("Content-Disposition", attachment, `filename="${filename}"`);

//   // Pipe the CSV stream directly to the response
//   csvStream.pipe(res);

//   try {
//     // Find products in batches using a stream (if supported by Sequelize)
//     // For simplicity, we'll find all and write to stream
//     const products = await Product.findAll({
//       include: [{
//         model: Category,
//         as: "category",
//         attributes: ["name"],
//       }],
//       raw: true, // Get plain JSON objects
//       nest: true, // Nest the category object
//     });

//     if (products.length === 0) {
//       csvStream.end();
//       return;
//     }
    
//     // Write data
//     products.forEach((product) => {
//       csvStream.write({
//         ProductID: product.uniqueId,
//         ProductName: product.name,
//         Price: product.price,
//         Category: product.category.name,
//         ImageURL: product.image
//       });
//     });

//     csvStream.end();

//   } catch (err) {
//     console.error("Error generating report:", err);
//     csvStream.emit("error", err); // Send error to the stream
//     csvStream.end();
//   }
// };


const { format } = require("fast-csv");
const db = require("../models");
const Product = db.Product;
const Category = db.Category;

exports.generateProductReport = async (res) => {
  const csvStream = format({ headers: true });

  // Set response headers for CSV download
  const filename = `products-report-${Date.now()}.csv`;
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

  // Pipe the CSV stream directly to the response
  csvStream.pipe(res);

  try {
    const products = await Product.findAll({
      include: [{
        model: Category,
        as: "category",
        attributes: ["name"],
      }],
      raw: true, // Get plain JSON objects
      nest: true, // Nest the category object
    });

    if (products.length === 0) {
      csvStream.end();
      return;
    }
    
    // Write data
    products.forEach((product) => {
      csvStream.write({
        ProductID: product.uniqueId,
        ProductName: product.name,
        Price: product.price,
        Category: product.category.name,

        // --- THIS IS THE FIX ---
        // We use '|| ""' to ensure null or undefined values
        // become an empty string instead of a newline.
        ImageURL: product.image || "" 
      });
    });

    csvStream.end();

  } catch (err) {
    console.error("Error generating report:", err);
    csvStream.emit("error", err); // Send error to the stream
    csvStream.end();
  }
};