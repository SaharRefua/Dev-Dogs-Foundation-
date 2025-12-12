import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ContactForm } from '../pages/contactForm';
let homePage: HomePage;
let contactForm: ContactForm;
test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  contactForm = new ContactForm(page);
  await homePage.goto();
});

test('verify menu items are visible in home page', async ({ page }) => {
  await homePage.clickMenuButton();
  const menuItems = await homePage.getAllMenuButtonsText();
  console.log(menuItems);
  await homePage.clickOnCloseMenu();
  await test.step('verify gill contact information is visible in home page', async () => {
    for (const item of menuItems) {
      if (item === 'Home') continue;
      await expect(page.getByRole('heading', { name: item })).toBeVisible();
    }
  });
  await test.step('fill contact infomaiont for each dog', async () => {
    for (const item of menuItems) {
      if (item === 'Home') continue;
      // await homePage.clickMenuButton();
      // await expect(page.getByRole('heading', { name: item })).toBeVisible();
      await page.getByRole('heading', { name: item }).click();
      // verify the dog page is loaded
      await expect(page.locator('h1').first()).toBeVisible();
      await contactForm.fillContactInformation(item, item + '@example.com', '+1 650-555-1234');
      await contactForm.clickSubmitButton();
      await expect(page.getByText('The specified method is not')).toBeVisible();
      await expect(page.getByText('MethodNotAllowed')).toBeVisible();
      await homePage.goto();

    }
  });
});

