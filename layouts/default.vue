<template>
  <div class="layout-wrapper">
    <!-- Navbar -->
    <header class="navbar">
      <div class="navbar-container">
        <NuxtLink to="/" class="logo"> GM<span>.dev</span> </NuxtLink>
        <nav class="nav-links">
          <NuxtLink to="/" class="nav-link">About</NuxtLink>
          <NuxtLink to="/blog" class="nav-link">Blog</NuxtLink>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-container">
        <p>&copy; 2026 George Mushore</p>
        <div class="social-links">
          <a href="#" class="social-icon">GitHub</a>
          <a href="#" class="social-icon">LinkedIn</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute();
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `George Mushore - ${titleChunk}` : "George Mushore";
  },
});
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: var(--bg);
}

/* Glassmorphism background blobs */
.layout-wrapper::before,
.layout-wrapper::after {
  content: "";
  position: absolute;
  filter: blur(80px);
  z-index: 0;
  border-radius: 50%;
  animation: floatBlobs 12s ease-in-out infinite alternate;
}

.layout-wrapper::before {
  width: 400px;
  height: 400px;
  background: var(--color-primary-2);
  top: -100px;
  left: -100px;
  opacity: 0.2;
}

.layout-wrapper::after {
  width: 300px;
  height: 300px;
  background: var(--color-accent);
  bottom: -50px;
  right: -50px;
  opacity: 0.15;
  animation-delay: -6s;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: transparent;
  padding: 1rem 0;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-family: inherit;
  font-size: var(--text-lg);
  font-weight: 400;
  color: var(--text);
  letter-spacing: -0.5px;
  display: flex;
  align-items: baseline;
  text-decoration: none;
}
.logo span {
  color: var(--color-primary);
  opacity: 0.8;
  font-size: var(--text-base);
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: var(--text-soft);
  font-weight: 400;
  text-transform: uppercase;
  font-size: var(--text-sm);
  letter-spacing: 1px;
  position: relative;
  transition: color 0.3s ease;
  text-decoration: none;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--text);
  text-decoration: none;
}

.main-content {
  flex-grow: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 10;
}

.footer {
  margin-top: auto;
  padding: 2rem 0;
  background: var(--bg);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
  z-index: 10;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-soft);
  font-size: var(--text-sm);
}

.social-links {
  display: flex;
  gap: 1.5rem;
}

.social-icon {
  color: var(--text-soft);
  transition: color 0.3s ease;
  text-decoration: none;
}

.social-icon:hover {
  color: var(--color-primary);
}

@media (max-width: 640px) {
  .navbar-container {
    flex-direction: column;
    gap: 1rem;
  }
  .footer-container {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}

@keyframes floatBlobs {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(30px, -40px) scale(1.1);
  }
  100% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}
</style>
