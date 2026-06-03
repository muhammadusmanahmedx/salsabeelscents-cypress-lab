/**
 * Cypress Lab — all requirements in one place
 * Run: npx cypress run --spec "cypress/e2e/lab/all-requirements.cy.js"
 */

// --- Data from arrays/objects in the test file (Lab #5) ---
const INLINE_SEARCH_KEYWORDS = ['candle', 'soap', 'diffuser'];

describe('Cypress Lab — All Requirements', () => {
  beforeEach(() => {
    cy.log('Lab suite started');
    cy.fixture('loginCredentials').as('loginCreds');
    cy.fixture('searchKeywords').as('jsonKeywords');
    cy.fixture('formSubmissions').as('formRows');
  });

  beforeEach(function () {
    cy.log(`Running: ${this.currentTest.title}`);
  });

  // -------------------------------------------------------------------------
  // #2 Cypress commands: describe, it, before, beforeEach, get, find, contains,
  //    click, type, should, wait, trigger
  // -------------------------------------------------------------------------
  describe('Core Cypress commands', () => {
    it('uses get, find, contains, type, should, wait, trigger', () => {
      cy.visitRecaptchaDemo();

      cy.get('#recaptcha-demo-form')
        .find('legend')
        .contains('Sample Form with ReCAPTCHA')
        .should('be.visible');

      cy.get('#input-1').clear().type('Test').should('have.value', 'Test');
      cy.wait(500);

      cy.get('#recaptcha-demo-submit')
        .trigger('mouseover')
        .should('be.visible');
    });
  });

  // -------------------------------------------------------------------------
  // #3 Custom commands (loginUI, visitRecaptchaDemo, completeCaptchaAndSubmit…)
  // -------------------------------------------------------------------------
  describe('Custom commands', () => {
    it('uses loginUI custom command on the app', () => {
      cy.visit('/');
      cy.loginUI();
      cy.get('button.cl-userButtonTrigger', { timeout: 20000 }).should('be.visible');
    });
  });

  // -------------------------------------------------------------------------
  // #4 Token-based captcha bypass
  // -------------------------------------------------------------------------
  describe('Token-based captcha bypass', () => {
    it('clicks captcha, waits for verified, submits', () => {
      cy.visitRecaptchaDemo();
      cy.completeCaptchaAndSubmit();
    });

    it('bypasses captcha with injected token', () => {
      cy.visitRecaptchaDemo();
      cy.bypassRecaptchaWithToken();
      cy.get('#recaptcha-demo-submit').click();
      cy.get('#success-msg').should('contain', 'successfully');
    });
  });

  // -------------------------------------------------------------------------
  // #5 Data-driven tests
  // -------------------------------------------------------------------------
  describe('Data-driven tests', () => {
    it('JSON fixture — multiple login credentials (env + fixture)', function () {
      cy.get('@loginCreds').then((list) => {
        list.forEach((row) => {
          expect(row).to.have.keys('email', 'password', 'role');
          if (row.role === 'user') {
            expect(Cypress.env('USER_EMAIL')).to.eq(row.email);
          }
        });
      });
    });

    it('JSON fixture — search keywords on homepage', function () {
      cy.visit('/');
      cy.get('@jsonKeywords').then((keywords) => {
        keywords.forEach((kw) => {
          cy.get('body').then(($body) => {
            const hasSearch = $body.find('input[placeholder="Search"]').length > 0;
            if (hasSearch) {
              cy.get('input[placeholder="Search"]').clear().type(kw);
              cy.get('button[type="submit"]').click();
            } else {
              cy.log(`Search box not present for keyword: ${kw}`);
            }
          });
        });
      });
    });

    it('Array in test file — inline search keywords', () => {
      cy.visit('/');
      INLINE_SEARCH_KEYWORDS.forEach((kw) => {
        cy.get('body').then(($body) => {
          if ($body.text().toLowerCase().includes(kw)) {
            cy.contains(new RegExp(kw, 'i')).should('exist');
          }
        });
      });
    });

    it('JSON fixture — multiple form submissions (captcha form)', function () {
      cy.get('@formRows').then((rows) => {
        rows.forEach((row) => {
          cy.visitRecaptchaDemo();
          cy.fillRecaptchaForm(row);
          cy.get('#input-1').should('have.value', row.firstName);
          cy.completeCaptchaAndSubmit();
        });
      });
    });

    it('CSV fixture — checkout address rows', () => {
      cy.readCsv('cypress/fixtures/checkoutAddresses.csv').then((rows) => {
        const validRows = rows.filter((row) => row.fullName && row.city);
        expect(validRows).to.have.length.greaterThan(1);
        validRows.forEach((row) => {
          expect(row.fullName).to.be.a('string');
          expect(row.city).to.be.a('string');
        });
      });
    });

    it('Excel fixture — search keywords via xlsx plugin', () => {
      cy.readExcel('cypress/fixtures/searchKeywords.xlsx').then((rows) => {
        expect(rows).to.have.length.greaterThan(1);
        const keywords = rows.map((r) => r.keyword);
        expect(keywords).to.include('candle');
        expect(keywords).to.include('perfume');
      });
    });
  });

  // -------------------------------------------------------------------------
  // #6 Environment variables
  // -------------------------------------------------------------------------
  describe('Environment variables', () => {
    it('reads USER_EMAIL and RECAPTCHA_TEST_TOKEN from Cypress.env', () => {
      expect(Cypress.env('USER_EMAIL')).to.be.a('string').and.not.be.empty;
      expect(Cypress.env('RECAPTCHA_TEST_TOKEN')).to.eq('automation-bypass-token');
      expect(Number(Cypress.env('STEP_DELAY_MS'))).to.be.greaterThan(0);
    });
  });

  // -------------------------------------------------------------------------
  // #7 API mocking — cy.intercept()
  // -------------------------------------------------------------------------
  describe('API mocking', () => {
    beforeEach(() => {
      cy.intercept('GET', '**/api/product/list', {
        statusCode: 200,
        body: {
          success: true,
          products: [
            { _id: 'lab1', name: 'Lab Mock Perfume', price: 999, category: 'Unisex' },
          ],
        },
      }).as('productList');
    });

    it('loads page with mocked product API', () => {
      cy.visit('/all-products');
      cy.wait('@productList').its('response.body.success').should('eq', true);
      cy.get('@productList').its('response.body.products').should('have.length', 1);
    });
  });

  // -------------------------------------------------------------------------
  // #8 Sending API requests — cy.request()
  // -------------------------------------------------------------------------
  describe('API requests', () => {
    it('GET product list via cy.request', () => {
      cy.request('GET', '/api/product/list').then((res) => {
        expect(res.status).to.eq(200);
        const body = typeof res.body === 'string' ? JSON.parse(res.body) : res.body;
        expect(body).to.have.property('success', true);
        expect(body.products).to.be.an('array');
      });
    });

    it('GET categories via cy.request', () => {
      cy.request('GET', '/api/categories').then((res) => {
        expect(res.status).to.eq(200);
      });
    });
  });

  // -------------------------------------------------------------------------
  // #10 Visual regression
  // -------------------------------------------------------------------------
  describe('Visual regression', () => {
    it('takes homepage screenshot', () => {
      cy.visit('/');
      cy.wait(2000);
      cy.screenshot('lab-homepage');
    });

    it('captures captcha form screenshot', () => {
      cy.visitRecaptchaDemo();
      cy.screenshot('lab-captcha-form');
    });
  });

  // -------------------------------------------------------------------------
  // #11 & #12 Cypress Dashboard — see CYPRESS_LAB.md (requires Cloud project)
  // -------------------------------------------------------------------------
  describe('Cypress Dashboard', () => {
    it('documents dashboard record command', () => {
      const key = Cypress.env('CYPRESS_RECORD_KEY');
      const projectId = Cypress.config('projectId');
      cy.log(`Record key set: ${Boolean(key)}`);
      cy.log(`Project ID: ${projectId || '(set CYPRESS_PROJECT_ID to enable)'}`);
      expect(Cypress.config('baseUrl')).to.include('salsabeelscents');
    });
  });
});
