describe('Final Lab Demo - Cypress features', () => {
  before(() => {
    cy.fixture('loginCredentials').as('creds');
    cy.fixture('searchKeywords').as('keywords');
  });

  beforeEach(() => {
    Cypress.Cookies.preserveOnce('session_id');
  });

  it('Demonstrates UI login flow using custom command', () => {
    cy.visit('/');
    cy.loginUI();
    cy.get('button.cl-userButtonTrigger', { timeout: 10000 }).should('be.visible');
  });

  it('Demonstrates token-based captcha bypass (Lab #4)', () => {
    cy.visitRecaptchaDemo();
    cy.completeCaptchaAndSubmit();
  });

  it('Shows data-driven search using fixture keywords', function () {
    cy.visit('/');
    cy.get('@keywords').then((kws) => {
      kws.forEach((kw) => {
        cy.contains(kw, { timeout: 8000 }).should('exist');
      });
    });
  });

  it('Mocks API responses using cy.intercept', () => {
    cy.intercept('GET', '**/api/product/list', {
      statusCode: 200,
      body: {
        success: true,
        products: [{ _id: 'm1', name: 'Fixture Perfume', price: 100, category: 'Unisex' }],
      },
    }).as('getProducts');

    cy.visit('/all-products');
    cy.wait('@getProducts');
    cy.contains('Fixture Perfume', { timeout: 10000 }).should('be.visible');
  });

  it('Sends API requests directly from Cypress', () => {
    cy.request('GET', '/api/product/list').then((resp) => {
      expect(resp.status).to.eq(200);
      const body = typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body;
      expect(body.products).to.be.an('array');
    });
  });

  it('Performs visual snapshot for visual regression', () => {
    cy.visit('/');
    cy.wait(2000);
    cy.matchSnapshot('home-page');
  });

  it('Data-driven login credentials from JSON fixture', function () {
    cy.get('@creds').then((list) => {
      list.forEach((c) => {
        expect(c.email).to.be.a('string');
        expect(c.password).to.be.a('string');
        if (c.role === 'user') {
          expect(Cypress.env('USER_EMAIL')).to.eq(c.email);
        }
      });
    });
  });

  it('Reads CSV via PapaParse task', () => {
    cy.readCsv('cypress/fixtures/checkoutAddresses.csv').then((rows) => {
      expect(rows).to.have.length.greaterThan(0);
      expect(rows[0]).to.have.property('fullName');
    });
  });
});
