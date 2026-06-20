// Automated Test Suite for Data Analytics Virtual Internship Simulator
import { executeSQL } from './db.js';
import { ZamaniCleaningWorkspace } from './cleaningService.js';
// import { DashboardState } from './dashboardService.js';
import { PresentationState } from './presentationService.js';

export const runTests = () => {
  const results = [];

  const assert = (testName, condition, errorMessage) => {
    if (condition) {
      results.push({ name: testName, status: "PASS" });
    } else {
      results.push({ name: testName, status: "FAIL", error: errorMessage });
      console.error(`Test Fail [${testName}]: ${errorMessage}`);
    }
  };

  // Test 1: SQL Engine - SELECT All Products
  try {
    const res = executeSQL("SELECT * FROM products");
    assert(
      "SQL SELECT * Products count",
      res.success && res.rows.length === 40,
      `Expected 40 rows, got ${res.rows ? res.rows.length : 'error: ' + res.error}`
    );
    assert(
      "SQL SELECT * Products columns",
      res.columns.includes("product_name") && res.columns.includes("price"),
      "Missing expected columns product_name or price"
    );
  } catch (err) {
    assert("SQL SELECT * Products exception", false, err.message);
  }

  // Test 1b: SQL Engine - Comment Stripping
  try {
    const res = executeSQL("-- This is a comment\nSELECT * FROM products; /* another comment */");
    assert(
      "SQL Comment stripping execution",
      res.success && res.rows.length === 40,
      `Failed to strip comments and run: ${res.error}`
    );
  } catch (err) {
    assert("SQL Comment stripping exception", false, err.message);
  }

  // Test 2: SQL Engine - Top selling products aggregate query
  try {
    const res = executeSQL("SELECT p.product_name, SUM(od.quantity) as total_qty FROM products p JOIN order_details od ON p.product_id = od.product_id GROUP BY p.product_name ORDER BY total_qty DESC");
    assert(
      "SQL Top Selling aggregation",
      res.success && res.columns.includes("product_name") && res.columns.includes("total_qty"),
      `Aggregation failed: ${res.error}`
    );
  } catch (err) {
    assert("SQL Top Selling aggregation exception", false, err.message);
  }

  // Test 3: SQL Engine - Regional revenue aggregation query
  try {
    const res = executeSQL("SELECT c.region, SUM(od.quantity * p.price) as revenue FROM customers c JOIN orders o ON c.customer_id = o.customer_id JOIN order_details od ON o.order_id = od.order_id JOIN products p ON od.product_id = p.product_id GROUP BY c.region");
    assert(
      "SQL Regional Revenue query",
      res.success && res.columns.includes("region") && res.columns.includes("revenue"),
      `Regional query failed: ${res.error}`
    );
  } catch (err) {
    assert("SQL Regional Revenue exception", false, err.message);
  }

  // Test 4: Cleaning Workspace - Deduplication and Null Handling (Zamani Markets)
  try {
    const workspace = new ZamaniCleaningWorkspace();
    const initialMetrics = workspace.metrics;
    
    assert("Cleaning Workspace initial quality score", initialMetrics.qualityScore < 50, `Expected initial quality score < 50%, got ${initialMetrics.qualityScore}%`);
    assert("Cleaning Workspace initial issues count", initialMetrics.totalIssues > 20, `Expected > 20 initial issues, got ${initialMetrics.totalIssues}`);
    
    const tablesList = ['regions', 'branches', 'employees', 'products', 'customers', 'orders'];
    tablesList.forEach(t => {
      workspace.removeDuplicates(t);
      workspace.imputeNulls(t);
      workspace.standardizeLabels(t);
    });
    workspace.addCalculatedField();
    
    const finalMetrics = workspace.evaluateMetrics();
    assert("Cleaning Workspace post-transform quality score", finalMetrics.qualityScore === 100, `Expected quality score to be 100%, got ${finalMetrics.qualityScore}%`);
    assert("Cleaning Workspace post-transform issues", finalMetrics.totalIssues === 0, `Expected 0 issues, got ${finalMetrics.totalIssues}`);
  } catch (err) {
    assert("Cleaning Workspace exception", false, err.message);
  }

  // Test 5: Power BI Dashboard Builder validations (Removed - Offline task)

  // Test 6: Slide Presentation Editor validations
  try {
    const presState = new PresentationState();
    const validation = presState.validatePresentation();
    assert(
      "Presentation deck initial template validations",
      validation.success,
      `Expected presentation validation success, got ${validation.feedback}`
    );
  } catch (err) {
    assert("Presentation exception", false, err.message);
  }

  // Log summary
  console.log("=== SIMULATOR TEST SUITE RUN COMPLETED ===");
  const passed = results.filter(r => r.status === "PASS").length;
  console.log(`Passed: ${passed}/${results.length}`);
  if (passed !== results.length) {
    console.error("Some tests failed. Verify database parser logic.");
  }
  
  return {
    success: passed === results.length,
    total: results.length,
    passed: passed,
    results: results
  };
};
