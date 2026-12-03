# Week 7: Maintainable Playwright Tests

Browser tests for the Sauce Demo shop (https://www.saucedemo.com). This is a refactor of the Week 6 tests using page objects and typed test data. It uses fictional demo data only.

## How to run

You need Node.js installed.

```bash
npm install
npx playwright install
npm test
```

Run with 1 and 3 workers:

```bash
npx playwright test --workers=1
npx playwright test --workers=3
```

Open the HTML report:

```bash
npm run report
```

## Code checks

```bash
npm run lint
npm run format:check
```

ESLint (with the Playwright plugin) fails on hard waits such as `waitForTimeout`. To fix the code style, run `npm run format`.

## Structure

Before (Week 6):

```
tests/
  fixtures.ts        login details and login steps
  auth.spec.ts       selectors, actions and checks
  checkout.spec.ts   selectors, actions and checks
```

After (Week 7):

```
pages/               how to do things (selectors and actions)
  LoginPage.ts
  InventoryPage.ts
  CartPage.ts
  CheckoutPage.ts
data/                typed test data
  users.ts
  checkout.ts
tests/               what should happen (checks)
  fixtures.ts        gives page objects to the tests
  auth.spec.ts
  checkout.spec.ts
features/            Gherkin documentation
```

## Review summary

| Ticket  | Change                                                                  |
| ------- | ----------------------------------------------------------------------- |
| E2E 701 | Selectors and actions moved into four page objects                      |
| E2E 702 | Invalid logins run from one typed list. Added the unknown user case     |
| E2E 703 | New structure, README, lint and format checks, old HTML reports removed |

Coverage went from 10 tests to 11. All Week 6 scenarios are kept.

## What is tested

Login and logout (`tests/auth.spec.ts`), 7 tests:

1. Standard user can log in
2. Locked out user is rejected
3. Wrong password is rejected
4. Unknown user is rejected
5. Username is required
6. Password is required
7. User can log out

Cart and checkout (`tests/checkout.spec.ts`), 4 tests:

1. Cart shows the added product and price
2. Checkout requires all fields
3. Overview shows the correct order
4. Purchase completes with a confirmation

The 11 tests run on Chromium and Firefox, which gives 22 results.

## Design decisions

1. Page objects hold selectors and actions. Business checks stay in the tests, so a reader can see what each test proves.
2. Invalid logins are a typed list in `data/users.ts`. A new case is one new entry.

Exception: page objects expose locators so that tests can check them. The checkout setup also checks the cart badge, so the item is added before the cart opens.

## Trade offs

1. There are more files than in Week 6, which is more structure than 11 tests strictly need.
2. Fixtures now provide page objects. User details are imported as plain data.
3. Expected prices, tax and total are typed by hand for one product.

## Independence

Each test gets a fresh browser context and logs in by itself. Test data is only read, never changed.

## Test evidence

The suite was run on 3 December 2026. Each run has 22 results (11 tests on Chromium and Firefox).

| Run                  | Result             | Time  |
| -------------------- | ------------------ | ----- |
| 1 worker, first try  | 21 passed, 1 flaky | 1.7m  |
| 1 worker, second try | 22 passed          | 1.4m  |
| 3 workers            | 22 passed          | 35.9s |

The tests pass both one at a time and in parallel, which shows they do not depend on each other.

| File                                            | Shows                                   |
| ----------------------------------------------- | --------------------------------------- |
| `evidence/week07-workers1-flaky.txt` and `.png` | First 1 worker run, with the flaky test |
| `evidence/week07-workers1.txt` and `.png`       | Second 1 worker run                     |
| `evidence/week07-workers3.txt` and `.png`       | 3 worker run                            |

## Failures and blockers

There are no blockers. Two failures were found and investigated.

### 1. Flaky logout test

1. In the first 1 worker run, "user can log out" failed once on Chromium.
2. The error was `page.goto: net::ERR_NETWORK_CHANGED`, at the first step, when `LoginPage.goto()` opened the login page.
3. The network connection of the test machine changed while the page was loading. The failure happened before any logout step, the retry passed, and the same test passed on Firefox and in every other run.
4. Playwright marked it flaky instead of failed because `retries: 1` is set. No code change was needed.

### 2. Format check on Windows

1. `npm run format:check` failed on all 14 files on Windows.
2. The code style was correct. Git on Windows checks files out with CRLF line endings, and Prettier expects LF by default.
3. The fix was `"endOfLine": "auto"` in `.prettierrc.json`. After that, the format check passed.

## Known limitations

1. The tests use the live public demo site, so they can fail if the site changes, the site is slow or the network drops.
2. Only the standard and locked out demo accounts are used.
3. Only one product (Sauce Labs Backpack) is used.
4. Safari (WebKit) is not covered.
5. The Gherkin files are documentation only and are not run by Cucumber.

## Follow up items

1. Add the other demo users, such as the problem user.
2. Add WebKit.
3. Run lint, format check and tests on every pull request.