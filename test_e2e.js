import { chromium } from 'playwright-core';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  let errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });

  try {
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(1000);
    
    // Login
    await page.fill('#onboarding-name-input', 'Test User');
    await page.click('#btn-clock-in');
    await page.waitForTimeout(500);

    // Week 1 -> Week 2
    await page.evaluate(() => {
       window.app.sqlQueriesRun.add('q1');
       window.app.sqlQueriesRun.add('q2');
       window.app.sqlQueriesRun.add('q3');
       window.app.sqlQueriesRun.add('q4');
       window.app.switchTab('workspace');
       window.app.renderWorkspaceActions();
    });
    await page.click('#btn-submit-workspace-deliverables');
    await page.waitForTimeout(500);
    await page.click('#btn-sign-review'); // Next week
    await page.waitForTimeout(500);

    // Week 2 -> Week 3
    await page.evaluate(() => {
       window.app.week2FileUploaded = true;
       window.app.cleaningWorkspace.standardizeLabels('orders');
       window.app.cleaningWorkspace.removeDuplicates('orders');
       window.app.cleaningWorkspace.imputeNulls('orders');
       window.app.cleaningWorkspace.addCalculatedField();
       window.app.switchTab('workspace');
       window.app.renderWorkspaceActions();
    });
    await page.click('#btn-submit-workspace-deliverables');
    await page.waitForTimeout(500);
    await page.click('#btn-sign-review'); // Next week
    await page.waitForTimeout(500);

    // Week 3 -> Week 4
    await page.evaluate(() => {
       window.app.week3PbixUploaded = true;
       window.app.week3PdfUploaded = true;
       window.app.switchTab('workspace');
       window.app.renderWorkspaceActions();
    });
    await page.click('#btn-submit-workspace-deliverables');
    await page.waitForTimeout(500);
    await page.click('#btn-sign-review'); // Next week
    await page.waitForTimeout(500);

    // Week 4 -> Graduate
    await page.evaluate(() => {
       window.app.switchTab('workspace');
       window.app.week4PresentationUploaded = true;
       window.app.renderWorkspaceActions();
    });
    await page.click('#btn-submit-workspace-deliverables');
    await page.waitForTimeout(500);
    await page.click('#btn-sign-review'); // Show certificate
    await page.waitForTimeout(500);

    const certVisible = await page.evaluate(() => {
        return !document.getElementById('certificate-panel').classList.contains('hidden');
    });

    console.log("Certificate Visible:", certVisible);
    console.log("Errors:", errors);

  } catch (err) {
    console.error("Test failed:", err, "\\nPage errors:", errors);
  } finally {
    await browser.close();
  }
})();
