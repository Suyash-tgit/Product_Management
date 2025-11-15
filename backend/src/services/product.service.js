// src/services/product.service.js
const db = require("../models");
const { Op } = require("sequelize"); // Make sure Op is imported
const Product = db.Product;
const Category = db.Category;

// Helper to get pagination parameters
const getPagination = (page, size) => {
  const limit = size ? +size : 10;
  const offset = page ? (page - 1) * limit : 0;
  return { limit, offset };
};

// Helper to format paginated data
const getPagingData = (data, page, limit) => {
  const { count: totalItems, rows: products } = data;
  const currentPage = page ? +page : 1;
  const totalPages = Math.ceil(totalItems / limit);
  return { totalItems, products, totalPages, currentPage };
};

exports.getProducts = async (queryParams) => {
  const { page, size, sort, order, search } = queryParams;

  // 1. Pagination
  const { limit, offset } = getPagination(page, size);

  // 2. Sorting
  let sortOrder = [["price", "ASC"]]; 
  if (sort && order) {
    if (sort === 'price') {
      sortOrder = [["price", order.toUpperCase() === "DESC" ? "DESC" : "ASC"]];
    }
  }

  // --- 3. SEARCH (THE FIX) ---
  
  // *FIX 1*: Make the operator dialect-aware.
  // 'iLike' is for Postgres, 'like' is for MySQL.
  const likeOperator = process.env.DB_DIALECT === 'postgres' ? Op.iLike : Op.like;

  let searchCondition = {};
  if (search) {
    searchCondition = {
      [Op.or]: [
        { name: { [likeOperator]: `%${search}% `} },         // Search Product name
        { '$category.name$': { [likeOperator]: `%${search}%` } } // Search Category name
      ],
    };
  }

  try {
    const data = await Product.findAndCountAll({
      where: searchCondition,
      limit,
      offset,
      order: sortOrder,
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["name"], // Only include the category name
        },
      ],
      distinct: true,
      
      // *FIX 2*: This line is critical for complex joins with findAndCountAll.
      // It ensures the query is built correctly.
      subQuery: false 
    });

    // 4. Format the response
    const response = getPagingData(data, page, limit);
    return response;

  } catch (err) {
    // This is where the error is happening
    console.error("Error in getProducts service:", err);
    throw new Error("Error retrieving products.");
  }
};