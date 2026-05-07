// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  // app: {
  //   pageTransition: {
  //     name: "fade",
  //     mode: "out-in", // default
  //   },
  //   // layoutTransition: {
  //   //   name: "slide",
  //   //   mode: "out-in", // default
  //   // },
  // },
  image: {
    quality: 80,
  },

  modules: [
    "@vueuse/nuxt",
    "@nuxt/content",
    "@nuxt/icon",
    "@nuxt/image",
    "nuxt-studio",
    "@nuxtjs/google-fonts",
  ],

  googleFonts: {
    families: {
      "Libre Baskerville": [400, 700],
      "Source Sans 3": [200, 300, 400, 500, 600, 700, 800, 900],
    },
    display: "swap",
    prefetch: true,
    preconnect: true,
  },

  css: ["@/assets/css/base.css", "@/assets/css/utils.css"],

  compatibilityDate: "2025-01-23",

  // Add Vite configuration to handle source maps for WASM files
  vite: {
    build: {
      sourcemap: false, // Disable source maps in production builds
    },
    optimizeDeps: {
      exclude: ["@sqlite.org/sqlite-wasm"], // Exclude SQLite WASM from optimization
    },
    // Adjust how Nuxt handles source maps for WebAssembly files
    worker: {
      format: "es", // Use ES modules format
    },
  },

  // Nuxt Studio — content editing in production
  studio: {
    repository: {
      provider: "github",
      owner: "tenderking",
      repo: "portfolio-rework",
      branch: "master",
    },
    git: {
      commit: {
        messagePrefix: "content:",
      },
    },
  },

  // Hybrid rendering: prerender pages but keep server routes for Studio auth
  nitro: {
    prerender: {
      routes: ["/"],
      crawlLinks: true,
    },
  },
});
