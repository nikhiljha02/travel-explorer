import { defineConfig, loadEnv } from "vite";
import process from "node:process";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import unsplashPhotoHandler from "./api/unsplash-photo.js";

const unsplashDevApi = (accessKey) => ({
  name: "unsplash-photo-dev-api",
  configureServer(server) {
    server.middlewares.use("/api/unsplash-photo", (req, res, next) => {
      if (req.method !== "GET") return next();
      unsplashPhotoHandler(req, res, { accessKey }).catch(next);
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        disableTypes: true,
      }),
      react(),
      tailwindcss(),
      unsplashDevApi(env.UNSPLASH_ACCESS_KEY),
    ],
  };
});
