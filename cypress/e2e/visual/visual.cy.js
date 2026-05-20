describe("Visual Regression Tests - Salsabeel Scents", () => {

  beforeEach(() => {
    cy.visit("/")
    cy.wait(4000) // hydration + Clerk
  })

  /**
   * Stabilize UI before screenshot
   */
  const stabilizeUI = () => {
    // Hide Clerk UI if present
    cy.get("body").then(($body) => {
      if ($body.find(".cl-rootBox").length) {
        cy.get(".cl-rootBox").invoke("css", "visibility", "hidden")
      }
    })

    // Disable animations
    cy.document().then((doc) => {
      const style = doc.createElement("style")
      style.innerHTML = `
        *, *::before, *::after {
          transition: none !important;
          animation: none !important;
        }
      `
      doc.head.appendChild(style)
    })
  }

  // =========================
  // HOMEPAGE
  // =========================
  it("Homepage visual snapshot", () => {
    stabilizeUI()
    cy.screenshot("homepage")
  })

  // =========================
  // ALL PRODUCTS
  // =========================
  it("All Products page visual snapshot", () => {
    cy.contains("Shop").click({ force: true })
    cy.location("pathname").should("include", "/all-products")

    cy.wait(3000)
    stabilizeUI()

    cy.screenshot("all-products")
  })

  // =========================
  // PRODUCT DETAIL
  // =========================
  it("Product detail page visual snapshot", () => {
    cy.contains("Shop").click({ force: true })
    cy.wait(3000)

    cy.get("p.md\\:text-base")
      .first()
      .scrollIntoView()
      .click({ force: true })

    cy.location("pathname").should("include", "/product/")
    cy.wait(3000)

    stabilizeUI()
    cy.screenshot("product-detail")
  })

  // =========================
  // CART PAGE
  // =========================
  it("Cart page visual snapshot", () => {
    cy.contains("Shop").click({ force: true })
    cy.wait(3000)

    cy.get("p.md\\:text-base").first().click({ force: true })
    cy.contains("Add to Cart").click({ force: true })

    cy.get("nav img[alt='cart icon']")
      .filter(":visible")
      .first()
      .click({ force: true })

    cy.location("pathname").should("eq", "/cart")
    cy.wait(3000)

    stabilizeUI()
    cy.screenshot("cart-page")
  })
})
