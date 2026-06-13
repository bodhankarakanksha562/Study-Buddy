/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/sign-in",
        destination: "/api/auth/login",
        permanent: true,
      },
      {
        source: "/sign-up",
        destination: "/api/auth/register",
        permanent: true,
      },

      {
        source: "/sign-out",
        destination: "/api/auth/logout",
        permanent: true,
      },
    ];
  },

  webpack: (config, { isServer }) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;

    if (isServer) {
      config.externals.push('canvas');
    }

    return config;
  },
};

export default nextConfig;
