const config = {
  testDir: './tests',

  timeout: 40 * 1000, // Maximum time allowed for each test

  expect: {
    timeout: 30 * 1000, // Maximum time allowed for an assertion to pass
  },

  reporter: 'html', // Generates an HTML test report

  use: {
    browserName: 'webkit', // Browser: chromium, firefox, or webkit
    headless: true,
    screenshot: 'on',
    trace: 'on', // Capture trace only on test failures
    video: 'on',
    // Capture video only on test failures
     // false = show browser; true = run in headless mode
  },
};

module.exports = config;
//to run the custumized config run this command -npx playwright test ClientApp.spec.js --config playwright.config1.js