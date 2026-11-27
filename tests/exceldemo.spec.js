const { test, expect } = require("@playwright/test");

import ExcelJS from "exceljs";

test("Download, Edit and Upload Excel File", async ({ page }, testInfo) => {

    // STEP 1: Navigate to Obsqura Table Data Download page
    await page.goto("https://selenium.qabible.in/table-data-download.php");

    // STEP 2: Click Excel button and download the file
    const excelButton = page.getByRole("button", { name: "Excel" });

    await expect(excelButton).toBeVisible();

    const [download] = await Promise.all([
        page.waitForEvent("download"),
        excelButton.click()
    ]);

    // Get downloaded file name
    const fileName = download.suggestedFilename();

    console.log("Downloaded file name:", fileName);

    // STEP 3: Save downloaded file
    const downloadedFilePath = testInfo.outputPath(fileName);

    await download.saveAs(downloadedFilePath);

    // Verify downloaded file extension
    expect(fileName.toLowerCase()).toMatch(/\.xlsx$/);

    console.log("File downloaded successfully!");

    // STEP 4: Read downloaded Excel file
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(downloadedFilePath);

    // Get first worksheet
    const worksheet = workbook.worksheets[0];

    expect(worksheet).toBeDefined();

    console.log("Worksheet name:", worksheet.name);

    // STEP 5: Read existing Excel data
    const existingValue = worksheet.getCell("A1").value;

    console.log("Existing A1 value:", existingValue);

    // STEP 6: Edit Excel file by adding a new row
    worksheet.addRow([
        "Modified by Playwright",
        "Automation Testing"
    ]);

    // Save edited Excel file
    const editedFileName = "Edited_" + fileName;

    const editedFilePath = testInfo.outputPath(editedFileName);

    await workbook.xlsx.writeFile(editedFilePath);

    console.log("Excel file edited successfully!");

    // STEP 7: Navigate to file upload website
    await page.goto("https://the-internet.herokuapp.com/upload");

    // STEP 8: Upload edited Excel file
    await page.locator("#file-upload").setInputFiles(editedFilePath);

    await page.locator("#file-submit").click();

    // STEP 9: Verify successful upload
    await expect(
        page.getByRole("heading", { name: "File Uploaded!" })
    ).toBeVisible();

    // STEP 10: Verify uploaded file name
    await expect(page.locator("#uploaded-files"))
        .toHaveText(editedFileName);

    console.log("File uploaded successfully!");
    console.log("Uploaded file:", editedFileName);

});