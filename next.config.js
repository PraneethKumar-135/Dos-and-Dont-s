/** @type {import('next').NextConfig} */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const packageJson = require("./package.json");

const nextConfig = {
  reactStrictMode: true,

  env: {
    NEXT_PUBLIC_APP_VERSION: packageJson.version,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
        pathname: "/**",
      },
       {
        protocol: "https",
        hostname:
          "wp-dnd-prod-application.nicewave-7cfd2842.centralindia.azurecontainerapps.io",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
