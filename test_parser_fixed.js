const tables = {
  products: [{ product_id: 101, product_name: "iPhone 15 Pro" }],
  customers: [{ customer_id: 1, customer_name: "Franchise A" }],
  orders: [{ order_id: 1001, customer_id: 1 }],
  order_details: [{ order_id: 1001, product_id: 101 }]
};

function executeSQL(query) {
  try {
    let noComments = query.replace(/\/\*[\s\S]*?\*\//g, '');
    noComments = noComments.split('\n')
                           .map(line => line.split('--')[0])
                           .join('\n');

    const cleaned = noComments.replace(/\s+/g, ' ').replace(/;$/, '').trim();
    const cleanedLower = cleaned.toLowerCase();

    if (!cleanedLower.startsWith('select')) {
      throw new Error("Syntax Error: Query must start with 'SELECT'");
    }
    if (!cleanedLower.includes('from')) {
      throw new Error("Syntax Error: Missing 'FROM' clause");
    }

    // ── Table and Column Validation ─────────────────────────────────────────
    const tableAliases = {};
    const tableNames = new Set();
    const sqlKeywords = ['join', 'on', 'where', 'group', 'order', 'left', 'right', 'inner', 'outer', 'limit', 'as', 'select', 'from', 'using', 'by', 'desc', 'asc', 'and', 'or', 'in', 'is', 'null', 'not', 'having'];
    
    // Parse tables and aliases using segment splitting to avoid regex overlap
    const segments = cleaned.split(/\b(?:from|join)\b/i);
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i].trim();
      const tokens = segment.split(/\s+/);
      if (tokens.length > 0 && tokens[0]) {
        // Strip any leading/trailing commas or parentheses from table name
        const tableName = tokens[0].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
        tableNames.add(tableName);
        
        let alias = null;
        if (tokens.length > 1) {
          const secondWord = tokens[1].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
          if (secondWord === 'as' && tokens.length > 2) {
            alias = tokens[2].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
          } else if (!sqlKeywords.includes(secondWord)) {
            alias = secondWord;
          }
        }
        
        if (alias && !sqlKeywords.includes(alias)) {
          tableAliases[alias] = tableName;
        }
        tableAliases[tableName] = tableName;
      }
    }

    const dbTables = ['products', 'customers', 'orders', 'order_details'];
    for (const tbl of tableNames) {
      if (!dbTables.includes(tbl)) {
        throw new Error(`Table Error: Table '${tbl}' does not exist`);
      }
    }

    // Schema column definitions
    const tableColumns = {
      products: ['product_id', 'product_name', 'category', 'price', 'brand', 'sku', 'rating', 'stock_quantity'],
      customers: ['customer_id', 'customer_name', 'email', 'region', 'country', 'city', 'customer_segment', 'join_date'],
      orders: ['order_id', 'customer_id', 'order_date', 'status', 'shipping_mode', 'payment_method', 'discount_applied'],
      order_details: ['order_detail_id', 'order_id', 'product_id', 'quantity', 'unit_price', 'discount_amount']
    };

    const ignoredWords = new Set([
      'select', 'from', 'join', 'on', 'where', 'group', 'by', 'order', 'desc', 'asc', 'limit', 'as', 
      'and', 'or', 'in', 'is', 'null', 'not', 'left', 'right', 'inner', 'outer', 'having',
      'sum', 'count', 'avg', 'min', 'max', 'substr', 'coalesce', 'round', 'date', 'strftime',
      'total_qty', 'total_revenue', 'revenue', 'total_spent', 'monthly_revenue', 'period', 'month'
    ]);

    // Strip string literals before column tokenization
    const queryWithoutStrings = cleaned.replace(/'[^']*'/g, "''").replace(/"[^"]*"/g, '""');

    // Tokenize and validate columns
    const colRegex = /\b([a-zA-Z0-9_]+)(?:\.([a-zA-Z0-9_]+))?\b/g;
    let colMatch;
    while ((colMatch = colRegex.exec(queryWithoutStrings)) !== null) {
      const word1 = colMatch[1];
      const word2 = colMatch[2];
      
      if (word2) {
        const prefixLower = word1.toLowerCase();
        const colLower = word2.toLowerCase();
        
        if (/^\d+$/.test(prefixLower) || /^\d+$/.test(colLower)) continue;
        
        const tableName = tableAliases[prefixLower];
        if (!tableName) {
          throw new Error(`Syntax Error: Table prefix or name '${word1}' is not defined in FROM/JOIN clauses`);
        }
        if (!tableColumns[tableName].includes(colLower)) {
          throw new Error(`Column Error: Column '${word2}' does not exist in table '${tableName}'`);
        }
      } else {
        const wordLower = word1.toLowerCase();
        if (/^\d+$/.test(wordLower)) continue;
        if (ignoredWords.has(wordLower)) continue;
        if (tableNames.has(wordLower)) continue;
        if (tableAliases[wordLower]) continue;
        
        let found = false;
        for (const tbl of tableNames) {
          if (tableColumns[tbl] && tableColumns[tbl].includes(wordLower)) {
            found = true;
            break;
          }
        }
        
        if (!found) {
          // Check if defined as an alias in SELECT clause
          const selectClause = cleanedLower.substring(0, cleanedLower.indexOf('from'));
          const aliasRegex = new RegExp(`\\bas\\s+${wordLower}\\b|\\b[^,\\s]+\\s+${wordLower}\\b`, 'i');
          if (aliasRegex.test(selectClause)) {
            continue;
          }
          throw new Error(`Column Error: Column '${word1}' does not exist in the queried tables`);
        }
      }
    }

    // ── Enforce Correct Joins and Tables for Targets ──────────────────────
    const stripped = cleanedLower.replace(/\b[a-zA-Z0-9_]+\./g, '');
    
    // Check which Week 1 target this query matches and enforce its joins/tables
    const isTopProducts = cleanedLower.includes('product_name') && (cleanedLower.includes('sum(quantity)') || cleanedLower.includes('sum(od.quantity)'));
    const isRegionalRevenue = cleanedLower.includes('region') && cleanedLower.includes('sum(') && (cleanedLower.includes('price') || cleanedLower.includes('revenue') || cleanedLower.includes('quantity'));
    const isHighValueCust = cleanedLower.includes('customer_name') && cleanedLower.includes('sum(');
    const isMonthlyTrends = cleanedLower.includes('date') || cleanedLower.includes('month') || cleanedLower.includes('substr');

    if (isTopProducts) {
      if (!tableNames.has('products') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must select from or join the 'products' and 'order_details' tables.");
      }
      const hasProductJoin = /product_id\s*=\s*product_id/i.test(stripped);
      if (!hasProductJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'products' and 'order_details' on their 'product_id' fields.");
      }
    } else if (isRegionalRevenue) {
      if (!tableNames.has('customers') || !tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'customers', 'orders', and 'order_details' tables to calculate regional revenue.");
      }
      const hasCustomerJoin = /customer_id\s*=\s*customer_id/i.test(stripped);
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasCustomerJoin || !hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'customers' to 'orders' on 'customer_id', and 'orders' to 'order_details' on 'order_id'.");
      }
    } else if (isHighValueCust) {
      if (!tableNames.has('customers') || !tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'customers', 'orders', and 'order_details' tables to calculate customer spending.");
      }
      const hasCustomerJoin = /customer_id\s*=\s*customer_id/i.test(stripped);
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasCustomerJoin || !hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'customers' to 'orders' on 'customer_id', and 'orders' to 'order_details' on 'order_id'.");
      }
    } else if (isMonthlyTrends) {
      if (!tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'orders' and 'order_details' tables to calculate monthly sales trends.");
      }
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'orders' and 'order_details' on their 'order_id' fields.");
      }
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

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
    console.log(`Query ${idx + 1}: SUCCESS`);
  } else {
    console.log(`Query ${idx + 1}: FAILED - ${res.error}`);
  }
});
