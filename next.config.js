const { i18n } = require('./next-i18next.config');
const { withYak } = require('next-yak/withYak');

const nextConfig = {
  reactStrictMode: true,
  i18n,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });

    return config;
  },
  compiler: {
    // TODO: set to true after development
    removeConsole: false,
  },
  images: {
    deviceSizes: [300, 450, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
        search: '',
      },
      new URL('https://fonts.googleapis.com/**')],
    // domains: ['res.cloudinary.com', 'fonts.googleapis.com'],
  },
  productionBrowserSourceMaps: true,
  /* rules: {
    "preserve-caughterror": off,
    "no-console": off,
    "no-useless-return": on,
    "prefer-const": on,
    "require_await": off,
    "sort-import": off,
    "sort-keys": on,
    "sort-wars": on,
  } */
};

module.exports = withYak(nextConfig);