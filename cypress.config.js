const { defineConfig } = require("cypress");
const { addMatchImageSnapshotPlugin } = require('cypress-image-snapshot/plugin');
const Papa = require('papaparse');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  projectId: process.env.CYPRESS_PROJECT_ID || "",
  e2e: {
    baseUrl: "https://salsabeelscents.vercel.app",
    // Enable Cypress Studio for interactive test generation
    experimentalStudio: true,
    setupNodeEvents(on, config) {
      // Register image snapshot plugin
      addMatchImageSnapshotPlugin(on, config);

      // Task to parse CSV files using PapaParse
      on('task', {
        parseCsv(filePath, options = {}) {
          const resolved = path.isAbsolute(filePath)
            ? filePath
            : path.join(config.projectRoot, filePath);
          const content = fs.readFileSync(resolved, 'utf8');
          return new Promise((resolve, reject) => {
            Papa.parse(content, {
              header: true,
              skipEmptyLines: true,
              ...options,
              complete: (results) => resolve(results.data),
              error: (err) => reject(err),
            });
          });
        },
        parseExcel(filePath) {
          const resolved = path.isAbsolute(filePath)
            ? filePath
            : path.join(config.projectRoot, filePath);
          const workbook = XLSX.readFile(resolved);
          const sheet = workbook.Sheets[workbook.SheetNames[0]];
          return XLSX.utils.sheet_to_json(sheet);
        },
      });

      // return the updated config
      return config;
    }
  },

  env: {
    // USER LOGIN
    USER_EMAIL: "musman@gmail.com",
    USER_PASSWORD: "musmanAST@2026",

    // ADMIN LOGIN
    ADMIN_EMAIL: "musman@gmail.com",
    ADMIN_PASSWORD: "musmanAST@2026",

    // Cypress Dashboard - set via environment when recording
    CYPRESS_RECORD_KEY: process.env.CYPRESS_RECORD_KEY || "",
    // example projectId for Dashboard analytics (set real id when recording)
    CYPRESS_PROJECT_ID: process.env.CYPRESS_PROJECT_ID || "",

    // Lab #4 — token-based captcha bypass (served locally via cy.intercept)
    RECAPTCHA_DEMO_PATH: "/captcha-demo",
    RECAPTCHA_TEST_TOKEN: "automation-bypass-token",
    // Pause between steps (ms) so each action is visible in Cypress Open
    STEP_DELAY_MS: 3000,
  },
});
