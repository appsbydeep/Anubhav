import type { NextConfig } from "next";
const config: NextConfig = {
  outputFileTracingExcludes: { "/*": ["./.env*", "./data/**/*", "./recordings/**/*"] },
  output: "standalone",
  poweredByHeader: false,
  devIndicators: false,
};
export default config;
