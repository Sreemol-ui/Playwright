const { test, expect } = require("@playwright/test");

test("client app login using special locators", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")
    //login
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await page.waitForLoadState("networkidle");
    //get all product name
    const products = page.locator(".inventory_item_name");
    await products.first().waitFor();
    console.log(await products.allTextContents());
    //add tocart
    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    /*await page.locator(".inventory_item").filter({ hasText: "Sauce Labs Backpack" })
    await page.getByRole("button", { name: "Add to cart" }).click();*/
    //open cart
    await page.locator("#shopping_cart_container").click()
    //await page.getByTestId("shopping-cart-link").click();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    //checkout
    await page.getByRole("button", { name: "Checkout" }).click();
    //customer details
    await page.getByPlaceholder("First Name").fill("Sreemol");
    await page.getByPlaceholder("Last Name").fill("Janan");
    await page.getByPlaceholder("Zip/Postal Code").fill("680001");
    await page.getByRole("button", { name: "Continue" }).click();

    // Verify item total
    await expect(page.getByText("Item total: $29.99")).toBeVisible();
    // Finish order
    await page.getByRole("button", { name: "Finish" }).click();

    // Verify order confirmation
    await expect(page.getByText("Thank you for your order!")).toBeVisible();

    //await page.pause()
})