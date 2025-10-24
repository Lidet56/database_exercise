// === === Question 2 === ===
// SQL query to create the "products" table
const productsQuery = `
    CREATE TABLE IF NOT EXISTS products(
      product_id INT AUTO_INCREMENT PRIMARY KEY,
      product_url VARCHAR(255) NOT NULL,
      product_name VARCHAR(255) NOT NULL
    )`;

// This table holds basic product information — an ID, a link (URL), and the name.Each product gets a unique product_id, which will be referenced by other tables.


const usersQuery = `
    CREATE TABLE IF NOT EXISTS users(
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      user_name VARCHAR(255) NOT NULL,
      user_password VARCHAR(255) NOT NULL
    )`;
//This table stores user accounts. Each user has a unique user_id, a name, and a password. Later, the orders table will connect each order to a user_id.


const productDescriptionQuery = `
    CREATE TABLE IF NOT EXISTS product_description(
      description_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      product_brief_description VARCHAR(255) NOT NULL,
      product_full_description VARCHAR(255) NOT NULL,
      product_img VARCHAR(255) NOT NULL,
      product_link VARCHAR(255) NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(product_id)
    )`;

//This table adds more detailed information about each product.The product_id is a foreign key linking back to the products table, ensuring data consistency —each description must belong to a valid product.


const productPriceQuery = `
    CREATE TABLE IF NOT EXISTS product_price(
      price_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      starting_price DECIMAL NOT NULL,
      price_range VARCHAR(255) NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(product_id)
    )`;
// This table manages product pricing.starting_price keeps a numeric value, while price_range allows descriptive ranges (like “$50–$75”).The foreign key ensures every price record belongs to an existing product.

const ordersQuery = `
    CREATE TABLE IF NOT EXISTS orders(
      order_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      user_id INT,
      FOREIGN KEY (product_id) REFERENCES products(product_id),
      FOREIGN KEY (user_id) REFERENCES users(user_id)
    )`;

    //This table connects users with products they ordered.It ties together product_id (from products) and user_id (from users) using foreign keys,creating relationships across the database.



// === === Question 3 === ===
// Inserts a new product into the "products" table
const insertProductsQuery = `
    INSERT INTO 
    products(product_url, product_name)
    VALUES (?, ?)`;

// Inserts a new user into the "users" table
const insertUsersQuery = `
    INSERT INTO 
    users(user_name, user_password)
    VALUES (?, ?)`;// called query parameter
    

// Inserts a product description linked to a specific product
const insertProductDescriptionQuery = `
    INSERT INTO
    product_description( product_id, 
     product_brief_description, 
     product_full_description, 
    product_img, product_link)
    VALUES (?, ?, ?, ?, ?)`;

//Inserts a price entry linked to a specific product
const insertProductPriceQuery = `
    INSERT INTO
    product_price(product_id, 
     starting_price, price_range)
    VALUES (?, ?, ?)`;

//// Inserts an order made by a user for a product
const insertOrdersQuery = `
    INSERT INTO
    orders(product_id, user_id)
    VALUES (?, ?)`;

// SQL SELECT QUERY - SHOW ALL TABLES DATA
//Joins all tables together to show full combined data
const showTablesQuery = `
  SELECT 
    products.product_id,
    products.product_name,
    products.product_url,

    product_description.description_id,
    product_description.product_brief_description,
    product_description.product_full_description,
    product_description.product_img,
    product_description.product_link,

    product_price.price_id,
    product_price.starting_price,
    product_price.price_range,

    users.user_id,
    users.user_name,
    users.user_password,

    orders.order_id
  
  FROM products
    LEFT JOIN product_description 
      ON products.product_id = product_description.product_id
    LEFT JOIN product_price 
      ON products.product_id = product_price.product_id
    LEFT JOIN orders 
      ON products.product_id = orders.product_id
    LEFT JOIN users 
      ON orders.user_id = users.user_id
`;

export default {
  productsQuery,   // Creates products table
  usersQuery, // Creates users table
  productDescriptionQuery,  // Creates product_description table
  productPriceQuery,   // Creates product_price table
  ordersQuery,   // Creates orders table
  insertProductsQuery,    // Insert new product
  insertProductDescriptionQuery,    // Insert new product description
  insertUsersQuery,     // Insert new user
  insertProductPriceQuery,  // Insert product price
  insertOrdersQuery,      // Insert new order
  showTablesQuery,     // Show combined results from all tables
};
