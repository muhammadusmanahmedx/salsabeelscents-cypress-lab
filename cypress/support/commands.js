Cypress.Commands.add("loginUI", () => {

  // 1️⃣ Open login modal
  cy.contains("Account", { timeout: 10000 })
    .should("be.visible")
    .click();

  // 2️⃣ Wait for Clerk modal
  cy.get(".cl-modalContent", { timeout: 15000 })
    .should("exist");

  // 3️⃣ EMAIL step
  cy.get("input#identifier-field", { timeout: 15000 })
    .should("exist")
    .clear()
    .type(Cypress.env("USER_EMAIL"));

  // Submit EMAIL (safe to click)
  cy.get("form.cl-form")
    .find("button[type='submit']")
    .first()
    .click({ force: true });

  // 4️⃣ PASSWORD step — wait until Clerk fully switches step
  cy.get("input#password-field", { timeout: 20000 })
    .should("exist")
    .should("not.be.disabled");

  // 5️⃣ Type PASSWORD + press ENTER (IMPORTANT)
  cy.get("input#password-field")
    .clear({ force: true })
    .type(`${Cypress.env("USER_PASSWORD")}{enter}`, {
      log: false,
      force: true,
      delay: 100
    });
});



// =========================
// ADMIN LOGIN (NEW)
// =========================
Cypress.Commands.add("loginAdminUI", () => {

  // Open login modal
  cy.contains("Account", { timeout: 10000 })
    .should("be.visible")
    .click();

  // Wait for Clerk modal
  cy.get(".cl-modalContent", { timeout: 15000 })
    .should("exist");

  // Admin Email
  cy.get("input#identifier-field", { timeout: 15000 })
    .clear()
    .type(Cypress.env("ADMIN_EMAIL"));

  cy.get("form.cl-form")
    .find("button[type='submit']")
    .first()
    .click({ force: true });

  // Admin Password
  cy.get("input#password-field", { timeout: 20000 })
    .should("exist")
    .should("not.be.disabled")
    .clear({ force: true })
    .type(`${Cypress.env("ADMIN_PASSWORD")}{enter}`, {
      log: false,
      force: true,
      delay: 100,
    });

  // Ensure admin login completed
  cy.get("button.cl-userButtonTrigger", { timeout: 20000 })
    .should("be.visible");
});
