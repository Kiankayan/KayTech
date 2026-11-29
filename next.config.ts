import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*.wgsl": wgslTurbopackRule(),
    },
  },
};

export default withNextIntl(nextConfig);
