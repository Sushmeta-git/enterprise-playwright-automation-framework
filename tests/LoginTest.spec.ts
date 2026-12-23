import {test} from "@playwright/test";
import LoginPage from "../src/pages/LoginPage";
import {encrypt,decrypt} from "../src/utils/CryptojsUtil";
import {encryptEnvFile,decryptEnvFile} from "../src/utils/EncryptEnvFile";
import logger from "../src/utils/LoggerUtil.ts";
test("test",async({page})=>{
    const username = process.env.SF_USERNAME;
    const password = process.env.SF_PASSWORD;
    if (!username || !password) {
        throw new Error("Set SF_USERNAME and SF_PASSWORD in src/config/.env");
    }

    const loginPage = new LoginPage(page);
    

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername(process.env.SF_USERNAME!);
    await loginPage.fillPassword(process.env.SF_PASSWORD!);

    const homePage = await loginPage.clickLoginButton();
     // Step 2: Pause for manual MFA
    await page.pause();

    // Step 3: Verify Salesforce Home Page
    await homePage.expectServiceTitleToBeVisible();
    logger.info("Test for login is completed")
});

test("sample env test",async({page})=>{

    console.log(process.env.NODE_ENV);
     console.log(process.env.username);
     console.log(process.env.password);

     //encryption/decryption test
     const plaintext="Hello, World!";
     const encryptedText = encrypt(plaintext);
     console.log('SALT:', process.env.SALT);
        console.log('Encrypted:', encryptedText);
        const decryptedText = decrypt(encryptedText);
        console.log('Decrypted:', decryptedText);
// encryptEnvFile();


});