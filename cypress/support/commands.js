Cypress.Commands.add("loginUI", () => {

  // 1️⃣ Open login modal
  cy.contains("Account", { timeout: 10000 })
    .should("be.visible")
    .click();

  // 2️⃣ Wait for Clerk modal
  cy.get(".cl-modalContent", { timeout: 15000 })
    .should("exist");

  // 3️⃣ EMAIL step
  cy.get("input#identifier-field", { timeout: 15000 })
    .should("exist")
    .clear()
    .type(Cypress.env("USER_EMAIL"));

  // Submit EMAIL (safe to click)
  cy.get("form.cl-form")
    .find("button[type='submit']")
    .first()
    .click({ force: true });

  // 4️⃣ PASSWORD step — wait until Clerk fully switches step
  cy.get("input#password-field", { timeout: 20000 })
    .should("exist")
    .should("not.be.disabled");

  // 5️⃣ Type PASSWORD + press ENTER (IMPORTANT)
  cy.get("input#password-field")
    .clear({ force: true })
    .type(`${Cypress.env("USER_PASSWORD")}{enter}`, {
      log: false,
      force: true,
      delay: 100
    });
});



// =========================
// ADMIN LOGIN (NEW)
// =========================
Cypress.Commands.add("loginAdminUI", () => {

  // Open login modal
  cy.contains("Account", { timeout: 10000 })
    .should("be.visible")
    .click();

  // Wait for Clerk modal
  cy.get(".cl-modalContent", { timeout: 15000 })
    .should("exist");

  // Admin Email
  cy.get("input#identifier-field", { timeout: 15000 })
    .clear()
    .type(Cypress.env("ADMIN_EMAIL"));

  cy.get("form.cl-form")
    .find("button[type='submit']")
    .first()
    .click({ force: true });

  // Admin Password
  cy.get("input#password-field", { timeout: 20000 })
    .should("exist")
    .should("not.be.disabled")
    .clear({ force: true })
    .type(`${Cypress.env("ADMIN_PASSWORD")}{enter}`, {
      log: false,
      force: true,
      delay: 100,
    });

  // Ensure admin login completed
  cy.get("button.cl-userButtonTrigger", { timeout: 20000 })
    .should("be.visible");
});


