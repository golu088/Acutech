/** @type {import('next').NextConfig} */
const packageJson = require('./package.json');

const nextConfig = {
  reactStrictMode: true,
  // reactCompiler: true,
  env: {
    NEXT_PUBLIC_APP_VERSION: packageJson.version,
    NEXT_PUBLIC_VERSION_CODE: packageJson.versionCode,
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString()
  },
  // compiler: {
  //   removeConsole: {
  //     exclude: ["error"]
  //   }
  // },

  logging: {
    browserToTerminal: false,

  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? {
          exclude: ['error', 'warn'],
        }
        : false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  experimental: {
    optimizePackageImports: ["@mui/joy"],
  },
  images: {
    qualities: [25, 50, 75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "devgatewayservicehims.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "sushrutagatewaysrv.imedisuites.com",
      },
      {
        protocol: "https",
        hostname: "demo2gatewaysrv.imedisuites.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5555",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "himsgatewaysrv.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "himsgatewaysrv.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "devhimsgatewaysrv.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "dasmeshgatewaysrv.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "uatparamhansgatewaysrv.imedisuites.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "sushrutapharmacygatewaysrv.imedisuites.com",
        port: "",
      },
    ],
  },
};

module.exports = nextConfig;
