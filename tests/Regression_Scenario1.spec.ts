import {test,expect} from "@playwright/test"

test.describe("Login and Logout",()=>{

    test.beforeEach(async({page})=>{

        await page.goto(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
            { waitUntil: "domcontentloaded" }
        );
    })

    test("Verify login, Dashboard, Profile menu and logout",async({page})=>{

        //Step 1:Login

        await page.getByPlaceholder("Username").fill("Admin")

        await page.getByPlaceholder("Password").fill("admin123")

        await page.getByRole("button",{name:"Login"}).click()

        //Step 2:Vrify Dashboard

       await expect(page).toHaveURL(/dashboard/);

        await expect(
            page.getByRole("heading", { name: "Dashboard" })
        ).toBeVisible();
        
        //Step 3 : Clikck Profile Menu
        await page.locator(".oxd-userdropdown-tab").click()

         // Step 4: Verify Profile Menu Options

        await expect(page.getByText("About", {exact:true})).toBeVisible()

        await expect(page.getByText("Support", {exact:true})).toBeVisible()

        await expect(page.getByText("Change Password", {exact:true})).toBeVisible()

        await expect(page.getByText("Logout", {exact:true})).toBeVisible()

        //Step 5 : Logout

        await page.getByText("Logout", {exact:true}).click()

         // Step 6: Verify Logout
        await expect(page).toHaveURL(/auth\/login/);

        await expect(page.getByPlaceholder("Username")).toBeVisible();

    })
        
})