# SauceDemo UI Test Cases

## Test cycle summary

| Field | Details |
|---|---|
| Project | SauceDemo POM Automation |
| Test cycle | SauceDemo UI regression |
| Application | [SauceDemo](https://www.saucedemo.com/) |
| Browser | Chromium |
| Latest execution | 2 passed, 0 failed |
| Execution date | 2026-11-28 |

> The two SauceDemo test scripts were run in Chromium and both passed. Screenshots below were captured from the live demo during a separate walkthrough of the same UI states; they are not Playwright-run attachments.
>
> The scripts currently do not contain explicit assertions for the final page state. The PASS status indicates the scripted actions completed without an unhandled error; the actual UI outcomes described below were also observed during screenshot capture.

## Jira-style test board

| Issue | Test case | Priority | Status |
|---|---|---:|---|
| SD-TC-001 | login with valid credentials | High | **PASS** |
| SD-TC-002 | complete checkout and logout | High | **PASS** |

### Scope note

`tests/testscript/DemoForm.spec.js` is in this folder but tests the separate DemoQA site (`demoqa.com`), not SauceDemo. It is not included in this SauceDemo test cycle.

---

## SD-TC-001 — login with valid credentials

**Type:** Functional / Authentication  
**Priority:** High  
**Status:** **PASS**  
**Test script:** `tests/testscript/LoginScript.spec.js`

### Preconditions

- SauceDemo is available.
- Use the standard demo account: username `standard_user`, password `secret_sauce`.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Open `https://www.saucedemo.com/`. | The SauceDemo login form is displayed. | Login form displayed. |
| 2 | Enter `standard_user` in the username field. | Username is entered in the field. | Username entered. |
| 3 | Enter `secret_sauce` in the password field. | Password is entered and masked. | Password entered. |
| 4 | Click **Login**. | The user is authenticated and the Products inventory page is displayed. | Products inventory page displayed. |
| 5 | Close the browser page. | The test page closes without an error. | Test completed and passed. |

### Evidence

![SauceDemo Products page after login](./screenshots/saucedemo-login-inventory.png)

---

## SD-TC-002 — complete checkout and logout

**Type:** Functional / Cart, checkout, and session  
**Priority:** High  
**Status:** **PASS**  
**Test script:** `tests/testscript/CheckoutTestScript.spec.js`

### Preconditions

- SauceDemo is available.
- Use the standard demo account: username `standard_user`, password `secret_sauce`.
- Checkout details for this test: first name `Sourabh`, last name `Bagade`, postal code `411004`.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Open SauceDemo and log in with `standard_user` / `secret_sauce`. | The Products inventory page is displayed. | Login completed and inventory page displayed. |
| 2 | Add **Sauce Labs Backpack** to the cart. | The product is added to the cart. | Backpack added. |
| 3 | Open the shopping cart. | The cart displays Sauce Labs Backpack. | Cart opened with the selected item. |
| 4 | Click **Checkout**. | The checkout information form is displayed. | Checkout form displayed. |
| 5 | Enter first name `Sourabh`, last name `Bagade`, and postal code `411004`. | The checkout form accepts the information. | Checkout information entered. |
| 6 | Click **Continue**. | The order overview is displayed. | Order overview displayed. |
| 7 | Click **Finish**. | Checkout completes and the order confirmation is displayed. | “Thank you for your order!” confirmation displayed. |
| 8 | Click **Back to Products**. | The Products inventory page is displayed again. | Returned to Products. |
| 9 | Open the menu and click **Logout**. | The session ends and the login form is displayed. | Logged out; login form displayed. |
| 10 | Close the browser page. | The test page closes without an error. | Test completed and passed. |

### Evidence

**Order confirmation**

![SauceDemo checkout completion](./screenshots/saucedemo-checkout-complete.png)

**Logged-out state**

![SauceDemo login form after logout](./screenshots/saucedemo-logout.png)

---

## Overall result

**Passed: 2 · Failed: 0 · Blocked: 0**

Screenshots are stored in the SauceDemo project folder under [`screenshots/`](./screenshots/).