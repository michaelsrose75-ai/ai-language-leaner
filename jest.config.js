module.exports = {
  preset: 'react-native',
  setupFiles: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^react-native$': '<rootDir>/__mocks__/react-native.js',
    '^react-native-tts$': '<rootDir>/__mocks__/react-native-tts.js',
    '^@react-native-voice/voice$': '<rootDir>/__mocks__/@react-native-voice/voice.js',
    '^@react-native-async-storage/async-storage$': '<rootDir>/__mocks__/@react-native-async-storage/async-storage.js'
  },
  transform: {
    '^.+\\.js$': 'babel-jest'
  },
  // By default node_modules are ignored from transformation. React Native's
  // packages use Flow/Type syntax and need to be transformed by Babel.
  transformIgnorePatterns: [
    "node_modules/(?!(react-native|@react-native|@react-native-community|@react-navigation))"
  ],
  // Ignore test utility files so Jest doesn't attempt to run them as test suites
  testPathIgnorePatterns: ['<rootDir>/test-utils/'],
  collectCoverage: true,
  collectCoverageFrom: [
    'lib/**/*.js',
    'screens/**/*.js',
    '!**/node_modules/**'
  ],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    // Don't fail CI on global coverage (screens are untested). Enforce for lib only.
    global: {
      branches: 0,
      functions: 0,
      lines: 0,
      statements: 0
    },
    'lib/': {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
