import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    
    readonly page: Page;
    readonly email: Locator;
    readonly continueBtn: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly signInBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.email = page.getByRole('textbox', { name: 'Email or username' });
        this.continueBtn = page.getByRole('button', { name: 'Continue', exact: true })
        this.username = page.locator('#username');
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.signInBtn = page.getByRole('button', { name: 'Sign in' });
    }

    async navigateToLogin(): Promise<LoginPage> {
        await this.page.goto('/');
        const popUp = this.page.waitForEvent('popup');
        await this.page.getByRole('link', { name:'Log In' }).click();
        const loginTab = await popUp;
        await expect(loginTab.locator('div').filter({ hasText: 'Loading...' }).nth(3)).not.toBeVisible({timeout: 30000});
        return new LoginPage(loginTab);
    }

    async inputEmailOrUsername(email: string) {
        await expect(this.page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
        await this.email.fill(email);
        await this.continueBtn.click();
    }

    async inputPassword(password: string) {
        await expect(this.page.getByRole('heading', { name: 'Sign in to continue' })).toBeVisible();
        await this.password.fill(password);
        await this.signInBtn.click();
    }

}