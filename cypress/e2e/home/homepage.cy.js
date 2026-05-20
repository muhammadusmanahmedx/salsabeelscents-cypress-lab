describe("Homepage UI & Navigation - Salsabeel Scents", () => {

  before(() => {
    cy.log("Starting Homepage Test Suite");
  });

  beforeEach(() => {
    // Force desktop view so hero & CTA behave consistently
    cy.viewport(1440, 900);

    // Visit homepage
    cy.visit("/");

    // Small pause so page load is visible
    cy.wait(800);
  });

  it("Loads the homepage successfully", () => {
    cy.url().should("include", "salsabeelscents.vercel.app");
    cy.get("body").should("be.visible");

    cy.wait(500);
  });

  it("Displays navbar with navigation links and account button", () => {
    cy.get("nav").should("be.visible");

    cy.contains("Home").should("be.visible");
    cy.contains("Shop").should("be.visible");
    cy.contains("About Us").should("be.visible");

    cy.contains("Account").should("exist");

    cy.wait(700);
  });

  it("Displays hero section with heading and CTA", () => {
    // Headings (responsive-safe checks)
    cy.contains("AWAKEN YOUR", { timeout: 10000 })
      .should("exist");

    cy.wait(400);

    cy.contains("SalSabeel Scents")
      .should("exist");

    cy.wait(400);

    // CTA exists (visibility varies by breakpoint)
    cy.contains("Shop Now")
      .should("exist");

    cy.wait(800);
  });

  it("Navigates to Products page when clicking Shop Now", () => {
    cy.contains("Shop Now")
      .first()
      .click({ force: true });

    cy.wait(1000);

    cy.url().should("include", "/all-products");
  });

  it("Displays Popular Products section with product cards", () => {
    cy.scrollTo("center", { duration: 1000 });

    cy.contains("Popular products", { timeout: 10000 })
      .should("be.visible");

    cy.wait(500);

    // Ensure multiple product images/cards exist
    cy.get("img")
      .should("have.length.greaterThan", 3);
  });

  it("Displays product pricing and stock information", () => {
    cy.contains("Rs").should("exist");
    cy.contains("In Stock").should("exist");

    cy.wait(500);
  });

  it("Displays Featured Products section with tags", () => {
    cy.scrollTo("center", { duration: 1200 });

    cy.contains("Featured Products", { timeout: 10000 })
      .should("be.visible");

    cy.wait(400);

    cy.contains("MOST SOLD").should("exist");
    cy.contains("MOST LIKED").should("exist");
    cy.contains("STAR RATING").should("exist");
  });

  it("Displays brand value highlights section", () => {
    // Slow, human-like scroll
    cy.scrollTo("bottom", { duration: 1500 });

    cy.contains("Elevate Your Fragrance", { timeout: 15000 })
      .should("be.visible");

    cy.wait(400);

    cy.contains("Premium Quality").should("be.visible");
    cy.contains("Long Lasting").should("be.visible");
    cy.contains("Luxury Packaging").should("be.visible");
  });

  it("Displays footer with company and contact information", () => {
    cy.scrollTo("bottom", { duration: 1000 });

    cy.contains("Salsabeel Scents").should("be.visible");
    cy.contains("Privacy policy").should("be.visible");
    cy.contains("Get in touch").should("be.visible");

    cy.wait(500);
  });

});
