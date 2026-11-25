<template>
  <div class="layout-wrapper">
    <!-- Ambient Earth & Verdigris Glow Orbs -->
    <div class="bg-orb orb-1" aria-hidden="true"></div>
    <div class="bg-orb orb-2" aria-hidden="true"></div>
    <!-- Subtle Bantu Diamond Lattice Background -->
    <div class="bg-pattern-overlay" aria-hidden="true"></div>

    <!-- Frosted Glass Navbar -->
    <header class="navbar">
      <div class="navbar-container">
        <NuxtLink to="/" class="logo" aria-label="George Mushore Home">
          <svg class="logo-emblem" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <polygon
              points="14,2 25,14 14,26 3,14"
              stroke="var(--color-primary)"
              stroke-width="1.8"
            />
            <polygon
              points="14,7.5 20.5,14 14,20.5 7.5,14"
              fill="rgba(var(--color-teal-rgb), 0.28)"
              stroke="var(--color-teal)"
              stroke-width="1.4"
            />
            <polygon points="14,11 17,14 14,17 11,14" fill="var(--color-bone)" />
          </svg>
          <span class="logo-wordmark">
            <span class="logo-text">gm</span><span class="logo-dot">.</span>
          </span>
        </NuxtLink>

        <nav class="nav-menu" aria-label="Primary navigation">
          <NuxtLink
            to="/"
            class="nav-item"
            :class="{ 'nav-item-active': route.path === '/' }"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="nav-item"
            :class="{ 'nav-item-active': route.path.startsWith('/blog') }"
          >
            Blog
          </NuxtLink>
        </nav>

        <div class="nav-actions">
          <ThemeToggle />
          <a
            href="https://github.com/tenderking"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-link"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <Icon name="simple-icons:github" class="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/george-mushore-b17927a2/"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-link"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <Icon name="simple-icons:linkedin" class="w-4 h-4" />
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
      <div class="footer-accent-bar" aria-hidden="true"></div>
      <div class="footer-container">
        <div class="footer-left">
          <p class="copyright">&copy; {{ currentYear }} <strong>George Mushore</strong></p>
          <span class="footer-separator">◆</span>
          <span class="status-indicator">
            <span class="pulse-dot"></span>
            <span>Open to collaborations</span>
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
const route = useRoute();
const currentYear = new Date().getFullYear();
const { initTheme } = useTheme();

onMounted(() => {
  initTheme();
});

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk
      ? `George Mushore — ${titleChunk}`
      : "George Mushore | Software & UX Engineer";
  },
});
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  overflow-x: clip;
  background-color: var(--bg);
}

/* Background Atmospheric Glow Orbs — Terracotta & Verdigris */
.bg-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(130px);
  pointer-events: none;
  z-index: 0;
  opacity: 0.36;
  will-change: transform;
}

.orb-1 {
  width: 540px;
  height: 540px;
  background: radial-gradient(
    circle,
    rgba(var(--color-primary-rgb), 0.42) 0%,
    rgba(var(--color-primary-rgb), 0) 70%
  );
  top: -170px;
  left: -120px;
  animation: floatOrb 20s ease-in-out infinite alternate;
}

.orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(
    circle,
    rgba(var(--color-teal-rgb), 0.32) 0%,
    rgba(var(--color-teal-rgb), 0) 70%
  );
  bottom: 20px;
  right: -120px;
  animation: floatOrb 24s ease-in-out infinite alternate-reverse;
}

/* Subtle Carved Geometric Diamond Lattice */
.bg-pattern-overlay {
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 4L52 28L28 52L4 28Z' fill='none' stroke='%23a67c52' stroke-width='0.6' stroke-opacity='0.14'/%3E%3Cpath d='M28 22L34 28L28 34L22 28Z' fill='none' stroke='%233a8b7d' stroke-width='0.6' stroke-opacity='0.14'/%3E%3C/svg%3E");
  background-size: 56px 56px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.55;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, black 20%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, black 20%, transparent 100%);
}

@keyframes floatOrb {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(55px, 35px) scale(1.08);
  }
  100% {
    transform: translate(-30px, 65px) scale(0.96);
  }
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  background: var(--glass-bg);
  border-bottom: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.navbar-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0.85rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  font-family: var(--font-heading);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.03em;
  transition: transform 0.25s ease;
}

.logo:hover {
  transform: translateY(-1px);
}

.logo-emblem {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.logo:hover .logo-emblem {
  transform: rotate(45deg);
}

.logo-wordmark {
  display: inline-flex;
  align-items: baseline;
}

.logo-text {
  color: var(--text);
}

.logo-dot {
  color: var(--color-primary);
  font-size: 1.7rem;
  line-height: 0;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(var(--color-primary-rgb), 0.05);
  padding: 0.25rem;
  border-radius: 9999px;
  border: 1px solid var(--border-subtle);
}

.nav-item {
  color: var(--text-soft);
  font-size: var(--text-sm);
  font-weight: 500;
  padding: 0.4rem 1.15rem;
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
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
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
  padding: 0.45rem 1rem;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 9999px;
  background: rgba(var(--color-primary-rgb), 0.12);
  color: var(--color-primary);
  border: 1px solid rgba(var(--color-primary-rgb), 0.32);
  transition: all 0.2s ease;
}

.btn-contact:hover {
  background: var(--color-primary);
  color: #fffdf9;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb), 0.35);
}

/* Main Content */
.main-content {
  flex-grow: 1;
  max-width: 1120px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 3.5rem;
  width: 100%;
  position: relative;
  z-index: 10;
}

/* Footer */
.footer {
  margin-top: auto;
  padding: 2.25rem 0;
  border-top: 1px solid var(--border);
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  position: relative;
  z-index: 10;
}

.footer-accent-bar {
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(var(--color-primary-rgb), 0.5) 35%,
    rgba(var(--color-teal-rgb), 0.55) 65%,
    transparent 100%
  );
}

.footer-container {
  max-width: 1120px;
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
  color: var(--color-primary);
  font-size: 0.55rem;
  opacity: 0.8;
}

.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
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

@media (max-width: 680px) {
  .navbar-container {
    padding: 0.75rem 1rem;
  }
  .btn-contact,
  .icon-link {
    display: none;
  }
  .main-content {
    padding: 1.75rem 1rem 3rem;
  }
  .footer-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }
}
</style>
