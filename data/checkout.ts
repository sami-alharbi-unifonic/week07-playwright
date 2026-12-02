export type Customer = {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
};

// Fictional training data only
export const customer: Customer = { firstName: 'Test', lastName: 'Buyer', postalCode: '12345' };

export const product = {
  name: 'Sauce Labs Backpack',
  price: '$29.99',
  tax: '$2.40',
  total: '$32.39',
} as const;
