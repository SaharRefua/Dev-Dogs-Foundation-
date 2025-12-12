import { Locator, Page } from "@playwright/test";
import { faker } from '@faker-js/faker/locale/en_US';
export class ContactForm {
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly messageInput: Locator;
    readonly submitButton: Locator;
    constructor(protected page: Page) {
        this.nameInput = this.page.locator('input[name="name"]');
        this.emailInput = this.page.locator('input[name="email"]');
        this.messageInput = this.page.locator('textarea[id="message"]').last();
        this.submitButton = this.page.getByRole('button', { name: 'Send' })
    }

    async fillContactInformation(name: string, email: string, message: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.messageInput.fill(name + ' ' + faker.lorem.sentence());
    }
    async clickSubmitButton() {
        await this.submitButton.click();
    }
}