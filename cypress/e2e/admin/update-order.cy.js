describe("Admin - Update Order Status", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.loginAdminUI();

    cy.contains("Seller Dashboard").click();
    cy.location("pathname").should("include", "/seller");
  });

  it("Updates order status to Delivered", () => {
    cy.contains("Orders").click();
    cy.location("pathname").should("include", "/seller/orders");

    cy.contains("Order #").first().scrollIntoView();

    cy.get("select")
      .first()
      .select("Delivered", { force: true });

    // Final assertion
    cy.contains("Delivered").should("exist");
  });
});
