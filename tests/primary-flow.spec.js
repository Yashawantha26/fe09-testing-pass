import { test, expect } from "@playwright/test";

test("user can send a message", async ({ page }) => {
  await page.goto("/");

  const messageInput = page.getByRole("textbox", {
    name: "Message",
  });

  await messageInput.fill("Hello AI");

  await page.getByRole("button", {
    name: "Send",
  }).click();

  await expect(page.getByText("Hello AI")).toBeVisible();
});