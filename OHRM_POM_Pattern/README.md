# OrangeHRM (OHRM) UI Test Cases

**Project Maintainer:** Sourabh Bagade  
**GitHub:** [sourabhsbagade](https://github.com/sourabhsbagade)

## Test cycle summary

| Field | Details |
|---|---|
| Project | OrangeHRM POM Automation |
| Test cycle | OHRM UI regression |
| Application | [OrangeHRM demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login) |
| Browser | Chromium |
| Execution status | **3 Passed** |
| Status source | Latest result reported by the project owner |

> The test statuses below reflect the latest passing run reported by the project owner. The screenshots are UI evidence captured from the OrangeHRM demo during this documentation task; they are not Playwright-run attachments.

## Jira-style test board

| Issue | Test case | Priority | Status |
|---|---|---:|---|
| OHRM-TC-001 | Valid login test | High | **PASS** |
| OHRM-TC-002 | Valid Login and Admin Page Test | High | **PASS** |
| OHRM-TC-003 | Valid login test with Info Module without required values | Medium | **PASS** |

---

## OHRM-TC-001 — Valid login test

**Type:** Functional / Authentication  
**Priority:** High  
**Status:** **PASS**  
**Test script:** `tests/TestScripts/LoginTestScript.spec.js`

### Preconditions

- OrangeHRM demo is available.
- A browser page can access the demo login page.
- Test credentials: username `admin`, password `admin123`.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Open the OrangeHRM login URL. | The login form is displayed. | Login form displayed. |
| 2 | Enter `admin` in the username field. | Username is accepted in the field. | Username entered. |
| 3 | Enter `admin123` in the password field. | Password is accepted and masked. | Password entered. |
| 4 | Click **Login**. | User is authenticated and the Dashboard is displayed. | Dashboard displayed after login. |
| 5 | Close the browser page. | The test page closes without an error. | Page closed; test reported passed. |

### Evidence

![OrangeHRM dashboard after login](./screenshots/ohrm-login-dashboard.png)

---

## OHRM-TC-002 — Valid Login and Admin Page Test

**Type:** Functional / Admin user management  
**Priority:** High  
**Status:** **PASS**  
**Test script:** `tests/TestScripts/AdminTestScript.spec.js`

### Preconditions

- OrangeHRM demo is available.
- Test credentials: username `admin`, password `admin123`.
- The Admin account has access to **Admin → User Management → Users**.
- The test user `FMLName` is available for the deletion scenario.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Log in with `admin` / `admin123`. | The Dashboard is displayed. | Login completed. |
| 2 | Open the **Admin** module. | The Admin page and user-management options are displayed. | Admin page opened. |
| 3 | Open **User Management → Users**. | The System Users search form is displayed. | System Users page opened. |
| 4 | Enter `FMLName` in the Username filter and click **Search**. | The matching user is shown in the results. | Matching user found. |
| 5 | Click the delete icon for `FMLName`. | A delete confirmation dialog is displayed for the selected user. | Delete confirmation opened. |
| 6 | Confirm with **Yes, Delete**. | The selected user is deleted and a success notification is displayed. | Deletion completed; **Successfully Deleted** notification verified. |
| 7 | Close the browser page. | The test page closes without an error. | Page closed; test reported passed. |

### Evidence

The screenshot shows the Admin user-search results before deletion.

![OrangeHRM Admin user search](./screenshots/ohrm-admin-user-search.png)

---

## OHRM-TC-003 — Valid login test with Info Module without required values

**Type:** Functional / Employee personal details  
**Priority:** Medium  
**Status:** **PASS**  
**Test script:** `tests/TestScripts/InfoTestScript.spec.js`

### Preconditions

- OrangeHRM demo is available.
- Test credentials: username `admin`, password `admin123`.
- The logged-in account can access **My Info → Personal Details**.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Log in with `admin` / `admin123`. | The Dashboard is displayed. | Login completed. |
| 2 | Open **My Info → Personal Details**. | The Personal Details form is displayed. | Personal Details page opened. |
| 3 | Set first name to `Sourabh`, middle name to `Shridhar`, and last name to `Bagade`. | Name fields contain the entered values. | Name values entered. |
| 4 | Set Employee ID to `1008` and Other ID to `68678`. | ID fields contain the entered values. | ID values entered. |
| 5 | Set Driver's License Number to `BP875AD651`. | License field contains the entered value. | License number entered. |
| 6 | Set License Expiry Date to September 3, 2023 using the date picker. | The selected expiry date is shown in the form. | Expiry date selected. |
| 7 | Set Nationality to **Indian** and Marital Status to **Single**. | Both selections are displayed in their fields. | Nationality and marital status selected. |
| 8 | Set Date of Birth to September 3, 2002 using the date picker. | The selected birth date is shown in the form. | Birth date selected. |
| 9 | Select **Male**. | Male is selected. | Male selected. |
| 10 | Click **Save**. | Personal details are saved and a success notification is displayed. | Changes saved; **Successfully Updated** notification verified. |
| 11 | Close the browser page. | The test page closes without an error. | Page closed; test reported passed. |

### Evidence

![OrangeHRM My Info Personal Details page](./screenshots/ohrm-my-info-personal-details.png)

---

## Overall result

**Passed: 3 · Failed: 0 · Blocked: 0**

Screenshots are stored in the OHRM project folder under [`screenshots/`](./screenshots/).