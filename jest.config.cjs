module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  testMatch: [
    '<rootDir>/src/pages/tests/**/*.test.[jt]s?(x)',
    '<rootDir>/src/**/*.test.[jt]s?(x)'
  ],
  moduleNameMapper: {   // Correct key
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  collectCoverageFrom: [
    'src/components/**/*.jsx',
    'src/contexts/**/*.jsx',
    'src/pages/**/*.jsx',
    'src/app.jsx',
    'src/main.jsx',
    'src/index.js',
    '!src/pages/tests/**/*.jsx',
    '!src/assets/**',
    '!src/archive/**',
    '!src/**/*.test.[jt]s?(x)'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  coverageReporters: ['text', 'lcov', 'html'],
  coverageDirectory: 'coverage',
};
