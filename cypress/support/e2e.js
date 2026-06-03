// This support file is processed and loaded automatically before your test files.
// You can put global configuration and behavior that modifies Cypress here.

import './commands';
import 'cypress-image-snapshot/command';

// Prevent uncaught exceptions in app from failing tests by default.
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});
