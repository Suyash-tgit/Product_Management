const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("../config/db.config.js");

console.log(dbConfig);
// 1. Initialize Sequelize
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool,
  logging: false, // Set to console.log to see SQL queries
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 2. Import and initialize models
db.User = require("./user.model.js")(sequelize, DataTypes);
db.Category = require("./category.model.js")(sequelize, DataTypes);
db.Product = require("./product.model.js")(sequelize, DataTypes);

// 3. Define relationships
// A Product belongs to one Category
db.Category.hasMany(db.Product, {
  foreignKey: {
    name: "categoryId",
    allowNull: false,
  },
  as: "products",
});
db.Product.belongsTo(db.Category, {
  foreignKey: {
    name: "categoryId",
    allowNull: false,
  },
  as: "category",
});

module.exports = db;