// Usage: node RunTestCaseModuleWise.js Login,Inventory -- --headed --browser chrome
const fs = require('fs');
const path = require('path');
const cypress = require('cypress');

const [list, ...rest] = process.argv.slice(2);
const root = 'cypress/e2e/backofficeUIFeatures';

async function main() {
  if (!list) throw new Error('Name at least one module, e.g. Login,Inventory');
  const modules = list.split(',');
  const missing = modules.filter((m) => !fs.existsSync(path.join(root, m)));
  if (missing.length) throw new Error(`Unknown module(s): ${missing.join(', ')}`);

  const args = rest.filter((a) => a !== '--');
  const options = await cypress.cli.parseRunArguments(['cypress', 'run', ...args]);
  const spec = modules.map((m) => `${root}/${m}/**/*.feature`).join(',');
  const result = await cypress.run({ ...options, spec });
  process.exit(result.status === 'failed' ? 1 : Math.min(result.totalFailed, 1));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
