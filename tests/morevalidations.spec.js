const { test, expect } = require("@playwright/test");

test ("Pop up validations", async ({ page }) => {
    //error message validation
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden() //assertion to check the error message is hidden
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible() //assertion to check the error message is visible
    //Alert pop up validation
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("#alert-modal").click()
    //await page.getByLabel("Alerts and Modals").click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    page.on('dialog',async dialog =>{ //this is only for dialog pop up, not for alert pop up
        await page.waitForTimeout(3000) //wait for 3 seconds before accepting the alert
        await dialog.accept() //used to click the OK button in the alert pop up    
        //await dialog.dismiss() //used to click the Cancel button in the alert pop up
    })
    await page.locator(".btn.btn-warning").click()
    await page.goto("https://demoqa.com/frames")
    const framePage = page.frameLocator("#frame1") //frame locator used to switch to the frame. an object created called framePage
    console.log(await framePage.locator("#sampleHeading").textContent())
    await expect(framePage.locator("#sampleHeading")).toHaveText("This is a sample page") //assertion to check the text in the frame

    //await page.pause() //to manually check the page and then resume the test execution

})

//Screenshot test
test("Screenshot", async({page}) =>{
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await page.locator(".error-message-container.error").screenshot({path:'./screenshots/error.png'})
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.screenshot({path:'./screenshots/error1.png'})
})
   //visual comparison
/*test("Visual Comparison", async({page}) =>{
    await page.goto("https://www.saucedemo.com/")
    expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')
    
})*/
