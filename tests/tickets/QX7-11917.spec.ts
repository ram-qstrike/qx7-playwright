import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-11917: View page_Order packing list", async ({ page }) => {
  const userId = config.userId;
  let permissionCheckbox: ReturnType<typeof page.locator>;

  // STEP 1: Login
  await login(page);

  // STEP 2: Setup User Permission Settings
  await page.goto(`/admin/user/edit/${userId}`);

  // STEP 3: Search Order Packing Lists
  await page
    .locator('input.search_permission[data-widget="tree"]')
    .fill("Order Packing Lists");

  // STEP 4: Enable Admin Head Tree
  permissionCheckbox = page.locator('input[id="92cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 5: EnableOrder Packing Lists Head Tree
  await page.locator('button[data-target="#collapse92"]').click();
  permissionCheckbox = page.locator('input[id="116cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 6: Enable Order Packing Lists
  await page.locator('button[data-target="#collapse116"]').click();
  permissionCheckbox = page.locator('input[id="115cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 7: Set Custom Permission Toggle to Edit
  const customToggle = page.locator('input[id="115"]');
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

  // STEP 10: Validate Order Packing Lists Page
  await page.goto("/admin/order_packing_lists");
  await expect(page).toHaveTitle("Administration | QX7");

  // STEP 11: Click QX7 Drawer
  await page.locator('a.sidebar-toggle[data-toggle="push-menu"]').click();

  // STEP 12: Search Order Packing Lists
  await page
    .locator('input.search-menu-box[data-widget="tree"]')
    .fill("Order Packing Lists");

  // STEP 13: Click the Admin Head Tree
  await page
    .locator("a.custom-list-icon")
    .filter({
      hasText: "Admin",
    })
    .click();

  // STEP 14: Click the Order Packing Lists Head Tree
  await page
    .locator('a[href="#"]')
    .filter({ hasText: "Order Packing Lists" })
    .click();

  // STEP 15: Click the Order Packing Lists Button
  await page
    .getByRole("link", { name: "Order Packing Lists", exact: true })
    .click();

  // STEP 16: Validate the Title Page
  await expect(page).toHaveTitle("Order Packing Lists - Index | QX7");

  console.log("QX7-11806 completed successfully.");
});
