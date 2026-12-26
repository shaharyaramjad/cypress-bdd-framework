# Cypress BDD Framework

A Cypress + Cucumber framework skeleton with a small local demo app to test.

## Run

```bash
npm install
```

```bash
npm run cy:run
```

One module or several: `npm run runModule Login,Inventory -- --headed`
HTML report: `npm run cy:report`

The demo app starts automatically with Cypress. Use `--env configFile=dev` to switch environment.

## Structure

| Folder | Holds |
|---|---|
| `cypress/e2e/backofficeUIFeatures` | Gherkin feature files, by module |
| `cypress/e2e/UISteps` | Step definitions and service functions |
| `cypress/pages` | Locators |
| `cypress/data-files` | Test data |
| `cypress/environments` | Environment settings |
| `demo-app` | Local app under test |

Login and Inventory are implemented. The other module folders are empty placeholders for new tests.
