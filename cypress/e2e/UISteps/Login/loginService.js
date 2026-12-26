import loc from '../../../pages/Common/Login-loc';
import users from '../../../data-files/Login/Login.json';

export const openApp = () => cy.visit('/');

export const signIn = (type) => {
  const { username, password } = users[type];
  cy.getByTest(loc.username).type(username);
  cy.getByTest(loc.password).type(password, { log: false });
  cy.getByTest(loc.submit).click();
};

export const verifyError = (message) => cy.getByTest(loc.error).should('have.text', message);
