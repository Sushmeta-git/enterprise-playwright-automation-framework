import { test } from "@playwright/test";
import logger from "../src/utils/LoggerUtil";
import cdata from "../src/tests/contacts.json";
import { convertCsvFileToJsonFile } from "../src/utils/CsvtoJsonUtil";
import LoginPage from "../src/pages/LoginPage";
import { exportToCsv, exportToJson, generateTestData } from "../src/utils/FakerDataUtil";
import { demoOutput } from "../src/utils/fakersample";

for (const contact of cdata) {
  test(`Advance DD test for ${contact.firstName} `, async ({ page }) => {
    logger.info("Test for Contact Creation is started...");
    const username = process.env.SF_USERNAME;
    const password = process.env.SF_PASSWORD;
    if (!username || !password) {
      throw new Error("Set SF_USERNAME and SF_PASSWORD in src/config/.env");
    }

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    const homePage = await loginPage.clickLoginButton();
    await homePage.expectServiceTitleToBeVisible();
    const contactsPage = await homePage.navigateToContactTab();
    await contactsPage.createNewContact(contact.firstName, contact.lastName);
    await contactsPage.expectContactLabelContainsFirstNameAndLastName(
      contact.firstName,
      contact.lastName
    );
    logger.info("Test for Contact Creation is completed");
  });
}

test("simple DD test", async ({ page }) => {
  logger.info("Test for Contact Creation is started...");
  const fname = "Sushmeta";
  const lname = "Joshi";
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername(process.env.SF_USERNAME!);
  await loginPage.fillPassword(process.env.SF_PASSWORD!);
  const homePage = await loginPage.clickLoginButton();
  await homePage.expectServiceTitleToBeVisible();
  const contactsPage = await homePage.navigateToContactTab();
  await contactsPage.createNewContact(fname, lname);
  await contactsPage.expectContactLabelContainsFirstNameAndLastName(
    fname,
    lname
  );
  logger.info("Test for Contact Creation is completed");
});

test("csv to json", async () => {
  convertCsvFileToJsonFile("data.csv", "datademo.json");
});


test("demo faker", async () => {
  console.log(demoOutput);
});

test("Faker", async () => {
  const testData = generateTestData(20);
  exportToJson(testData, "testData_en.json");
  await exportToCsv(testData, "testData_en.csv");
});