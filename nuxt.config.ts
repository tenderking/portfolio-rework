// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "alternate icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
      script: [
        {
          innerHTML: `(function(){try{var t=localStorage.getItem('gm-portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.add(t);}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');document.documentElement.classList.add('dark');}else{document.documentElement.setAttribute('data-theme','light');document.documentElement.classList.add('light');}}catch(e){}})();`,
        },
      ],
    },
  },
  image: {
    quality: 80,
  },

  content: {
    experimental: {
      sqliteConnector: "native",
    },
  },

  modules: [
    "@vueuse/nuxt",
    "@nuxt/content",
    "@nuxt/icon",
    "@nuxt/image",
    "nuxt-studio",
    "@nuxt/fonts",
  ],

  fonts: {
    families: [
      { name: "Libre Baskerville", provider: "google", weights: [400, 700] },
      {
        name: "Source Sans 3",
        provider: "google",
        weights: [300, 400, 500, 600, 700],
      },
    ],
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
