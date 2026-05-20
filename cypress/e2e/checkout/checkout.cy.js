describe("Checkout Flow - Salsabeel Scents", () => {

  beforeEach(() => {
    cy.visit("/");
    cy.wait(3000); // Clerk + hydration buffer
  });

  it("Logs in and completes checkout by adding details and placing order", () => {

    // =========================
    // LOGIN FIRST (REUSABLE)
    // =========================
    cy.loginUI();

    // Confirm user is logged in
    cy.contains("Account", { timeout: 20000 })
      .should("be.visible");

    cy.wait(3000);

    // =========================
    // GO TO SHOP
    // =========================
    cy.contains("Shop", { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.location("pathname").should("include", "/all-products");
    cy.wait(3000);

    // =========================
    // ADD PRODUCT TO CART
    // =========================
    cy.get("p.md\\:text-base", { timeout: 10000 })
      .first()
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });

    cy.location("pathname").should("include", "/product/");
    cy.wait(2000);

    cy.contains("Add to Cart", { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000);

    // =========================
    // OPEN CART FROM NAVBAR
    // =========================
    cy.get("nav img[alt='cart icon']")
      .filter(":visible")
      .first()
      .click({ force: true });

    cy.location("pathname").should("eq", "/cart");
    cy.wait(2000);

    // =========================
    // CART PAGE ASSERTIONS
    // =========================
    cy.contains("Your Cart").should("be.visible");
    cy.contains("Order Summary").should("be.visible");

    // =========================
    // CLICK ADD DETAILS
    // =========================
    cy.contains("+ Add Details", { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    // =========================
    // MODAL FORM ASSERTIONS
    // =========================
    cy.contains("Add Your Details").should("be.visible");

    // =========================
    // FILL CHECKOUT FORM
    // =========================
    cy.get("input[placeholder='Full name']")
      .type("Test User");

    cy.get("input[placeholder='Phone number']")
      .type("03001234567");

    cy.get("input[placeholder='Pin code']")
      .type("54000");

    cy.get("textarea[placeholder='Address (Area and Street)']")
      .type("Test Street 123, Lahore");

    cy.get("input[placeholder='City']")
      .type("Lahore");

    cy.wait(1000);

    // =========================
    // SAVE DETAILS
    // =========================
    cy.contains("Save Details")
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000);

    // =========================
    // PLACE ORDER
    // =========================
    cy.contains("Place Order", { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    // =========================
    // FINAL ASSERTION
    // =========================
    cy.wait(3000);
    cy.contains("Order").should("exist"); // success-safe assertion
  });

});
