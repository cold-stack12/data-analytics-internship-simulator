// Node.js test runner for verify_tests
import { runTests } from './js/test_suite.js';

console.log("Starting Virtual Internship Simulator Unit Tests...");
const summary = runTests();

if (summary.success) {
  console.log(`\nSUCCESS: All ${summary.passed}/${summary.total} tests passed successfully!`);
  process.exit(0);
} else {
  console.error(`\nFAILURE: Only ${summary.passed}/${summary.total} tests passed.`);
  process.exit(1);
}
