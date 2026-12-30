import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-11804: View page-Price range", async ({ page }) => {
  const userId = config.userId;
  let permissionCheckbox: ReturnType<typeof page.locator>;

  // STEP 1: Login
  await login(page);

  // STEP 2: Setup User Permission Settings
  await page.goto(`/admin/user/edit/${userId}`);

  // STEP 3: Search Price Range
  await page
    .locator('input.search_permission[data-widget="tree"]')
    .fill("Price Range");

  // STEP 4: Enable Master Data Head Tree
  permissionCheckbox = page.locator('input[id="8cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 5: Enable Price Range
  await page.locator('button[data-target="#collapse8"]').click();
  permissionCheckbox = page.locator('input[id="205cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 6: Set Custom Permission Toggle to Edit
  const customToggle = page.locator('input[id="205"]');
  if (!(await customToggle.isChecked())) {
    await customToggle.evaluate((element: HTMLInputElement) => {
      element.click();
    });
  }
  await expect(customToggle).toBeChecked();
  await page.waitForTimeout(2000);

  // STEP 7: Set Custom Permission Toggle to View
  if (await customToggle.isChecked()) {
    await customToggle.uncheck({ force: true });
  }
  await expect(customToggle).not.toBeChecked();

  // STEP 8: Save User Permissions
  await page.locator("#btn-save").click();

  // STEP 9: Validate Price Range Page
  await page.goto("/admin/price_range");
  await expect(page).toHaveTitle("Administration | QX7");

  // STEP 10: Click QX7 Drawer
  await page.locator('a.sidebar-toggle[data-toggle="push-menu"]').click();

  // STEP 11: Search Price Range
  await page
    .locator('input.search-menu-box[data-widget="tree"]')
    .fill("Price Range");

  // STEP 12: Click the Master Data Head Tree
  await page.locator('a[href="#"]').filter({ hasText: "Master Data" }).click();

  // STEP 13: Click the Price Range button
  await page.getByRole("link", { name: "Price Range" }).click();

  // STEP 14: Validate the Title Page
  await expect(page).toHaveTitle("Price Range Page - Index | QX7");

  console.log("QX7-11804 completed successfully.");
});
