import loc from '../../../pages/Common/inventoryLoc';
import { items } from '../../../data-files/Inventory/testInputData';

export const addItem = (key) => {
  const { name, quantity } = items[key];
  cy.getByTest(loc.name).type(name);
  cy.getByTest(loc.quantity).type(quantity);
  cy.getByTest(loc.add).click();
};

export const verifyItem = (key) => {
  const { name, quantity } = items[key];
  cy.getByTest(loc.list).should('contain', `${name} x ${quantity}`);
};
