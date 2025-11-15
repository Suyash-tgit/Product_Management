module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define("Product", {
    uniqueId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING, // Will store the path to the image
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2), // 10 total digits, 2 after decimal
      allowNull: false,
    },
    // The 'categoryId' foreign key is added automatically
    // by the association in 'src/models/index.js'
  });

  return Product;
};