import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import { openApp, signIn, verifyError } from './loginService';

Given('the user is on the sign-in page', openApp);
When('the user signs in with {word} credentials', signIn);
Then('the error {string} is shown', verifyError);
Then('the {string} page is displayed', (title) => cy.contains('h1', title).should('be.visible'));
