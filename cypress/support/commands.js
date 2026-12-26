Cypress.Commands.add('getByTest', (name) => cy.get(`[data-test="${name}"]`));
