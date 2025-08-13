import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "scripts")
    }
  },
  build: {
    sourcemap: true,
    outDir: "dist",
    emptyOutDir: false,
    lib: {
      entry: "scripts/main.ts",
      name: "eldergate",
      fileName: () => `eldergate.js`,
      formats: ["es"]
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          return assetInfo.name ?? "[name].[ext]";
        }
      }
    }
  }
});


