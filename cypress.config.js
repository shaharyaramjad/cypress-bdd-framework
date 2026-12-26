const { defineConfig } = require('cypress');
const cucumber = require('cypress-cucumber-preprocessor').default;
const startDemoApp = require('./demo-app/server');

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    async setupNodeEvents(on, config) {
      const name = config.env.configFile || 'qa';
      const environment = require(`./cypress/environments/${name}_env.json`);
      config.baseUrl = environment.url;
      await startDemoApp(new URL(environment.url).port);
      on('file:preprocessor', cucumber());
      return config;
    },
  },
});
