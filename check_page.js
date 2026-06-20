// Playwright Script to check console errors and exceptions on localhost:3000
import { chromium } from 'playwright';

(async () => {
  console.log("Launching headless browser to check localhost:3000...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const consoleErrors = [];
  const pageExceptions = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
      console.log(`[Browser Console Error]: ${msg.text()}`);
    }
  });

  page.on('pageerror', err => {
    pageExceptions.push(err.message);
    console.log(`[Uncaught Page Exception]: ${err.stack || err.message}`);
  });

  page.on('requestfailed', request => {
    console.log(`[Request Failed]: ${request.url()} - ${request.failure().errorText}`);
  });

  try {
    await page.goto('http://127.0.0.1:3000', { waitUntil: 'load', timeout: 10000 });
    console.log("Successfully navigated to page.");
    
    // Wait a brief moment for modules to evaluate
    await page.waitForTimeout(1000);

    // Test 1: Onboarding Live Sync Preview
    console.log("Testing onboarding name live input sync...");
    await page.fill('#onboarding-name-input', 'Diana Prince');
    await page.waitForTimeout(200);

    const liveNameText = await page.textContent('#live-name-preview');
    const liveAvatarText = await page.textContent('#live-avatar-preview');
    console.log(`Live Name Preview text: "${liveNameText}"`);
    console.log(`Live Avatar Preview text: "${liveAvatarText}"`);

    if (liveNameText !== 'Diana Prince' || liveAvatarText !== 'DP') {
      throw new Error(`Live onboarding badge preview sync failed! Expected "Diana Prince"/"DP", got "${liveNameText}"/"${liveAvatarText}"`);
    }
    console.log("Onboarding live preview sync verification: SUCCESS");

    // Test 2: Clock In transition
    console.log("Clicking Clock In button...");
    await page.click('#btn-clock-in');
    await page.waitForTimeout(500);

    const isOnboardingHidden = await page.isHidden('#onboarding-panel');
    console.log(`Is onboarding panel hidden after clock in? ${isOnboardingHidden}`);
    if (!isOnboardingHidden) {
      throw new Error("Onboarding panel failed to hide after clock in!");
    }
    console.log("Onboarding transition verification: SUCCESS");

    // Test 3: Profile Click Open Modal
    console.log("Opening Employee Profile Badge Modal...");
    await page.click('#user-profile-trigger');
    await page.waitForTimeout(500);

    const isProfileModalVisible = await page.isVisible('#profile-modal');
    console.log(`Is profile modal visible? ${isProfileModalVisible}`);
    if (!isProfileModalVisible) {
      throw new Error("Profile badge modal failed to open!");
    }

    const badgeName = await page.textContent('#profile-card-name');
    const badgeRole = await page.textContent('#profile-card-role');
    console.log(`Badge profile name: "${badgeName}", role: "${badgeRole}"`);
    if (badgeName !== 'Diana Prince' || badgeRole !== 'Junior Data Analyst') {
      throw new Error(`Profile modal loaded incorrect info! Got "${badgeName}"/"${badgeRole}"`);
    }
    console.log("Profile badge content loading: SUCCESS");

    // Test 4: Profile Modal Close Click
    console.log("Closing Profile Badge Modal...");
    await page.click('#btn-close-profile-modal');
    await page.waitForTimeout(500);

    const isProfileModalHidden = await page.isHidden('#profile-modal');
    console.log(`Is profile modal hidden after close click? ${isProfileModalHidden}`);
    if (!isProfileModalHidden) {
      throw new Error("Profile badge modal failed to close!");
    }
    console.log("Profile badge closing verification: SUCCESS");

    console.log("\n--- Audit Summary ---");
    console.log(`Console Errors: ${consoleErrors.length}`);
    console.log(`Uncaught Exceptions: ${pageExceptions.length}`);
    
    if (consoleErrors.length > 0 || pageExceptions.length > 0) {
      console.log("\nErrors Details:");
      consoleErrors.forEach(err => console.log(`- ERROR: ${err}`));
      pageExceptions.forEach(ex => console.log(`- EXCEPTION: ${ex}`));
      process.exit(1);
    } else {
      console.log("\nSuccess: All interactive flows verified successfully!");
      process.exit(0);
    }
  } catch (err) {
    console.error("Test execution failed:", err.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
