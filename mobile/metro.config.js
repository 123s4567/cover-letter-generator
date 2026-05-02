const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Removed monorepo watchFolders and nodeModulesPaths to ensure EAS cloud build compatibility.
// The core logic has been inlined into mobile/coreLib.ts.
config.watchFolders = [];
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
];

// Add extra polyfill resolution for Node.js built-ins used by docxtemplater/jszip
config.resolver.extraNodeModules = {
  buffer: require.resolve('buffer/'),
  stream: require.resolve('stream-browserify'),
  process: require.resolve('process/browser'),
  path: require.resolve('path-browserify'),
  events: require.resolve('events/'),
};

module.exports = config;
