module.exports = {
  name: 'dating',
  filename: 'remoteEntry.js',
  exposes: {
    './ServiceModule': './src/index.ts'
  },
  shared: {
    react: {singleton: true, eager: true, requiredVersion: false},
    'react-native': {singleton: true, eager: true, requiredVersion: false},
    '@dogapp/shared-core': {singleton: true, requiredVersion: false},
    '@dogapp/shared-types': {singleton: true, requiredVersion: false},
    '@dogapp/shared-ui': {singleton: true, requiredVersion: false}
  }
};
