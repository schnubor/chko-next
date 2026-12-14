/** @type {import('next').NextConfig} */
const nextConfig = {
    compiler: {
        // Gives styled-components the same class names on the server and in the browser
        styledComponents: true,
    },
    images: {
        // 100 is used by the avatar on the home page
        qualities: [75, 100],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**.graphassets.com',
            },
            {
                protocol: 'https',
                hostname: 'localhost',
                port: '3000',
                pathname: '/**',
            },
        ],
    },
    reactCompiler: true,
};

module.exports = nextConfig;
