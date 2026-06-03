/**
 * Lab #4: Token-Based Captcha Bypass
 * Slow steps so each action is visible in Cypress Open
 */
describe('Token-Based Captcha Bypass', () => {

  it('clicks captcha, waits for verified, clicks submit', () => {
    cy.visitRecaptchaDemo();
    cy.waitStep('Opened captcha form');

    cy.get('#recaptcha-checkbox').click();
    cy.waitStep('Clicked captcha checkbox');

    cy.get('#captcha-status').should('be.visible');
    cy.waitStep('Captcha verified');

    cy.get('#recaptcha-demo-submit').click();
    cy.waitStep('Clicked Submit — done');
  });

});
