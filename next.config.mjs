/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" }
    ]
  },
  poweredByHeader: false
};
export default nextConfig;
