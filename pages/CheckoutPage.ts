import { Page, Locator } from '@playwright/test';
import type { Customer } from '../data/checkout';

export class CheckoutPage {
  readonly title: Locator;
  readonly error: Locator;
  readonly itemName: Locator;
  readonly itemPrice: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.error = page.getByTestId('error');
    this.itemName = page.getByTestId('inventory-item-name');
    this.itemPrice = page.getByTestId('inventory-item-price');
    this.paymentInfo = page.getByTestId('payment-info-value');
    this.shippingInfo = page.getByTestId('shipping-info-value');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.confirmation = page.getByTestId('complete-header');
  }

  async fillDetails(details: Partial<Customer>) {
    const { firstName, lastName, postalCode } = details;
    if (firstName !== undefined) await this.page.getByTestId('firstName').fill(firstName);
    if (lastName !== undefined) await this.page.getByTestId('lastName').fill(lastName);
    if (postalCode !== undefined) await this.page.getByTestId('postalCode').fill(postalCode);
  }

  async continue() {
    await this.page.getByTestId('continue').click();
  }

  async finish() {
    await this.page.getByTestId('finish').click();
  }
}
