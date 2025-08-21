// src/setupTests.js
import '@testing-library/jest-dom';

// Completely suppress the act warning
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((...args) => {
    if (typeof args[0] === 'string' && 
        (args[0].includes('ReactDOMTestUtils.act is deprecated') || 
         args[0].includes('not wrapped in act'))) {
      return;
    }
    originalError.call(console, ...args);
  });

  jest.spyOn(console, 'warn').mockImplementation((...args) => {
    if (typeof args[0] === 'string' && 
        args[0].includes('ReactDOMTestUtils.act is deprecated')) {
      return;
    }
    originalWarn.call(console, ...args);
  });
});

afterAll(() => {
  console.error.mockRestore();
  console.warn.mockRestore();
});