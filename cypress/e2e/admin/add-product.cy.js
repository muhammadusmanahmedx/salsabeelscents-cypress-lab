describe("Admin Panel - Add Product", () => {

  beforeEach(() => {
    cy.visit("/");
    cy.loginAdminUI();

    // Wait for login + hydration
    cy.contains("Seller Dashboard", { timeout: 20000 }).should("be.visible");
  });

  it("Admin can add a new product successfully", () => {

    // Open Seller Dashboard
    cy.contains("Seller Dashboard").click({ force: true });
    cy.location("pathname").should("include", "/seller");

    // =========================
    // Upload Images (4 slots)
    // =========================
    cy.get("input[type='file']").eq(0)
      .selectFile("cypress/fixtures/product-images/image1.jpg", { force: true });

    // =========================
    // Fill Product Details
    // =========================
    cy.get("input[placeholder='Type here']")
      .first()
      .type("Cypress Test Perfume");

    cy.get("textarea[placeholder='Type here']")
      .type("This product was added via Cypress automation test");

    // Category
    cy.get("select").eq(0).select("Female");

    // Prices
    cy.get("input").filter('[type="number"]').eq(0).clear().type("2999");
    cy.get("input").filter('[type="number"]').eq(1).clear().type("1999");

    // Stock status
    cy.get("select").eq(1).select("In Stock");

    // =========================
    // Submit Product
    // =========================
    cy.contains("ADD").click({ force: true });

    // =========================
    // Assertion (Product added)
    // =========================
    cy.contains("Product added", { timeout: 10000 }).should("exist");
  });

});
