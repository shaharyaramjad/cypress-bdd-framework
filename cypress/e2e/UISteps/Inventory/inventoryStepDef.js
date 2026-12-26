import { When, Then } from 'cypress-cucumber-preprocessor/steps';
import { addItem, verifyItem } from './inventoryService';

When('the user adds the {string} item', addItem);
Then('the {string} item is listed', verifyItem);
