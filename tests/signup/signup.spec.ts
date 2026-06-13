import { test, expect } from "@playwright/test";
import { SignUp } from "../../pages/SignUp";
import { ENV } from "../../config/env";

// npx playwright test --grep "Sign Up with weak password"

test('@staging Invalid email in sign up page', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.inputEmailSignUp('asd');
    await signUpPage.checkToS();
    await signUpPage.clickSignUpBtn();

    await expect(signUpPage.page.getByText('Email is not valid.')).toBeVisible();
});

test('@staging Did not fill email field in sign up page', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.inputEmailSignUp('');
    await signUpPage.checkToS();
    await signUpPage.clickSignUpBtn();

    await expect(signUpPage.page.getByText('Please enter an email address', { exact: true })).toBeVisible();
});

test('@staging Did not check ToS in sign up page', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.inputEmailSignUp(ENV.TEST_EMAIL);
    await signUpPage.clickSignUpBtn();

    await expect(signUpPage.page.getByText('This is required', { exact: true })).toBeVisible();
});

test('@staging Sign Up with weak password sign up page', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.signUpFull(ENV.TEST_EMAIL, 'asd');

    await expect(signUpPage.page.getByText('The password is too weak', { exact: true })).toBeVisible();
});

test('@staging Did not fill password field in sign up page', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.signUpFull(ENV.TEST_EMAIL, '');

    await expect(signUpPage.page.getByText('Password is required', { exact: true })).toBeVisible();
});

test('Sign Up full flow', async({ page }) => {
    const signUpPage = await new SignUp(page).navigateToSignUp();

    await signUpPage.signUpFull(ENV.TEST_EMAIL, ENV.TEST_PASSWORD);

    await expect(signUpPage.page.getByText('Confirm your email address')).toBeVisible();
});