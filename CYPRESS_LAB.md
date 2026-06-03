# Cypress Lab Checklist — Salsabeel Scents

## Status

| # | Requirement | Status | Where |
|---|-------------|--------|--------|
| 2 | Core commands (`describe`, `it`, `before`, `beforeEach`, `get`, `find`, `contains`, `click`, `type`, `should`, `wait`, `trigger`) | Done | `cypress/e2e/lab/all-requirements.cy.js`, all specs |
| 3 | Custom commands | Done | `cypress/support/commands.js` |
| 4 | Token-based captcha bypass | Done | `cypress/e2e/auth/recaptcha-bypass.cy.js` |
| 5 | Data-driven (JSON, array, CSV, Excel) | Done | `all-requirements.cy.js`, fixtures |
| 6 | Environment variables | Done | `cypress.config.js` → `env` |
| 7 | API mocking (`cy.intercept`) | Done | `api/api-mock.cy.js`, lab spec |
| 8 | API requests (`cy.request`) | Done | `api/api-requests.cy.js`, lab spec |
| 9 | Cypress Studio | Config on — record in Open | `experimentalStudio: true`, `studio/studio.cy.js` |
| 10 | Visual regression | Done | `visual/visual.cy.js`, `matchSnapshot` |
| 11 | Cypress Dashboard | Setup ready — needs your Cloud project | below |
| 12 | Dashboard analytics | After recording runs | below |

## Run tests

```powershell
cd salsabeelscents
npm install --legacy-peer-deps
npm run cypress:open
```

**Full lab suite:**
```powershell
npx cypress run --spec "cypress/e2e/lab/all-requirements.cy.js"
```

## Cypress Studio (#9)

1. `npm run cypress:open`
2. Open `cypress/e2e/studio/studio.cy.js`
3. Click the test → **Add Commands to Test** (magic wand)
4. Interact with the app → Save → Studio adds commands between the marker comments

## Cypress Dashboard (#11 & #12)

1. Create a project at [https://cloud.cypress.io](https://cloud.cypress.io)
2. Copy **Project ID** and **Record Key**
3. Set environment variables:

```powershell
$env:CYPRESS_PROJECT_ID="your-project-id"
$env:CYPRESS_RECORD_KEY="your-record-key"
```

4. Record a run:

```powershell
npm run cypress:record
```

Analytics (pass/fail, duration, flakes) appear in the Cypress Cloud dashboard after recording.

## Fixtures

| File | Used for |
|------|----------|
| `loginCredentials.json` | Multiple login rows |
| `searchKeywords.json` | Search keywords |
| `formSubmissions.json` | Captcha form rows |
| `checkoutAddresses.csv` | CSV data-driven |
| `searchKeywords.xlsx` | Excel data-driven (generated on `npm install`) |
