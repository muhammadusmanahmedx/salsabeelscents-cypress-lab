describe("My Orders Page - Salsabeel Scents", () => {

  beforeEach(() => {
    cy.visit("/");
    cy.wait(3000); // Clerk hydration
  });

  it("Logs in and verifies My Orders page", () => {

    // =========================
    // LOGIN
    // =========================
    cy.loginUI();

    // =========================
    // OPEN USER MENU (FIXED)
    // =========================
    cy.get("button.cl-userButtonTrigger", { timeout: 20000 })
      .filter(":visible")     // 🔥 FIX
      .first()                // 🔥 FIX
      .should("be.visible")
      .click({ force: true });

    // =========================
    // CLICK MY ORDERS
    // =========================
    cy.contains("My Orders", { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    // =========================
    // ASSERT URL
    // =========================
    cy.location("pathname", { timeout: 10000 })
      .should("eq", "/my-orders");

    cy.wait(2000);

    // =========================
    // PAGE ASSERTIONS
    // =========================
    cy.contains("My Orders").should("be.visible");
    cy.contains("Track and manage your order history").should("exist");

    // =========================
    // ORDER DATA ASSERTIONS
    // =========================
    cy.contains("Order #").should("exist");
    cy.contains("Pending").should("exist");
    cy.contains("Rs").should("exist");

    // =========================
    // SCROLL & VERIFY DETAILS
    // =========================
    cy.scrollTo("bottom");
    cy.wait(1500);

    cy.contains("Delivery Address").should("exist");
    cy.contains("Order Summary").should("exist");
    cy.contains("Total Amount").should("exist");

    cy.wait(2000); // visual finish
  });

});
