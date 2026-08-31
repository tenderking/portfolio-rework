<template>
  <div class="layout-wrapper">
    <!-- Ambient Background Lighting / Glass Orbs -->
    <div class="bg-orb orb-1" aria-hidden="true"></div>
    <div class="bg-orb orb-2" aria-hidden="true"></div>
    <div class="bg-grid-overlay" aria-hidden="true"></div>

    <!-- Frosted Glass Navbar -->
    <header class="navbar">
      <div class="navbar-container">
        <NuxtLink to="/" class="logo">
          <span class="logo-text">gm</span><span class="logo-dot">.</span>
        </NuxtLink>

        <nav class="nav-menu">
          <NuxtLink to="/" class="nav-item" exact-active-class="nav-item-active"> About </NuxtLink>
          <NuxtLink to="/blog" class="nav-item" active-class="nav-item-active"> Blog </NuxtLink>
        </nav>

        <div class="nav-actions">
          <a
            href="https://github.com/tenderking"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-link"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <Icon name="simple-icons:github" class="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/george-mushore-b17927a2/"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-link"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <Icon name="simple-icons:linkedin" class="w-5 h-5" />
          </a>
          <a href="mailto:gmu003@gmail.com" class="btn-contact" title="Send Email">
            <span>Say Hi</span>
            <Icon name="lucide:arrow-up-right" class="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="main-content">
      <slot />
    </main>

    <!-- Refined Footer -->
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-left">
          <p class="copyright">&copy; {{ currentYear }} <strong>George Mushore</strong></p>
          <span class="footer-separator">•</span>
          <span class="status-indicator">
            <span class="pulse-dot"></span>
            <span>Open to opportunities</span>
          </span>
        </div>

        <div class="footer-socials">
          <a
            href="https://github.com/tenderking"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-link"
          >
            <Icon name="simple-icons:github" class="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/george-mushore-b17927a2/"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-link"
          >
            <Icon name="simple-icons:linkedin" class="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a href="mailto:gmu003@gmail.com" class="footer-link">
            <Icon name="lucide:mail" class="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
const currentYear = new Date().getFullYear();

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk
      ? `George Mushore - ${titleChunk}`
      : "George Mushore | Software & UX Engineer";
  },
  link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.ico" }],
});
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background-color: var(--bg);
}

/* Background Atmospheric Glow Orbs */
.bg-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
  opacity: 0.35;
  will-change: transform;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(
    circle,
    rgba(var(--color-primary-rgb), 0.45) 0%,
    rgba(var(--color-primary-rgb), 0) 70%
  );
  top: -150px;
  left: -100px;
  animation: floatOrb 18s ease-in-out infinite alternate;
}

.orb-2 {
  width: 450px;
  height: 450px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(59, 130, 246, 0) 70%);
  bottom: 50px;
  right: -100px;
  animation: floatOrb 22s ease-in-out infinite alternate-reverse;
}

.bg-grid-overlay {
  position: fixed;
  inset: 0;
  background-image: radial-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.7;
}

@keyframes floatOrb {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(60px, 40px) scale(1.1);
  }
  100% {
    transform: translate(-30px, 70px) scale(0.95);
  }
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background: var(--glass-bg);
  border-bottom: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.navbar-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.85rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.logo {
  display: flex;
  align-items: baseline;
  text-decoration: none;
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.03em;
  transition: opacity 0.2s ease;
}

.logo:hover {
  opacity: 0.85;
}

.logo-text {
  background: linear-gradient(135deg, var(--text) 30%, var(--text-soft) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.logo-dot {
  color: var(--color-primary);
  -webkit-text-fill-color: var(--color-primary);
  font-size: 1.75rem;
  line-height: 0;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(var(--color-primary-rgb), 0.04);
  padding: 0.25rem;
  border-radius: 9999px;
  border: 1px solid var(--border-subtle);
}

.nav-item {
  color: var(--text-soft);
  font-size: var(--text-sm);
  font-weight: 500;
  padding: 0.4rem 1.1rem;
  border-radius: 9999px;
  transition: all 0.2s ease;
  text-decoration: none;
}

.nav-item:hover {
  color: var(--text);
}

.nav-item-active {
  background: var(--bg-surface);
  color: var(--color-primary) !important;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--text-soft);
  background: var(--bg-muted);
  border: 1px solid var(--border);
  transition: all 0.2s ease;
}

.icon-link:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  transform: translateY(-2px);
  background: var(--bg-surface);
}

.btn-contact {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 1rem;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 9999px;
  background: rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-primary);
  border: 1px solid rgba(var(--color-primary-rgb), 0.3);
  transition: all 0.2s ease;
}

.btn-contact:hover {
  background: var(--color-primary);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb), 0.35);
}

/* Main Content */
.main-content {
  flex-grow: 1;
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  width: 100%;
  position: relative;
  z-index: 10;
}

/* Footer */
.footer {
  margin-top: auto;
  padding: 2.5rem 0;
  border-top: 1px solid var(--border);
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  position: relative;
  z-index: 10;
}

.footer-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--text-soft);
  font-size: var(--text-sm);
  flex-wrap: wrap;
}

.copyright {
  margin: 0;
  color: var(--text-soft);
}

.copyright strong {
  color: var(--text);
  font-weight: 600;
}

.footer-separator {
  color: var(--text-muted);
}

.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--text-xs);
  color: var(--text-soft);
}

.footer-socials {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--text-soft);
  font-size: var(--text-sm);
  transition: all 0.2s ease;
}

.footer-link:hover {
  color: var(--color-primary);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .navbar-container {
    padding: 0.75rem 1rem;
  }
  .btn-contact {
    display: none;
  }
  .main-content {
    padding: 2rem 1rem;
  }
  .footer-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }
}
</style>
