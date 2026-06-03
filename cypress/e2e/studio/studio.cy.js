describe("Cypress Studio Test - Salsabeel Scents", () => {

  beforeEach(() => {
    cy.visit("/")
    cy.wait(3000) // hydration + Clerk
  })

  it("User browses products and opens cart (Studio flow)", () => {

    /* ==== Test Created with Cypress Studio ==== */
    /* Record more steps: Cypress Open → this test → "Add Commands to Test" */
    /* ==== Cypress Studio ==== */

    // =========================
    // HOME PAGE ASSERTIONS
    // =========================
    cy.contains("Shop").should("be.visible")
    cy.contains("About Us").should("be.visible")

    // =========================
    // OPEN SHOP
    // =========================
    cy.contains("Shop")
      .click({ force: true })

    cy.location("pathname")
      .should("include", "/all-products")

    cy.wait(3000)

    // =========================
    // OPEN FIRST PRODUCT
    // =========================
    cy.get("p.md\\:text-base")
      .first()
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true })

    cy.location("pathname")
      .should("include", "/product/")

    cy.wait(2000)

    // =========================
    // ADD TO CART
    // =========================
    cy.contains("Add to Cart")
      .should("be.visible")
      .click({ force: true })

    cy.wait(2000)

    // =========================
    // OPEN CART
    // =========================
    cy.get("nav img[alt='cart icon']")
      .filter(":visible")
      .first()
      .click({ force: true })

    cy.location("pathname")
      .should("eq", "/cart")

    // =========================
    // CART ASSERTIONS
    // =========================
    cy.contains("Your Cart").should("be.visible")
    cy.contains("Order Summary").should("be.visible")
    cy.contains("Total").should("exist")
  })
})
