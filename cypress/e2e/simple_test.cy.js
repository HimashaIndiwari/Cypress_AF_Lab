// cypress/e2e/simple_test.cy.js

describe('Simple Web Page Test', () => {
  it('Visits Example Page and verifies content', () => {

    // visit the example page
    cy.visit('https://example.cypress.io');

    // verify the page title
    cy.title().should('include', 'Cypress');

    // find and click the "type" link
    cy.contains('type').click();

    // verify URL change
    cy.url().should('include', '/commands/actions');

    // Type into an input box and verify the value
    cy.get('.action-email')
      .type('student@example.com')
      .should('have.value', 'student@example.com');

  });
});