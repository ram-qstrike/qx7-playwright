import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-11806: View page- Sizing by brand", async ({ page }) => {
  const userId = config.userId;
  let permissionCheckbox: ReturnType<typeof page.locator>;

  // STEP 1: Login
  await login(page);

  // STEP 2: Setup User Permission Settings
  await page.goto(`/admin/user/edit/${userId}`);

  // STEP 3: Search Sizing by Brand
  await page
    .locator('input.search_permission[data-widget="tree"]')
    .fill("Sizing by Brand");

  // STEP 4: Enable Master Data Head Tree
  permissionCheckbox = page.locator('input[id="8cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 5: Enable Sizing Head Tree
  await page.locator('button[data-target="#collapse8"]').click();
  permissionCheckbox = page.locator('input[id="58cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 6: Enable Sizing by Brand
  await page.locator('button[data-target="#collapse58"]').click();
  permissionCheckbox = page.locator('input[id="217cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 7: Set Custom Permission Toggle to Edit
  const customToggle = page.locator('input[id="217"]');
  if (!(await customToggle.isChecked())) {
    await customToggle.evaluate((element: HTMLInputElement) => {
      element.click();
    });
  }
  await expect(customToggle).toBeChecked();
  await page.waitForTimeout(2000);

  // STEP 8: Set Custom Permission Toggle to View
  if (await customToggle.isChecked()) {
    await customToggle.uncheck({ force: true });
  }
  await expect(customToggle).not.toBeChecked();

  // STEP 9: Save User Permissions
  await page.locator("#btn-save").click();

  // STEP 10: Validate Sizing by Brand Page
  await page.goto("/admin/brand_sizes");
  await expect(page).toHaveTitle("Administration | QX7");

  // STEP 11: Click QX7 Drawer
  await page.locator('a.sidebar-toggle[data-toggle="push-menu"]').click();

  // STEP 12: Search Sizing by Brand
  await page
    .locator('input.search-menu-box[data-widget="tree"]')
    .fill("Sizing by Brand");

  // STEP 13: Click the Master Data Head Tree
  await page.locator('a[href="#"]').filter({ hasText: "Master Data" }).click();

  // STEP 14: Click the Sizing Head Tree
  await page.getByRole("link", { name: "Sizing" }).click();

  // STEP 15: Click the Sizing by Brand button
  await page.getByRole("link", { name: "Sizing by Brand" }).click();

  // STEP 16: Validate the Title Page
  await expect(page).toHaveTitle("Sizing By Brand Page - Index | QX7");

  console.log("QX7-11806 completed successfully.");
});
