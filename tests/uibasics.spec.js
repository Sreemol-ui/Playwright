const { test, expect } = require("@playwright/test");

//older method
test("First Playwright Test",async function(){
//empty test case
})
//Newer Method
//we can write more than one test case in a single file
test("Browser context playwright test",async({browser})=>{  //fixtures-browser  //test.only is run only this test case and ignore the other test cases
    const context=await browser.newContext()
    const page=await context.newPage() //browser context
    await page.goto("https://google.com") //used in multiple windows,tabs, cookies scenario
    console.log(await page.title())
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standarduser") //id use # and for class we use .(dot)
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    console.log(await page.locator(".error-message-container.error").textContent()) //textContent() is used to get the text from the element
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service") //exact matching text is required. when thers is space add . (dot)   //assertions
    await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:") //we don't need to write the complete text, it will check for the partial text  //assertions
    //defining locators as variables - actually this is done to enter the page by replacing the username with correct data
    const username=page.locator("#user-name")
    const login=page.locator("#login-button")
    const title=page.locator(".inventory_item_name")
    await username.fill("") //equalent  to delete
    await username.fill("standard_user")
    await login.click()
    //to print multiple elements having the same locator we can use first() or last() or nth() method
    console.log(await title.first().textContent())
    console.log(await title.nth(1).textContent())
    console.log(await title.allTextContents())

    //await expect(page).toHaveTitle("Swag Labs"); //assertions
    //await page.pause()
})

test("Page PlayWright test",async({page})=>{  //only is used for trsting one testcase
    await page.goto("https://google.com") //page context
    console.log(await page.title())
    await test.expect(page).toHaveTitle("Google") //assertions
})

//html components automating
test("UI controls",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator(".nav-item").nth(1).click()
    await page.locator(".list-group-item").nth(1).click()
    await page.locator("#gridCheck").check()
    await expect(page.locator("#gridCheck")).toBeChecked()
    expect(await page.locator('#gridCheck').isChecked()).toBeTruthy()
    await page.locator(".list-group-item").nth(2).click()
    await page.locator("#inlineRadio1").click()
    await expect(page.locator("#inlineRadio1")).toBeChecked()
    await page.locator("#inlineRadio24").click()
    expect(await page.locator("#inlineRadio24").isChecked()).toBeTruthy()
    await page.locator("#button-two").click()
    //await page.locator("//li[@class='list-group-item']/a[text()='Select Input']").click()
    await page.locator("//a[normalize-space()='Select Input']").click() //since there is no class or id like if it is href we can use the function'a//[normalize space()]
    await page.locator("#single-input-field").selectOption("Red") //selectOption is used to select the value from the drop down
    await expect(page.locator("#single-input-field")).toHaveValue("Red") //assertion to check the value red in the drop down
    //a[normalize-space()='Form Submit']  //xpath for form submit
    await page.locator("//a[normalize-space()='Form Submit']").click()
    await page.locator("#validationCustom01").fill("Sreemol")
    await page.locator("#validationCustom02").fill("Janan")
    await page.locator("#validationCustomUsername").fill("Sreemol01")
    await page.locator("#validationCustom03").fill("Thrissur")
    await page.locator("#validationCustom04").fill("Kerala")
    await page.locator("#validationCustom05").fill("680001")
    await page.locator("#invalidCheck").check() 
    await page.locator(".btn.btn-primary").click()
    await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!") //assertion to check the text after form submission
    await page.locator(".list-group-item").nth(0).click()
    await page.locator("#single-input-field").fill("Hello World!")
    await page.locator("#button-one").click()
    await expect(page.locator("#message-one")).toHaveText("Your Message : Hello World!") //assertion to check the text after form submission

    //await page.pause()
})

test("Child Window and New Tab",async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.google.com")
    const [newPage]=await Promise.all([ //Promise.all is used to wait for the new page to open before continuing with the test
        context.waitForEvent("page"), //wait for the new page to open
        page.evaluate(() => window.open("https://www.saucedemo.com/")) //click on the link that opens the new page
    ])
    const newtab=await context.newPage()
    await newtab.goto("https://www.github.com")
    console.log("Child window and new tab opened successfully")
    const newtab1=await context.newPage()
    await newtab1.goto("https://selenium.qabible.in/index.php")
    //await page.pause()
     
})

//code generated using codegen feature in playwright
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="item-4-title-link"]').click();
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('sreemol');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('janan');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('89900');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

//ui automation using special locators
test('special locators', async({ page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Input Form"}).click() //special locator getbyrole
    await page.getByRole("link",{name:"Checkbox Demo"}).click()
    await page.getByLabel("Click on this check box").check() //getbylabel used for check box and radio button
    await page.getByRole("link",{name:"Radio Buttons Demo"}).click()
    //await page.getByRole("link",{name:"45 to 60"}).check() //getbyrole used for radio button
    await page.getByLabel("45 to 60").check()
    await page.getByRole("link",{name:"Select Input"}).click()
    await page.getByLabel("Select Color").selectOption("Red") //dropdown case
    await page.getByRole("link",{name:"Form Submit",exact: true}).click()
    await page.getByPlaceholder("First name").fill("Sreemol")
    await page.getByPlaceholder("Last name").fill("Janan")
    await page.getByPlaceholder("Username").fill("sree01")
    await page.getByPlaceholder("City").fill("Thrissur")
    await page.getByPlaceholder("State").fill("Kerala")
    await page.getByPlaceholder("Zip").fill("89000")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button",{name:"Submit form"}).click()
    await expect(page.getByText("Form has been submitted successfully!")).toBeVisible()
    await page.getByRole("link",{name:"Simple Form Demo"}).click()
    await page.getByPlaceholder("Message").fill("Hello World")
    await page.getByRole("button",{name:"Show Message"}).click()
    await expect(page.getByText("Your Message : Hello World")).toBeVisible()
    //await page.pause()
})

//API testing