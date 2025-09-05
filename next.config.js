/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      resolveAlias: {
        underscore: 'lodash'
      }
    }
  }
};

module.exports = nextConfig;