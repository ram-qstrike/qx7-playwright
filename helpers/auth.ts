import { Page, expect } from "@playwright/test";
import { config } from "./config";

export async function login(page: Page): Promise<void> {
  await page.goto("/login");

  await page.locator('input[name="email"]').fill(config.loginEmail);
  await page.locator('input[name="password"]').fill(config.loginPassword);

  await page.locator('button[type="submit"]').click();

  const dashboardUrl = new URL("/admin", config.baseURL).toString();

  await expect(page).toHaveURL(dashboardUrl);

  console.log("Successfully logged in!");
}
