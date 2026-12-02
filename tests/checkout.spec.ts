import { test, expect } from './fixtures';
import { users } from '../data/users';
import { customer, product } from '../data/checkout';

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addToCart(product.name);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
  });

  test('cart shows the added product and price', async ({ cartPage }) => {
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemName).toHaveText(product.name);
    await expect(cartPage.itemPrice).toHaveText(product.price);
    await expect(cartPage.itemQuantity).toHaveText('1');
  });

  test('checkout requires all fields', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();

    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText('Error: First Name is required');

    await checkoutPage.fillDetails({ firstName: customer.firstName });
    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText('Error: Last Name is required');

    await checkoutPage.fillDetails({ lastName: customer.lastName });
    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText('Error: Postal Code is required');
  });

  test('overview shows the correct order', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await checkoutPage.fillDetails(customer);
    await checkoutPage.continue();

    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.itemName).toHaveText(product.name);
    await expect(checkoutPage.itemPrice).toHaveText(product.price);
    await expect(checkoutPage.paymentInfo).toHaveText('SauceCard #31337');
    await expect(checkoutPage.shippingInfo).toHaveText('Free Pony Express Delivery!');
    await expect(checkoutPage.subtotal).toHaveText(`Item total: ${product.price}`);
    await expect(checkoutPage.tax).toHaveText(`Tax: ${product.tax}`);
    await expect(checkoutPage.total).toHaveText(`Total: ${product.total}`);
  });

  test('purchase completes with a confirmation', async ({
    cartPage,
    checkoutPage,
    inventoryPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.fillDetails(customer);
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});
