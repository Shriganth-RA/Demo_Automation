import { defineConfig } from "cypress";


export default defineConfig({
  e2e: {
    projectId: "a4tpot",
    reporter: 'Mochawesome',
    reporterOptions: {
      reportDir: "cypress/reports"
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
