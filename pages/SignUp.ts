import { Page, Locator, expect } from '@playwright/test';

export class SignUp {
    
    readonly page: Page;
    readonly email: Locator;
    readonly tosBtn: Locator;
    readonly signUpBtn: Locator;
    readonly password: Locator

    constructor(page: Page) {
        this.page = page;
        this.email = page.getByRole('textbox', { name: 'Email address' });
        this.tosBtn = page.locator('#terms-of-service');
        this.signUpBtn = page.getByRole('button', { name: 'Sign up' });
        this.password = page.getByRole('textbox', { name: 'Password' });
    }

    async navigateToSignUp(): Promise<SignUp> {
        await this.page.goto('/');
        const popUp = this.page.waitForEvent('popup');
        await this.page.getByRole('link', { name: 'Log In' }).click();
        const signUpTab = await popUp;
        await expect(signUpTab.locator('div').filter({ hasText: 'Loading...' }).nth(3)).not.toBeVisible({timeout: 30000});
        await signUpTab.getByRole('link', { name: 'Sign up' }).click();
        return new SignUp(signUpTab);
    }

    async signUpFull(email: string, password: string) {
        await this.inputEmailSignUp(email);
        await this.checkToS();
        await this.clickSignUpBtn();
        await expect(this.page.getByText('Fill in details to sign up')).toBeVisible();
        await this.inputPasswordSignUp(password);
        await this.signUpBtn.click();
    }

    async inputEmailSignUp(email: string) {
        await expect(this.page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
        await this.email.fill(email);
    }

    async checkToS() {
        await this.page.evaluate(() => {
            const checkbox = document.getElementById('terms-of-service') as HTMLInputElement;
            checkbox.checked = true;
            checkbox.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }

    async clickSignUpBtn() {
        await this.signUpBtn.click();
    }

    async inputPasswordSignUp(password: string) {
        await this.password.fill(password);
    }

}