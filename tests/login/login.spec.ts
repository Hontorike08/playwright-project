import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { ENV } from "../../config/env";

// set ENV=staging
// npx playwright test
// npx playwright test --debug
// npx playwright test --headed
// npx playwright test --grep "Invalid email or username below 5 character"

test('@staging Invalid email or username below 5 character in login page', async({ page }) => {
    const loginPage = await new LoginPage(page).navigateToLogin();

    await loginPage.inputEmailOrUsername('asd');

    await expect(loginPage.page.getByText('Username can only contain')).toBeVisible();
});

test('@staging Did not fill email or username in login page', async({ page }) => {
    const loginPage = await new LoginPage(page).navigateToLogin();

    await loginPage.inputEmailOrUsername('');

    await expect(loginPage.page.locator('#error-cs-username-required')).toBeVisible();
});

test('@staging Did not fill password field in login page', async({ page }) => {
    const loginPage = await new LoginPage(page).navigateToLogin();

    await loginPage.inputEmailOrUsername(ENV.TEST_USERNAME);
    await loginPage.inputPassword('');

    await expect(loginPage.page.locator('#error-cs-password-required')).toBeVisible();
});

test('@staging Input invalid username or password in login page', async({ page }) => {
    const loginPage = await new LoginPage(page).navigateToLogin();

    await loginPage.inputEmailOrUsername(ENV.TEST_USERNAME);
    await loginPage.inputPassword('asd');

    await expect(loginPage.page.getByText('Wrong username or password')).toBeVisible();
});

test('Input valid username or password in login page', async({ page }) => {
    const loginPage = await new LoginPage(page).navigateToLogin();

    await loginPage.inputEmailOrUsername(ENV.TEST_USERNAME);
    await loginPage.inputPassword(ENV.TEST_PASSWORD);

    await expect(loginPage.page.getByText('Welcome! Let\'s confirm your')).toBeVisible();
});