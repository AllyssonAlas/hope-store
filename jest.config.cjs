module.exports = {
  clearMocks: true,
  collectCoverageFrom: [
    '<rootDir>/src/**/*.ts',
    '!<rootDir>/src/main/**',
    '!<rootDir>/src/**/index.ts',
    '!<rootDir>/src/infra/database/postgres/prisma/generated/**',
  ],
  coverageDirectory: "coverage",
  coverageProvider: "babel",
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
    '@/tests/(.+)': '<rootDir>/tests/$1',
    '@/(.+)': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  roots: [
    "<rootDir>/src",
    "<rootDir>/tests"
  ],
  testMatch: ['**/*.spec.ts'],
  preset: 'ts-jest/presets/default-esm',
  transform: {
    '\\.ts$': ['ts-jest', { useESM: true }],
  },
};
