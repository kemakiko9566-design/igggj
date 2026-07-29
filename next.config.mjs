/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // Allow `import src from '...?raw'` so we can load the legacy
    // js/soul-scanner.js as a text string and parse its data arrays at build
    // time. This is the standard Next.js workaround for Vite-style `?raw`.
    config.module.rules.push({
      resourceQuery: /raw/,
      type: 'asset/source',
    });
    return config;
  },
};

export default nextConfig;
