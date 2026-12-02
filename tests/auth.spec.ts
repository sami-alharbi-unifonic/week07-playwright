import { test, expect } from './fixtures';
import { users, invalidLogins } from '../data/users';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.list).toBeVisible();
  });

  for (const { title, username, password, error } of invalidLogins) {
    test(title, async ({ loginPage }) => {
      await loginPage.login(username, password);

      await expect(loginPage.error).toHaveText(error);
      await expect(loginPage.loginButton).toBeVisible();
    });
  }

  test('user can log out', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.list).toBeHidden();
  });
});
