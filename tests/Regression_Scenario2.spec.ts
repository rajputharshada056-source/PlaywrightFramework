import{test,expect} from "@playwright/test"

import { employeeData } from "../Utilities/employeeData"

test("Employee Search and Update", async ({ page }) => {

    // Step 1: Login
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").fill(employeeData.username);
    await page.getByPlaceholder("Password").fill(employeeData.password);

    await page.getByRole("button", { name: "Login" }).click();

    // Step 2: Navigate to PIM
    await page.getByRole("link", { name: "PIM" }).click();

    await page.getByRole("link", { name: "Employee List" }).click();

    // Step 3: Search Employee using Employee ID (XPath)
    await page.locator(
        '//label[text()="Employee Id"]/../following-sibling::div//input'
    ).fill(employeeData.employeeId);

    await page.getByRole("button", { name: "Search" }).click();

    // Step 4: Verify employee is displayed
    const employeeRow = page.getByRole("row").filter({
        hasText: employeeData.employeeId
    });

    await expect(employeeRow).toBeVisible();

    // Step 5: Open Employee Details
    await employeeRow.getByRole("button").first().click();

    await expect(
        page.getByRole("heading", { name: "Personal Details" })
    ).toBeVisible();

    // Step 6: Update Nickname (CSS)
    await page.locator('input[placeholder="Middle Name"]')
        .fill(employeeData.updatedMiddleName);

    // Step 7: Update Nationality (XPath)
    const nationalityDropdown = page.locator(
        '//label[text()="Nationality"]/../following-sibling::div'
    );

    await nationalityDropdown.click();

    await page.getByText(employeeData.nationality, {
        exact: true
    }).click();

    // Step 8: Save updated details
    await page.getByRole("button", { name: "Save" }).first().click();

    // Step 9: Verify updated details
//     await expect(
//         page.locator('input[placeholder="Middle Name"]')
//     ).toHaveValue(employeeData.updatedMiddleName);

//     await expect(nationalityDropdown).toContainText(
//         employeeData.nationality
//     );

});