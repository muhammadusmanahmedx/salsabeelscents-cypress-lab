describe("Login Test - Salsabeel Scents (Reusable Login)", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("Logs in using email & password via custom command", () => {

    cy.loginUI();

    // Final assertion
    cy.contains("Account", { timeout: 20000 })
      .should("be.visible");
  });

});
