describe("API Mock Tests - Salsabeel Scents (cy.intercept)", () => {

  beforeEach(() => {

    cy.intercept("GET", "/api/product/list", {
      statusCode: 200,
      body: [
        {
          _id: "mock1",
          name: "Mock Perfume 1",
          price: 1999,
          category: "Female",
        },
        {
          _id: "mock2",
          name: "Mock Perfume 2",
          price: 2499,
          category: "Male",
        }
      ],
    }).as("mockProducts");

    cy.intercept("GET", "/api/categories", {
      statusCode: 200,
      body: ["Female", "Male", "Unisex"],
    }).as("mockCategories");
  });

  it("Loads products using mocked API data", () => {

    cy.visit("/all-products");

    cy.wait("@mockProducts");
    cy.wait("@mockCategories");

    cy.contains("Mock Perfume 1", { timeout: 10000 }).should("be.visible");
    cy.contains("Mock Perfume 2").should("be.visible");
  });

});
