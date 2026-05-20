const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://salsabeelscents.vercel.app",
  },

  env: {
    // USER LOGIN
    USER_EMAIL: "sbilalsherazi@gmail.com",
    USER_PASSWORD: "Bilal#321999",

    // ADMIN LOGIN
    ADMIN_EMAIL: "syedbilalsherazi1004@gmail.com",
    ADMIN_PASSWORD: "Bilal@321999",
  },
});
