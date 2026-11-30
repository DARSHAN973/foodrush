/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep Next.js rooted in this app when other package lockfiles exist above it.
  turbopack: {
    root: process.cwd(),
  },
  // Remote image config — Next Image only renders external images
  // from domains that are explicitly allowed here.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
