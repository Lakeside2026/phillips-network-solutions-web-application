/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> ./out (what Firebase Hosting serves)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
