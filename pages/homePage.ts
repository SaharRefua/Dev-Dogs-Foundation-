import { Locator, Page, expect } from "@playwright/test";

export class HomePage {
    readonly menuButton: Locator;
    constructor(protected page: Page) {
        this.menuButton = this.page.locator('a[href="#menu"]').first();
    }
    async goto() {
        await this.page.goto('https://qa-tipalti-assignment.tipalti-pg.com/index.html');
        await this.page.waitForLoadState('networkidle');
        await expect(this.page.getByText('Meet the Tipalti\'s dev-')).toBeVisible();
        await expect(this.page.getByRole('heading', { name: 'The Tipalti Dev-Dogs Foundation ' })).toBeVisible();
    }
    async clickMenuButton() {
        await this.menuButton.click();
        await expect(this.page.locator('#menu li a ').first()).toBeVisible();
    }

    async getAllMenuButtonsText() {
        return await this.page.locator('#menu li a ').allTextContents();
    }

    async clickOnCloseMenu() {
        await this.page.getByRole('link', { name: 'Close' }).click();
    }

    async clickOnDogButtonByName(name: string) {
        await this.page.getByRole('link', { name: name }).click();
    }
}
