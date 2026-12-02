import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly itemName: Locator;
  readonly itemPrice: Locator;
  readonly itemQuantity: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.itemName = page.getByTestId('inventory-item-name');
    this.itemPrice = page.getByTestId('inventory-item-price');
    this.itemQuantity = page.getByTestId('item-quantity');
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }
}
