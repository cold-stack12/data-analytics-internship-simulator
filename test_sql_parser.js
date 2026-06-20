import { executeSQL } from './js/db.js';

const queries = [
  // Query 1: Top Products
  `SELECT p.product_name, SUM(od.quantity) AS total_qty FROM products p JOIN order_details od ON p.product_id = od.product_id GROUP BY p.product_name`,
  `SELECT product_name, SUM(quantity) FROM products JOIN order_details ON products.product_id=order_details.product_id GROUP BY product_name`,
  `SELECT p.product_name, sum(od.quantity) as total_qty FROM products AS p JOIN order_details AS od ON p.product_id= od.product_id GROUP BY p.product_name`,
  
  // Query 2: Regional Revenue
  `SELECT c.region, SUM(od.quantity * od.unit_price) AS revenue FROM customers c JOIN orders o ON c.customer_id = o.customer_id JOIN order_details od ON o.order_id = od.order_id GROUP BY c.region`,
  `SELECT region, SUM(quantity * price) FROM customers JOIN orders ON customers.customer_id = orders.customer_id JOIN order_details ON orders.order_id = order_details.order_id JOIN products ON order_details.product_id = products.product_id GROUP BY region`,
  
  // Query 4: Monthly Trends
  `SELECT strftime('%Y-%m', o.order_date) AS month, SUM(od.quantity * od.unit_price) AS monthly_revenue FROM orders o JOIN order_details od ON o.order_id = od.order_id GROUP BY month`,
];

queries.forEach((q, idx) => {
  const res = executeSQL(q);
  if (res.success) {
    console.log(`Query ${idx + 1}: SUCCESS (${res.rows.length} rows)`);
  } else {
    console.log(`Query ${idx + 1}: FAILED - ${res.error}`);
  }
});
