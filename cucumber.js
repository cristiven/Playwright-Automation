const { time } = require("node:console");

module.exports = {
  default: {
    require: ['dist/features/step_definitions/**/*.js', 'dist/features/support/hooks.js'],
    format: ['progress', 'html:reports/cucumber-report.html']
  }
};