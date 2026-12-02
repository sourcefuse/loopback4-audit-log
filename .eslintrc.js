module.exports = {
  extends: '@loopback/eslint-config',
  ignorePatterns: ['src/release_notes/**/*.js'],
  rules: {
    'no-extra-boolean-cast': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',
    'no-prototype-builtins': 'off',
    '@typescript-eslint/ban-ts-ignore': 'off',
  },
};
