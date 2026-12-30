import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-11808: View page- IDV -Item difficulty value(manual order)", async ({
  page,
}) => {
  const userId = config.userId;
  let permissionCheckbox: ReturnType<typeof page.locator>;

  // STEP 1: Login
  await login(page);

  // STEP 2: Setup User Permission Settings
  await page.goto(`/admin/user/edit/${userId}`);

  // STEP 3: Search Manual Orders
  await page
    .locator('input.search_permission[data-widget="tree"]')
    .fill("Manual Orders");

  // STEP 4: Enable Factory Head Tree
  permissionCheckbox = page.locator('input[id="88cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 5: Enable Item Difficulty Values (Manual Orders)
  await page.locator('button[data-target="#collapse88"]').click();
  permissionCheckbox = page.locator('input[id="196cb"]');
  if (!(await permissionCheckbox.isChecked())) {
    await permissionCheckbox.check();
  }

  // STEP 6: Set Custom Permission Toggle to Edit
  const customToggle = page.locator('input[id="196"]');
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

  // STEP 9: Validate Item Difficulty Values (Manual Orders) Page
  await page.goto("/admin/manual_item_difficulty_value");
  await expect(page).toHaveTitle("Administration | QX7");

  // STEP 10: Click QX7 Drawer
  await page.locator('a.sidebar-toggle[data-toggle="push-menu"]').click();

  // STEP 11: Search Manual Orders
  await page
    .locator('input.search-menu-box[data-widget="tree"]')
    .fill("Manual Orders");

  // STEP 12: Click the Factory Head Tree
  await page.locator('a[href="#"]').filter({ hasText: "Factory" }).click();

  // STEP 13: Click the Item Difficulty Values (Manual Orders) button
  await page
    .getByRole("link", { name: /Item Difficulty Values\s*\(Manual Orders\)/ })
    .click();

  // STEP 14: Validate the Title Page
  await expect(page).toHaveTitle(
    "Manual Orders - Item Difficulty Values - Index | QX7",
  );

  console.log("QX7-11808 completed successfully.");
});
