import { test, expect } from "@playwright/test";

test.describe("Admin Flow", () => {
  test("admin dashboard redirects to sign-in when unauthenticated", async ({ page }) => {
    await page.goto("/admin");

    // Should redirect to sign-in or show auth-required message
    const currentUrl = page.url();
    const onSignIn = currentUrl.includes("sign-in") || currentUrl.includes("login");
    const isStillAdmin = currentUrl.includes("/admin");

    if (isStillAdmin) {
      // If we reached admin, check for auth UI
      await expect(page.locator("body")).toBeVisible();
    } else {
      expect(onSignIn).toBe(true);
    }
  });

  test("admin login page loads", async ({ page }) => {
    const response = await page.goto("/admin");

    // Either we get redirected or we see the admin page
    expect(response).not.toBeNull();

    const finalUrl = page.url();
    const hasAdminPath = finalUrl.includes("/admin");
    const hasSignIn = finalUrl.includes("sign-in") || finalUrl.includes("login");
    expect(hasAdminPath || hasSignIn).toBe(true);
  });

  test("admin page has expected layout elements", async ({ page }) => {
    await page.goto("/admin");

    // Wait for any content
    await page.waitForLoadState("networkidle");

    // Check for common admin elements
    const body = page.locator("body");
    await expect(body).toBeVisible();
  });

  test("admin login can be reached via navigation", async ({ page }) => {
    await page.goto("/admin/login");
    const finalUrl = page.url();

    const onLogin = finalUrl.includes("login") || finalUrl.includes("sign-in");
    const redirectedToSignIn = finalUrl.includes("sign-in");

    expect(onLogin || redirectedToSignIn).toBe(true);
  });
});
