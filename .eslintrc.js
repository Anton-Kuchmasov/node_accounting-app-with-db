module.exports = {
  extends: '@mate-academy/eslint-config',
  env: {
    jest: true,
  },
  parserOptions: {
    sourceType: 'script',
  },
  rules: {
    'no-proto': 0,
  },
  plugins: ['jest'],
};
