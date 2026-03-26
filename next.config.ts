import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Pin workspace root so Next does not pick a parent folder's package-lock.json (e.g. C:\Users\wero9\). */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      // Force Tailwind to resolve from this workspace on Windows.
      tailwindcss: path.join(projectRoot, "node_modules", "tailwindcss"),
    },
  },
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
