import { expect, type Page } from "@playwright/test";
import HomePage from "./HomePage";
import logger from "../utils/LoggerUtil";
import { Logger } from "winston";

export default class LoginPage {
  private readonly usernameInputSelector = "#username";
  private readonly passwordInputSelector = "#password";
  private readonly loginButtonSelector = "#Login";

  constructor(private page: Page) {}



  async navigateToLoginPage() {
   await this.page.goto("/");
    logger.info("Navigated to login page");
  }

  async fillUsername(username: string) {
    const usernameInput = this.page.locator(this.usernameInputSelector);
    await usernameInput.fill(username);
    await usernameInput.press("Enter");
     logger.info("Username filled");
  }

 async fillPassword(password: string) {
    await this.page.locator(this.passwordInputSelector)
        .waitFor({ state: "visible", timeout: 15000 });
    await this.page.locator(this.passwordInputSelector).fill(password);
    logger.info("Password filled")
}

  async clickLoginButton() {
    await this.page
    .locator(this.loginButtonSelector).click()
    .catch((error) => {
        logger.error(`Error clicking login button: ${'error'}`);
        throw error; // rethrow the error if needed
        });
        // .then(() => logger.info("Clicked login button"));

    const homePage = new HomePage(this.page);
    return homePage;
  

    }
}
