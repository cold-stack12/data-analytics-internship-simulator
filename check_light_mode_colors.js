import { chromium } from 'playwright';

(async () => {
  console.log("Launching headless browser to check light mode review modal colors...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto('http://localhost:3000', { waitUntil: 'load', timeout: 10000 });

    // Login
    await page.fill('#onboarding-name-input', 'Test User');
    await page.click('#btn-clock-in');
    await page.waitForTimeout(500);

    // Switch to light mode if not already active
    const isLightMode = await page.evaluate(() => document.body.classList.contains('light-mode'));
    if (!isLightMode) {
      console.log("Toggling light mode...");
      await page.click('#theme-toggle-btn');
      await page.waitForTimeout(500);
    } else {
      console.log("Already in light mode.");
    }

    // Advance to Week 2 to trigger performance review modal
    console.log("Simulating completing Week 1 to open review modal...");
    await page.evaluate(() => {
      window.app.sqlQueriesRun.add('q1');
      window.app.sqlQueriesRun.add('q2');
      window.app.sqlQueriesRun.add('q3');
      window.app.sqlQueriesRun.add('q4');
      window.app.userSqlTopProductsResult = { columns: ['product_name', 'total_qty'], rows: [['iPhone', 50]] };
      window.app.userSqlRegionalRevenueResult = { columns: ['region', 'revenue'], rows: [['North America', 10000]] };
      window.app.userSqlHighValueCustResult = { columns: ['customer_name', 'spent'], rows: [['Jane Doe', 5000]] };
      window.app.userSqlMonthlyResult = { columns: ['month', 'monthly_revenue'], rows: [['January', 15000]] };
      window.app.switchTab('workspace');
      window.app.renderWorkspaceActions();
    });
    
    // Click submit
    await page.click('#btn-submit-workspace-deliverables');
    await page.waitForTimeout(500);

    // Check if modal is visible
    const isModalVisible = await page.isVisible('#performance-modal');
    console.log(`Is performance modal visible? ${isModalVisible}`);

    // Get computed color styles of the texts
    const styles = await page.evaluate(() => {
      const modal = document.getElementById('performance-modal');
      const card = modal.querySelector('.review-card');
      const comment = document.getElementById('review-manager-comment');
      const strengths = document.getElementById('review-strengths');
      const improvements = document.getElementById('review-improvements');
      
      const getColors = (el) => {
        const comp = window.getComputedStyle(el);
        return {
          tagName: el.tagName,
          color: comp.color,
          backgroundColor: comp.backgroundColor,
          opacity: comp.opacity,
          display: comp.display
        };
      };

      const results = {
        card: getColors(card),
        comment: getColors(comment),
        commentStrong: comment.querySelector('strong') ? getColors(comment.querySelector('strong')) : null,
        strengthsLi: strengths.querySelector('li') ? getColors(strengths.querySelector('li')) : null,
        strengthsStrong: strengths.querySelector('strong') ? getColors(strengths.querySelector('strong')) : null,
        improvementsLi: improvements.querySelector('li') ? getColors(improvements.querySelector('li')) : null,
        improvementsCode: improvements.querySelector('code') ? getColors(improvements.querySelector('code')) : null,
      };
      return results;
    });

    console.log("Computed Styles in Light Mode:");
    console.log(JSON.stringify(styles, null, 2));

  } catch (err) {
    console.error("Test failed:", err.message);
  } finally {
    await browser.close();
  }
})();
