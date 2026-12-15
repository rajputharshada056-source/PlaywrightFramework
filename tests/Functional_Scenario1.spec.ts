
import { test, expect } from "@playwright/test";

test.describe("OrangeHRM Login Functionality", () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
            { waitUntil: "domcontentloaded" }
        );

        await expect(
            page.getByPlaceholder("Username")
        ).toBeVisible();

    });

    // TC_01: Valid Login
    test("Verify login with valid credentials", async ({ page }) => {
        //username
        const username = await page.getByPlaceholder("Username")

        await username.fill("Admin")

        await expect(username).toBeEditable()

        //Password

        const password = await page.locator('input[name="password"]')

        await password.fill("admin123");

        await expect(password).toBeFocused()

        //Login Button

        await expect(page.getByRole("button", { name: "Login" })).toBeEnabled()

        await page.getByRole("button", { name: "Login" }).click();

        await expect(page).toHaveURL(/dashboard/);

        await expect(
            page.getByRole("heading", { name: "Dashboard" })
        ).toBeVisible();

    });

    // TC_02: Invalid Login
    test("Verify login with invalid credentials", async ({ page }) => {

        // XPath locator
        await page.locator("//input[@name='username']").fill("InvalidUser");

        // CSS locator
        await page.locator('input[name="password"]').fill("WrongPassword");

        await page.getByRole("button", { name: "Login" }).click();

        await expect(
            page.getByText("Invalid credentials")
        ).toBeVisible();

    });

    // TC_03: Empty Credentials
    test("Verify login with empty credentials", async ({ page }) => {

        await page.getByRole("button", { name: "Login" }).click();

        await expect(
            page.getByText("Required")
        ).toHaveCount(2);

    });

});
