import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:4200", // Set the base URL for your application
    specPattern: "cypress/e2e/**/*.spec.js", // Set the pattern for test spec files
    defaultCommandTimeout: 10000, // Set to 10 seconds (10000 milliseconds)
    requestTimeout: 15000, // Adjust as needed
    responseTimeout: 30000, // Adjust as needed

    setupNodeEvents(on, config) {
      // Implement node event listeners here
    },
  },
});