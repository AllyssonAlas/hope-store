module.exports = {
  clearMocks: true,
  roots: [
    "<rootDir>/tests"
  ],
  moduleNameMapper: {
    '@/tests/(.+)': '<rootDir>/tests/$1',
    '@/(.+)': '<rootDir>/src/$1',
  },
  preset: 'ts-jest/presets/default-esm',
  testMatch: ['**/*.test.ts'],
  transform: {
    '\\.ts$': ['ts-jest', { useESM: true }],
  },
};
