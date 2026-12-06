# PracticeTest UI Test Cases

**Project Maintainer:** Sourabh Bagade  
**GitHub:** [sourabhsbagade](https://github.com/sourabhsbagade)

## Test cycle summary

| Field | Details |
|---|---|
| Project | PracticeTest POM Automation |
| Test cycle | Practice table interaction |
| Application | [Practice Test Automation — Practice Test Table](https://practicetestautomation.com/practice-test-table/) |
| Browser | Chromium |
| Latest execution | 1 passed, 0 failed |
| Execution date | 2026-11-28 |

> The test was run in Chromium and passed. The screenshot was captured separately from the live page after selecting Java; the radio input was confirmed as checked.

## Jira-style test board

| Issue | Test case | Priority | Status |
|---|---|---:|---|
| PRACTICE-TC-001 | Practice test automation test case | Medium | **PASS** |

---

## PRACTICE-TC-001 — Practice test automation test case

**Type:** Functional / Table radio-button interaction  
**Priority:** Medium  
**Status:** **PASS**  
**Test script:** `tests/testscripts/PracticeTestAutomationScript.spec.js`

### Preconditions

- The Practice Test Automation site is available.
- The browser can open the Practice Test Table page.

### Test steps and results

| # | Action | Expected result | Actual result |
|---:|---|---|---|
| 1 | Open `https://practicetestautomation.com/practice-test-table/`. | The practice table page loads. | Page loaded. |
| 2 | Locate the **Java** radio button. | The Java option is available and visible. | Java option located. |
| 3 | Click **Java**. | Java becomes the selected radio option. | Java radio input reported `checked: true`; Any and Python remained unchecked. |
| 4 | Close the browser page. | The test page closes without an error. | Test completed and passed. |

### Evidence

![PracticeTest Java radio button selected](./screenshots/practicetest-java-radio-selected.png)

---

## Overall result

**Passed: 1 · Failed: 0 · Blocked: 0**

Screenshot is stored in the PracticeTest project folder under [`screenshots/`](./screenshots/).