// -------------------------
// Lab #4: Token-Based Authentication (Captcha Bypass)
// Serves a local mock captcha form via cy.intercept (no external dependencies)
// -------------------------
const CAPTCHA_FORM_HTML = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>Sample Form with ReCAPTCHA</title>
<style>
  body { font-family: Arial, sans-serif; padding: 30px; }
  fieldset { border: 1px solid #ccc; padding: 20px; max-width: 400px; }
  legend { font-weight: bold; color: #555; }
  label { display: block; margin-top: 12px; font-weight: bold; }
  input[type="text"] { width: 200px; padding: 6px; margin-top: 4px; border: 1px solid #ccc; }
  .recaptcha-box { margin-top: 16px; border: 1px solid #ccc; padding: 12px;
    display: flex; align-items: center; gap: 10px; width: 300px; background:#f9f9f9; }
  .recaptcha-box span { font-size: 13px; color: #333; }
  #captcha-status { margin-top: 6px; font-size: 12px; color: green; display: none; }
  input[type="submit"] { margin-top: 16px; padding: 8px 20px; cursor: pointer; }
  #success-msg { display: none; color: green; font-weight: bold; margin-top: 16px; }
</style>
</head>
<body>
<div class="sample-form">
  <form id="recaptcha-demo-form">
    <fieldset>
      <legend>Sample Form with ReCAPTCHA</legend>
      <label for="input-1">First Name</label>
      <input type="text" id="input-1" name="firstName" value="Jane">
      <label for="input-2">Last Name</label>
      <input type="text" id="input-2" name="lastName" value="Smith">
      <label for="input-3">Email</label>
      <input type="text" id="input-3" name="email" value="stopallbots@gmail.com">
      <label>Pick your favorite color:</label>
      <label><input type="radio" id="option-1" name="color" value="red" checked> Red</label>
      <label><input type="radio" id="option-2" name="color" value="green"> Green</label>
      <label id="recaptcha-demo" class="recaptcha-box" for="recaptcha-checkbox" style="cursor:pointer">
        <input type="checkbox" id="recaptcha-checkbox">
        <span>I'm not a robot</span>
      </label>
      <div id="captcha-status">&#10003; Verified</div>
      <div id="captcha-error" style="display:none; color:red; font-size:12px; margin-top:6px;">
        Please complete the CAPTCHA
      </div>
      <textarea id="g-recaptcha-response" name="g-recaptcha-response"
        style="display:none; width:250px; height:40px;"></textarea>
      <input id="recaptcha-demo-submit" type="submit" value="Submit">
    </fieldset>
  </form>
  <div id="success-msg">Form submitted successfully!</div>
</div>
<script>
  window.onSuccess = function(token) {
    var field = document.getElementById('g-recaptcha-response');
    field.value = token;
    field.setAttribute('value', token);
    document.getElementById('captcha-status').style.display = 'block';
    document.getElementById('captcha-error').style.display = 'none';
    document.getElementById('recaptcha-checkbox').checked = true;
  };
  document.getElementById('recaptcha-checkbox').addEventListener('change', function() {
    if (this.checked) {
      window.onSuccess('checkbox-verified-token');
    } else {
      document.getElementById('g-recaptcha-response').value = '';
      document.getElementById('captcha-status').style.display = 'none';
    }
  });
  document.getElementById('recaptcha-demo-form').addEventListener('submit', function(e) {
    e.preventDefault();
    var token = document.getElementById('g-recaptcha-response').value;
    if (!token || !token.trim()) {
      document.getElementById('captcha-error').style.display = 'block';
      return;
    }
    document.getElementById('recaptcha-demo-form').style.display = 'none';
    document.getElementById('success-msg').style.display = 'block';
  });
</script>
</body>
</html>`;

Cypress.Commands.add('visitRecaptchaDemo', () => {
  cy.intercept('GET', Cypress.env('RECAPTCHA_DEMO_PATH'), {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html' },
    body: CAPTCHA_FORM_HTML,
  }).as('captchaPage');

  cy.visit(Cypress.env('RECAPTCHA_DEMO_PATH'));
  cy.contains('Sample Form with ReCAPTCHA').should('be.visible');
  cy.get('#recaptcha-demo-form').should('be.visible');
});

Cypress.Commands.add('bypassRecaptchaWithToken', (token) => {
  const testToken = token || Cypress.env('RECAPTCHA_TEST_TOKEN');

  cy.get('#g-recaptcha-response')
    .invoke('val', testToken)
    .invoke('attr', 'value', testToken);

  cy.window().then((win) => {
    if (typeof win.onSuccess === 'function') {
      win.onSuccess(testToken);
    }
  });

  cy.get('#recaptcha-checkbox').should('be.checked');
  cy.get('#captcha-status').should('be.visible');
  cy.get('#g-recaptcha-response').should('have.value', testToken);
});

// Pause between steps so you can watch each action in Cypress Open
Cypress.Commands.add('waitStep', (label) => {
  const delay = Cypress.env('STEP_DELAY_MS') || 3000;
  if (label) cy.log(`⏳ ${label}`);
  cy.wait(delay);
});

// Click captcha → wait for verified → click submit → stop
Cypress.Commands.add('completeCaptchaAndSubmit', () => {
  cy.waitStep('Form loaded');

  cy.get('#recaptcha-checkbox').click();
  cy.waitStep('Clicked captcha checkbox');

  cy.get('#captcha-status').should('be.visible');
  cy.waitStep('Captcha verified');

  cy.get('#recaptcha-demo-submit').click();
  cy.waitStep('Clicked Submit — done');
});

Cypress.Commands.add('fillRecaptchaForm', (data) => {
  cy.get('#input-1').clear().type(data.firstName);
  cy.get('#input-2').clear().type(data.lastName);
  cy.get('#input-3').clear().type(data.email);
  const radio = data.color === 'green' ? '#option-2' : '#option-1';
  cy.get(radio).check();
});

Cypress.Commands.add('readCsv', (filePath) => {
  return cy.task('parseCsv', filePath);
});

Cypress.Commands.add('readExcel', (filePath) => {
  return cy.task('parseExcel', filePath);
});

// Visual snapshot helper (cypress-image-snapshot)
Cypress.Commands.add('matchSnapshot', (name, options = {}) => {
  cy.matchImageSnapshot(name, options);
});
