/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: '127.0.0.1',
            },
            {
                protocol: 'http',
                hostname: 'localhost',
            },
            {
                protocol: 'https',
                hostname: 'dev.api.klipaa.id',
            },
            {
                protocol: 'https',
                hostname: 'api.klipaa.id',
            },
            {
                protocol: 'https',
                hostname: 'placehold.co',
            },
        ],
        unoptimized: false,
    },
};
export default nextConfig;
