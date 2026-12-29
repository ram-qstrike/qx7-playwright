import { test } from "@playwright/test";
import { login } from "../helpers/auth";

test("Verify Playwright setup and authentication", async ({ page }) => {
  await login(page);

  console.log("QX7-Playwright initialization successful!");
});
