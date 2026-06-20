import { chromium } from 'playwright-core';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Collect console errors
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });

  await page.goto('http://localhost:3000');
  
  // Wait for load
  await page.waitForTimeout(1000);
  
  // Login
  await page.click('#btn-clock-in');
  await page.waitForTimeout(500);
  
  console.log("Errors: ", errors);
  await browser.close();
})();
