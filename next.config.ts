import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Note: `experimental.allowedDevOrigins` is not a recognized Next.js config
  // option in current Next.js versions and causes the warning:
  // "Unrecognized key(s) in object: 'allowedDevOrigins' at \"experimental\""
  // If you previously relied on this for development-only origin allowances,
  // consider removing it or using an appropriate runtime check in your code
  // (for example, conditionally allow CORS in an API route during dev).
};

export default nextConfig;
