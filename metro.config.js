const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configuración para web específicamente
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Asegurar que los assets se manejen correctamente
config.resolver.assetExts = [...config.resolver.assetExts, 'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];

// Alias para React Native Web
config.resolver.alias = {
  'react-native$': 'react-native-web',
};

// Configuración del transformer
config.transformer = {
  ...config.transformer,
  unstable_allowRequireContext: true,
  experimentalImportSupport: false,
  inlineRequires: false,
};

// Configuración específica de web para evitar problemas de módulos
if (config.resolver.platforms.includes('web')) {
  config.resolver.sourceExts = [...config.resolver.sourceExts, 'web.js', 'web.ts', 'web.tsx'];
}

// Configuración personalizada para interceptar módulos problemáticos
config.resolver.resolverMainFields = ['browser', 'main'];

// Configuración para manejar historyApiFallback en web
config.server = {
  ...config.server,
  rewriteRequestUrl: (url) => {
    // Reescribir todas las rutas a index.html para SPA routing
    if (!url.startsWith('/static') && !url.includes('.') && !url.startsWith('/_expo')) {
      return '/';
    }
    return url;
  }
};

module.exports = config;