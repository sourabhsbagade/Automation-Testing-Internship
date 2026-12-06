# \# Automation Testing Internship

# 

# A collection of UI automation testing projects developed using \*\*Playwright with JavaScript\*\*, following the \*\*Page Object Model (POM)\*\* design pattern.

# 

# \## Projects

# 

# \### 1. OrangeHRM – POM Automation

# \- Application: \[OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/)

# \- Covers login, Admin module, and Personal Information workflows.

# \- Includes test scripts and execution screenshots.

# 

# \### 2. SauceDemo – POM Automation

# \- Application: \[SauceDemo](https://www.saucedemo.com/)

# \- Covers login, product inventory, checkout, and logout workflows.

# \- Includes test scripts and execution screenshots.

# 

# \### 3. PracticeTest – POM Automation

# \- Application: \[Practice Test Automation](https://practicetestautomation.com/practice-test-table/)

# \- Covers table interaction and Java radio-button selection.

# \- Includes test scripts and screenshots.

# 

# \## Tech Stack

# 

# \- JavaScript

# \- Playwright

# \- Node.js and npm

# \- Page Object Model (POM)

# \- Git and GitHub

# \- Jenkins

# 

# \## Repository Structure

# 

# ```text

# Automation-Testing-Internship/

# │

# ├── OHRM\_POM\_Pattern/

# │   ├── tests/

# │   ├── screenshots/

# │   ├── playwright.config.js

# │   └── package.json

# │

# ├── SauceDemo\_POM\_Pattern/

# │   ├── tests/

# │   ├── screenshots/

# │   ├── playwright.config.js

# │   └── package.json

# │

# ├── PracticeTest\_POM\_Pattern/

# │   ├── tests/

# │   ├── screenshots/

# │   ├── playwright.config.js

# │   └── package.json

# │

# ├── JenkinsFile

# ├── .gitignore

# └── README.md

# ```

# 

# \*Note: Each project maintains its own configuration and dependencies.\*

# 

# \## Getting Started

# 

# \### Prerequisites

# \- Node.js (version 20 or later recommended)

# \- npm

# \- Git

# 

# \### Installation

# 

# Navigate to the project directory you want to execute:

# 

# ```bash

# cd OHRM\_POM\_Pattern

# npm ci

# npx playwright install

# ```

# 

# Repeat for `SauceDemo\_POM\_Pattern` or `PracticeTest\_POM\_Pattern` as required.

# 

# \### Run Tests

# 

# ```bash

# npx playwright test

# ```

# 

# Run tests in headed mode:

# 

# ```bash

# npx playwright test --headed

# ```

# 

# Run tests on a specific browser:

# 

# ```bash

# npx playwright test --project=chromium

# ```

# 

# \### View HTML Report

# 

# ```bash

# npx playwright show-report

# ```

# 

# \## Jenkins Integration

# 

# The repository includes a Jenkins pipeline file for executing automation projects.

# 

# The pipeline supports:

# \- Project selection

# \- Browser selection (Chromium, Firefox, WebKit)

# \- Dependency installation

# \- Playwright browser installation

# \- Test execution

# \- JUnit results and HTML report archiving

# 

# \*\*Note:\*\* The current pipeline uses Windows `bat` commands and requires a compatible Windows Jenkins agent.

# 

# \## Test Evidence

# 

# Screenshots are maintained in the respective project's `screenshots` directory for documentation and test evidence.

# 

# \## Author

# 

# \*\*Sourabh Shridhar Bagade\*\*

# 

# GitHub: \[@sourabhsbagade](https://github.com/sourabhsbagade)

# 

# \---

# 

# This repository documents hands-on practice and learning in UI automation testing using Playwright and JavaScript.

