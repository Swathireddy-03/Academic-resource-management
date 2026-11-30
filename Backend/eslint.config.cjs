
const globals = require("globals");

module.exports = [
  {
    files: ["**/*.js", "**/*.cjs"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",

      globals: {
        ...globals.node,
      },
    },
  },
];
