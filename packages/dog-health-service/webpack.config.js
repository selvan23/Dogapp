const path = require('path');
const Repack = require('@callstack/repack');
const mfConfig = require('./modulefederation.config');

const transpileNodeModulesRegex = /node_modules\/(?!(@react-native|react-native|@react-navigation|react-native-vector-icons|@callstack\/repack|@dogapp)\/)/;

module.exports = (env = {}) => {
  const {platform = 'ios', devServer = false} = env;
  const mode = devServer ? 'development' : 'production';

  return {
    mode,
    context: __dirname,
    entry: './src/index.ts',
    resolve: Repack.getResolveOptions(platform),
    output: {
      path: path.join(__dirname, 'build', platform),
      filename: 'index.bundle',
      chunkFilename: '[name].chunk.bundle',
      publicPath: 'auto'
    },
    devServer: {
      devMiddleware: {
        writeToDisk: true
      }
    },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          exclude: transpileNodeModulesRegex,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['module:@react-native/babel-preset']
            }
          }
        },
        ...Repack.getAssetTransformRules()
      ]
    },
    plugins: [
      new Repack.RepackPlugin({
        context: __dirname,
        mode,
        platform,
        devServer,
        entry: './src/index.ts',
        bundleFilename: 'index.bundle'
      }),
      new Repack.plugins.ModuleFederationPluginV1(mfConfig)
    ]
  };
};
