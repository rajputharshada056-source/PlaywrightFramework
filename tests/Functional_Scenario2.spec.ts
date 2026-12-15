
import { test, expect } from "@playwright/test";

test("Verify successful employee creation", async ({ page }) => {

    // Step 1: Login to OrangeHRM
    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();

    // Verify Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 2: Navigate to PIM
    await page.getByRole("link", { name: "PIM" }).click();

    await expect(
        page.getByRole("heading", { name: "PIM" })
    ).toBeVisible();

    // Step 3: Click on Add Employee
    await page.getByRole("link", { name: "Add Employee" }).click();

    await expect(
        page.getByRole("heading", { name: "Add Employee" })
    ).toBeVisible();

    // Step 4: Enter employee details
    await page.getByPlaceholder("First Name").fill("Harshada");

    await page.getByPlaceholder("Last Name").fill("Patil");

    // Step 5: Handle Employee ID field
    const employeeId = page.locator(
        '//label[text()="Employee Id"]/../following-sibling::div//input'
    );

    await employeeId.clear();
    await employeeId.fill("EMP12345");

   

    // Step 6: Save employee details
    await page.getByRole("button", { name: "Save" }).click();

    // Step 7: Explicitly wait for Personal Details page
    await page.getByRole("heading", {
        name: "Personal Details"
    }).waitFor({ state: "visible" });

    // Step 8: Verify successful employee creation
    await expect(
        page.getByRole("heading", { name: "Personal Details" })
    ).toBeVisible();

    await expect(
        page.locator('//label[text()="Employee Id"]/../following-sibling::div//input')
    ).toHaveValue("EMP12345");

    //step 9 : Add Personal Details

    // await page.getByPlaceholder("yyyy-dd-mm").first(

    // ).fill("2028-29-11")

//     const nationality = await page.getByText("Nationality")

//     await nationality.click()

//    //select option

//    await page.getByRole("option", { name: "Indian" }).click();

//    //verify  selected Nationality

//    await expect(nationality).toContainText("Indian")

   //click radio button

//    await page.getByRole("radio",{name:"Female"}).check()

//    //verify checked radio button

//    await expect(
//     page.getByRole("radio", { name: "Female" })).toBeChecked();

//     //save the details
//     await page.getByRole("button", {name:"Save"}).click()
    
 })