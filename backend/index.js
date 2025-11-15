// require('dotenv').config();
const dotenv = require('dotenv');
dotenv.config();
console.log('---------------------------------------');
console.log(process.env);
console.log('---------------------------------------');

// Now that we've validated, we can safely import other modules
const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./src/models"); // Import database models

const app = express();
const PORT = process.env.PORT || 8080;

// --- 2. MIDDLEWARE ---

app.use(cors()); // Allow Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Serve static files (e.g., product images) from the 'uploads' folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- 3. ROUTES ---

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the product management API." });
});

// Load all application routes
require("./src/routes/auth.routes")(app);
require("./src/routes/category.routes")(app);
require("./src/routes/product.routes")(app);
require("./src/routes/upload.routes")(app);
require("./src/routes/report.routes")(app);

// This middleware must be defined after all other routes and app.use calls
app.use((err, req, res, next) => {
  console.error("--- UNHANDLED ERROR ---");
  console.error(err.stack);
  res.status(err.status || 500).send({ 
    message: err.message || "Something went wrong!",
    // Only show the stack trace in development
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// --- 5. START SERVER & DB CONNECTION ---

// *IMPROVEMENT: We will only start the server *after the database syncs
const startServer = async () => {
  try {
    // Sync all models with the database
    // Use { force: true } only in dev to drop and re-create tables
    
    await db.sequelize.sync(); 
    
    console.log("Database connected and synced successfully.");

    // Now, start the Express server
    app.listen(PORT, () => {
      console.log(`\nServer is running on port ${PORT}.`);
      console.log(`API available at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("--- FAILED TO START SERVER ---");
    console.error("Error syncing database:", err.message);
    process.exit(1); // Exit if the database connection fails
  }
};

// Call the function to start the application
startServer();