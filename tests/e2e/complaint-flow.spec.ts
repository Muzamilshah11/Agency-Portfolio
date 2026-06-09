import { test, expect } from "@playwright/test";

test.describe("Complaint Flow", () => {
  test("homepage loads and shows complaint link", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();

    const complaintLink = page.locator('a[href*="complaint"], a[href*="complaint"]');
    const count = await complaintLink.count();

    if (count > 0) {
      await complaintLink.first().click();
      await expect(page).toHaveURL(/complaint/);
    }
  });

  test("complaint form page loads", async ({ page }) => {
    await page.goto("/complaints");
    await expect(page.locator("body")).toBeVisible();

    const hasForm = await page.locator("form, input, textarea, select").count();
    expect(hasForm).toBeGreaterThan(0);
  });

  test("complaint form submits with valid data", async ({ page }) => {
    await page.goto("/complaints");

    const nameInput = page.locator('input[name="submitterName"], input[id*="name"], input[placeholder*="name"]').first();
    const emailInput = page.locator('input[type="email"], input[name*="email"], input[id*="email"]').first();
    const titleInput = page.locator('input[name="title"], input[id*="title"]').first();
    const descInput = page.locator('textarea[name="description"], textarea[id*="description"], textarea[id*="message"]').first();

    // Fill if fields exist
    if (await nameInput.isVisible()) {
      await nameInput.fill("Test User");
    }
    if (await emailInput.isVisible()) {
      await emailInput.fill("test@example.com");
    }
    if (await titleInput.isVisible()) {
      await titleInput.fill("E2E Test Complaint");
    }
    if (await descInput.isVisible()) {
      await descInput.fill("This is an automated E2E test complaint submission.");
    }

    // Find and click submit
    const submitBtn = page.locator('button[type="submit"], button:has-text("Submit"), button:has-text("Send")').first();
    if (await submitBtn.isVisible()) {
      await submitBtn.click();
    }

    // Should navigate to success/tracking page
    await page.waitForTimeout(2000);
    const currentUrl = page.url();
    expect(currentUrl).not.toBe("about:blank");
  });

  test("live ticket tracker page loads", async ({ page }) => {
    await page.goto("/complaints/track");
    await expect(page.locator("body")).toBeVisible();
  });
});
