module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Plugin para transformar import.meta en código compatible con web
      ['babel-plugin-transform-import-meta', {
        module: 'CommonJS'
      }],
      'react-native-reanimated/plugin',
    ],
  };
};