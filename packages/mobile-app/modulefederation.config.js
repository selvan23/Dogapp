module.exports = {
  name: 'dogapp_host',
  remotes: {
    feed: 'feed@http://localhost:9001/[platform]/remoteEntry.js',
    dating: 'dating@http://localhost:9002/[platform]/remoteEntry.js',
    shop: 'shop@http://localhost:9003/[platform]/remoteEntry.js',
    health: 'health@http://localhost:9004/[platform]/remoteEntry.js'
  },
  shared: {
    react: {singleton: true, eager: true, requiredVersion: false},
    'react-native': {singleton: true, eager: true, requiredVersion: false},
    '@react-navigation/native': {singleton: true, requiredVersion: false},
    '@dogapp/shared-core': {singleton: true, requiredVersion: false},
    '@dogapp/shared-types': {singleton: true, requiredVersion: false},
    '@dogapp/shared-ui': {singleton: true, requiredVersion: false}
  }
};
