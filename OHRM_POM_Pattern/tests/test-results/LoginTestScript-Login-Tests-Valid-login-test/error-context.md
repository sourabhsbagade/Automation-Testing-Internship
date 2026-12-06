# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTestScript.spec.js >> Login Tests >> Valid login test
- Location: LoginTestScript.spec.js:7:3

# Error details

```
TypeError: LoginAction is not a constructor
```

# Test source

```ts
  1  | const { test,expect } = require('@playwright/test');
  2  | const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
  3  | 
  4  | 
  5  | 
  6  | test.describe('Login Tests', () => {
  7  |   test('Valid login test', async ({ page }) => {
  8  | 
> 9  |     const loginActionRef = new LoginAction(page,expect);
     |                            ^ TypeError: LoginAction is not a constructor
  10 |     
  11 | 
  12 |     await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  13 |     await loginActionRef.enterusername('admin');
  14 |     await loginActionRef.waitforsometime(3000)
  15 |     await loginActionRef.enterpassword('admin123');
  16 |     await loginActionRef.waitforsometime(3000)
  17 |     await loginActionRef.clickloginbutton();  
  18 |     await loginActionRef.waitforsometime(3000)
  19 |     await loginActionRef.closebrowser();
  20 |   });
  21 |   
  22 | });
```