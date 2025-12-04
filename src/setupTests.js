import '@testing-library/jest-dom';

// Mock CSS modules globally
Object.defineProperty(global, 'CSSStyleSheet', {
  value: class CSSStyleSheet {},
  writable: true
});

// Silence console warnings
const originalWarn = console.warn;
beforeAll(() => {
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('msw')) return;
    originalWarn.call(console, ...args);
  };
});