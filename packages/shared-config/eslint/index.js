module.exports = {
  root: true,
  env: {
    es2021: true,
    node: true
  },
  extends: ['@react-native'],
  plugins: ['import'],
  rules: {
    'import/no-internal-modules': [
      'error',
      {
        forbid: [
          '@dogapp/dog-feed-service/**',
          '@dogapp/dog-dating-service/**',
          '@dogapp/dog-shop-service/**',
          '@dogapp/dog-health-service/**'
        ],
        allow: [
          '@dogapp/shared-ui/**',
          '@dogapp/shared-core/**',
          '@dogapp/shared-features/**',
          '@dogapp/shared-types/**'
        ]
      }
    ]
  },
  overrides: [
    {
      files: ['packages/*/src/**/*.{ts,tsx}'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@dogapp/dog-*-service/src/**'],
                message: 'Import another domain via its package entrypoint only.'
              }
            ]
          }
        ]
      }
    }
  ]
};
