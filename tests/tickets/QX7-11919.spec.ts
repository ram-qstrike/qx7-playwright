import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-11919: View page-Stock items inventory", async ({ page }) => {
  const userId = config.userId;
  let permissionCheckbox: ReturnType<typeof page.locator>;

  // STEP 1: Login
  await login(page);

  // STEP 2: Setup User Permission Settings
  await page.goto(`/admin/user/edit/${userId}`);

  // STEP 3: Search Stock Items Inventory
  await page
    .locator('input.search_permission[data-widget="tree"]')
    .fill("Stock Items Inventory");

  // STEP 4: Enable Factory Head Tree
  permissionCheckbox = page.locator('input[id="88cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 5: Enable Stock Items Inventory
  await page.locator('button[data-target="#collapse88"]').click();
  permissionCheckbox = page.locator('input[id="111cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 6: Set Custom Permission Toggle to Edit
  const customToggle = page.locator('input[id="111"]');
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

  // STEP 9: Validate Stock Items Inventory
  await page.goto("/admin/stock_items");
  await expect(page).toHaveTitle("Administration | QX7");

  // STEP 10: Click QX7 Drawer
  await page.locator('a.sidebar-toggle[data-toggle="push-menu"]').click();

  // STEP 11: Search Stock Items Inventory
  await page
    .locator('input.search-menu-box[data-widget="tree"]')
    .fill("Stock Items Inventory");

  // STEP 12: Click the Factory Head Tree
  await page.locator('a[href="#"]').filter({ hasText: "Factory" }).click();

  // STEP 13: Click the Stock Items Inventory button
  await page.getByRole("link", { name: "Stock Items Inventory" }).click();

  // STEP 14: Validate the Title Page
  await expect(page).toHaveTitle("Stock Item Inventory - Index | QX7");

  console.log("QX7-11919 completed successfully.");
});
