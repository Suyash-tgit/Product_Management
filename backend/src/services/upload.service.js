// const fs = require("fs");
// const path = require("path");
// const { parse } = require("fast-csv");
// const db = require("../models");
// const Product = db.Product;
// const Category = db.Category;

// exports.processBulkUpload = (filePath) => {
//   console.log(`Starting background processing for: ${filePath}`);
  
//   // Use a set to cache category lookups
//   const categoryCache = new Map();

//   fs.createReadStream(filePath)
//     .pipe(parse({ headers: true, trim: true }))
//     .on("error", (error) => {
//       console.error(`Error parsing CSV: ${error.message}`);
//       // Clean up the uploaded file
//       fs.unlinkSync(filePath);
//     })
//     .on("data", async (row) => {
//       // Row: { name: 'Product Name', price: '12.99', categoryName: 'Electronics' }
//       try {
//         let categoryId;

//         // Find or create category
//         if (categoryCache.has(row.categoryName)) {
//           categoryId = categoryCache.get(row.categoryName);
//         } else {
//           const [category] = await Category.findOrCreate({
//             where: { name: row.categoryName },
//             defaults: { name: row.categoryName }
//           });
//           categoryId = category.uniqueId;
//           categoryCache.set(row.categoryName, categoryId);
//         }

//         // Create product
//         await Product.create({
//           name: row.name,
//           price: parseFloat(row.price),
//           categoryId: categoryId,
//           // image: row.image_url || null // Optional
//         });

//       } catch (err) {
//         console.warn(`Skipping row due to error: ${err.message}`, row);
//       }
//     })
//     .on("end", (rowCount) => {
//       console.log(`Finished processing ${rowCount} rows`);
//       // Clean up the uploaded file
//       fs.unlink(filePath, (err) => {
//         if (err) console.error(`Failed to delete temp file: ${filePath}`, err);
//         else console.log(`Deleted temp file: ${filePath}`);
//       });
//     });
// }


const fs = require("fs");
const path = require("path");
const { parse } = require("fast-csv");
const db = require("../models");
const Product = db.Product;
const Category = db.Category;

exports.processBulkUpload = (filePath) => {
  // Use backticks for string interpolation
  console.log(`Starting background processing for: ${filePath}`);
  
  // Use a Map to cache category lookups for speed
  const categoryCache = new Map();

  fs.createReadStream(filePath)
    .pipe(parse({ headers: true, trim: true })) // 'headers: true' reads columns
    .on("error", (error) => {
      console.error(Error `parsing CSV: ${error.message}`);
      fs.unlinkSync(filePath); // Clean up temp file on error
    })
    .on("data", async (row) => {
      // Row: { name: 'Product Name', price: '12.99', categoryName: 'Electronics' }
      try {
        const { name, price, categoryName } = row;

        // *Validation Check*: Skip row if critical data is missing
        if (!name || !price || !categoryName) {
          console.warn('Skipping row: missing required data', row);
          return; // Skip this row and move to the next
        }

        let categoryId;

        // Find or create category
        if (categoryCache.has(categoryName)) {
          categoryId = categoryCache.get(categoryName);
        } else {
          const [category] = await Category.findOrCreate({
            where: { name: categoryName },
            defaults: { name: categoryName } // Create it if it doesn't exist
          });
          categoryId = category.uniqueId;
          categoryCache.set(categoryName, categoryId); // Save to cache
        }

        // Create product
        await Product.create({
          name: name,
          price: parseFloat(price),
          categoryId: categoryId,
        });

      } catch (err) {
        console.warn(`Skipping row due to database error: ${err.message}`, row);
      }
    })
    .on("end", (rowCount) => {
      console.log(`Finished processing ${rowCount} rows.`);
      // Clean up the uploaded file after processing
      fs.unlink(filePath, (err) => {
        if (err) console.error(`Failed to delete temp file: ${filePath}`, err);
        else console.log(`Deleted temp file: ${filePath}`);
      });
    });
};