describe("API Tests - Salsabeel Scents (cy.request)", () => {

  const BASE_URL = "https://salsabeelscents.vercel.app";

  // =========================
  // PRODUCT LIST (PUBLIC)
  // =========================
  it("GET - fetch product list", () => {

    cy.request({
      method: "GET",
      url: `${BASE_URL}/api/product/list`,
    }).then((response) => {

      expect(response.status).to.eq(200);

      // 🔥 FIX: Parse body if it is a string
      const body =
        typeof response.body === "string"
          ? JSON.parse(response.body)
          : response.body;

      expect(body).to.have.property("success", true);
      expect(body).to.have.property("products").that.is.an("array");
      expect(body.products.length).to.be.greaterThan(0);

      const product = body.products[0];
      expect(product).to.include.all.keys(
        "_id",
        "name",
        "price",
        "offerPrice",
        "category",
        "stock"
      );
    });
  });

  // =========================
  // CATEGORIES (PUBLIC)
  // =========================
  it("GET - fetch categories", () => {

    cy.request({
      method: "GET",
      url: `${BASE_URL}/api/categories`,
    }).then((response) => {

      expect(response.status).to.eq(200);

      const body =
        typeof response.body === "string"
          ? JSON.parse(response.body)
          : response.body;

      expect(body).to.have.property("success", true);
      expect(body).to.have.property("categories").that.is.an("array");
      expect(body.categories.length).to.be.greaterThan(0);
    });
  });

  // =========================
  // SINGLE PRODUCT (PROTECTED)
  // =========================
  it("GET - single product should FAIL when not logged in", () => {

    cy.request({
      method: "GET",
      url: `${BASE_URL}/api/product/invalid-id`,
      failOnStatusCode: false,
    }).then((response) => {

      expect(response.status).to.eq(401);

      const body =
        typeof response.body === "string"
          ? JSON.parse(response.body)
          : response.body;

      expect(body).to.have.property("success", false);
      expect(body.message.toLowerCase()).to.include("login");
    });
  });

});
