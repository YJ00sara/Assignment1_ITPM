# Singlish to Sinhala Translator – Playwright Tests

This project contains automated test cases written using Playwright
for testing the Singlish to Sinhala Translator web application.

## Prerequisites
- Node.js installed
- npm installed

## How to install
1. Open a terminal inside the project folder
2. Run: npm install
3. Run: npx playwright install

## How to run tests
- Run all tests:
  npx playwright test
  
- Run a specific tests:
  npx playwright test -g "Pos_Fun_0001"

- Run a specific tests: 
  npx playwright test tests/ui.spec.js -g "Pos_UI_0035"


- View test report:
  npx playwright show-report

## Test Types Covered
- Positive Functional Tests
- Negative Functional Tests
- UI Tests
