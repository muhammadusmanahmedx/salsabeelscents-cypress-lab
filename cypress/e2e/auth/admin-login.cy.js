describe("Admin Login Test - Salsabeel Scents (Reusable Admin Login)", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("Logs in as admin using email & password via custom command", () => {

    // 🔐 Admin login
    cy.loginAdminUI();

    // ✅ Final assertion (user button visible = logged in)
    cy.get("button.cl-userButtonTrigger", { timeout: 20000 })
      .should("be.visible");
  });

});
