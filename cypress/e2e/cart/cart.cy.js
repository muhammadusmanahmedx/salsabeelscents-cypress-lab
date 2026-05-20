describe("Cart Functionality - Salsabeel Scents", () => {

  beforeEach(() => {
    cy.visit("/");
    cy.wait(2500); // Clerk + hydration
  });

  it("Logs in, adds multiple products to cart, and opens cart from navbar", () => {

    // =========================
    // LOGIN FIRST (REUSABLE)
    // =========================
    cy.loginUI();

    // confirm login success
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
    // PRODUCT 1
    // =========================
    cy.get("p.md\\:text-base")
      .first()
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });

    cy.location("pathname").should("include", "/product/");
    cy.wait(2000);

    cy.contains("Add to Cart")
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000);

    // =========================
    // BACK TO SHOP
    // =========================
    cy.contains("Shop")
      .should("be.visible")
      .click({ force: true });

    cy.location("pathname").should("include", "/all-products");
    cy.wait(3000);

    // =========================
    // PRODUCT 2
    // =========================
    cy.get("p.md\\:text-base")
      .eq(1)
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });

    cy.location("pathname").should("include", "/product/");
    cy.wait(2000);

    cy.contains("Add to Cart")
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000);

    // =========================
    // OPEN CART (SAFE)
    // =========================
    cy.get("nav img[alt='cart icon']")
      .filter(":visible")
      .first()
      .click({ force: true });

    cy.location("pathname").should("eq", "/cart");
    cy.wait(2000);

    // =========================
    // ASSERTIONS
    // =========================
    cy.contains("Your Cart").should("be.visible");
    cy.contains("Order Summary").should("be.visible");
    cy.contains("Total").should("exist");

    cy.wait(3000);
  });

});
