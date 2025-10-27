import tailwindcss from "@tailwindcss/vite";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/shared/styles/globals.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    componentIslands: true,
  },
  components: [{ path: "~/widgets", extensions: ["vue"] }],
});
