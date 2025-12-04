module.exports = {
  testEnvironment: "node",
  transform: {},
  roots: ["<rootDir>"],

  collectCoverage: true,
  collectCoverageFrom: [
    "controllers/**/*.js",
    "models/**/*.js",
    "routes/**/*.js",
    "!**/tests/**",
  ],

  coverageReporters: ["text", "lcov", "html"],
  coverageDirectory: "coverage",

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },

  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/coverage/",
  ],
};
