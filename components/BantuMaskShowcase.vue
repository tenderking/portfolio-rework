<script setup lang="ts">
const containerRef = ref<HTMLElement | null>(null);
const tiltX = ref(0);
const tiltY = ref(0);
const glowX = ref(50);
const glowY = ref(50);
const isHovered = ref(false);

const handlePointerMove = (e: PointerEvent) => {
  if (!containerRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width; // 0..1
  const ny = (e.clientY - rect.top) / rect.height; // 0..1

  tiltY.value = (nx - 0.5) * 14; // -7deg..+7deg
  tiltX.value = (0.5 - ny) * 12; // -6deg..+6deg
  glowX.value = nx * 100;
  glowY.value = ny * 100;
};

const handlePointerEnter = () => {
  isHovered.value = true;
};

const handlePointerLeave = () => {
  isHovered.value = false;
  tiltX.value = 0;
  tiltY.value = 0;
  glowX.value = 50;
  glowY.value = 50;
};

const maskStyle = computed(() => ({
  transform: `perspective(900px) rotateX(${tiltX.value.toFixed(2)}deg) rotateY(${tiltY.value.toFixed(2)}deg) translateZ(${isHovered.value ? "14px" : "0px"})`,
}));

const haloStyle = computed(() => ({
  transform: `translate(${(tiltY.value * -0.9).toFixed(1)}px, ${(tiltX.value * 0.9).toFixed(1)}px)`,
}));

const spotlightStyle = computed(() => ({
  background: `radial-gradient(circle at ${glowX.value}% ${glowY.value}%, rgba(var(--color-primary-rgb), 0.24) 0%, rgba(var(--color-teal-rgb), 0.12) 42%, transparent 72%)`,
}));
</script>

<template>
  <div
    ref="containerRef"
    class="totem-stage"
    @pointermove="handlePointerMove"
    @pointerenter="handlePointerEnter"
    @pointerleave="handlePointerLeave"
  >
    <!-- Reactive warm ember + verdigris spotlight -->
    <div class="totem-aura" :style="spotlightStyle" aria-hidden="true"></div>

    <!-- Sacred Geometric Halo echoing the carved forehead & cheek diamond motifs -->
    <svg
      class="totem-halo"
      :style="haloStyle"
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
    >
      <!-- Outer slowly rotating engraved ring -->
      <g class="halo-ring-outer">
        <circle
          cx="210"
          cy="210"
          r="192"
          stroke="currentColor"
          stroke-opacity="0.16"
          stroke-width="1"
          stroke-dasharray="4 8"
        />
        <!-- Cardinal diamond inlays (N, E, S, W) -->
        <polygon points="210,10 217,18 210,26 203,18" fill="var(--color-primary)" opacity="0.85" />
        <polygon points="210,394 217,402 210,410 203,402" fill="var(--color-primary)" opacity="0.85" />
        <polygon points="10,210 18,203 26,210 18,217" fill="var(--color-teal)" opacity="0.85" />
        <polygon points="394,210 402,203 410,210 402,217" fill="var(--color-teal)" opacity="0.85" />

        <!-- Diagonal triangle chevrons -->
        <polygon points="75,75 84,78 78,84" fill="var(--color-bone)" opacity="0.7" />
        <polygon points="345,75 342,84 336,78" fill="var(--color-bone)" opacity="0.7" />
        <polygon points="75,345 78,336 84,342" fill="var(--color-bone)" opacity="0.7" />
        <polygon points="345,345 336,342 342,336" fill="var(--color-bone)" opacity="0.7" />
      </g>

      <!-- Middle counter-rotating geometric diamond crown -->
      <g class="halo-ring-inner">
        <circle
          cx="210"
          cy="210"
          r="156"
          stroke="var(--color-teal)"
          stroke-opacity="0.28"
          stroke-width="1.25"
        />
        <circle
          cx="210"
          cy="210"
          r="146"
          stroke="var(--color-primary)"
          stroke-opacity="0.22"
          stroke-width="1"
          stroke-dasharray="12 6 3 6"
        />
        <!-- Nested diamond frame -->
        <rect
          x="104"
          y="104"
          width="212"
          height="212"
          rx="4"
          transform="rotate(45 210 210)"
          stroke="var(--color-bone)"
          stroke-opacity="0.2"
          stroke-width="1"
        />
      </g>

      <!-- Subtle inner glow disc -->
      <circle cx="210" cy="210" r="118" fill="url(#maskDiscGrad)" />

      <defs>
        <radialGradient id="maskDiscGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.18" />
          <stop offset="65%" stop-color="var(--color-teal)" stop-opacity="0.08" />
          <stop offset="100%" stop-color="var(--color-primary)" stop-opacity="0" />
        </radialGradient>
      </defs>
    </svg>

    <!-- Carved Bantu Mask centerpiece -->
    <div class="mask-frame" :style="maskStyle">
      <NuxtImg
        src="/img/bantu.png"
        alt="Carved wooden Bantu mask with terracotta and verdigris geometric inlays"
        width="408"
        height="612"
        class="mask-image"
        preload
      />
    </div>

    <!-- Ground shadow -->
    <div class="mask-floor-shadow" aria-hidden="true"></div>

    <!-- Subtle editorial cultural motto -->
    <div class="totem-caption">
      <span class="caption-diamond" aria-hidden="true"></span>
      <span>Ancient patterns · New forms</span>
      <span class="caption-diamond" aria-hidden="true"></span>
    </div>
  </div>
</template>

<style scoped>
.totem-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  padding: 1.25rem 0 0.5rem;
  user-select: none;
}

.totem-aura {
  position: absolute;
  inset: -12%;
  border-radius: 50%;
  filter: blur(42px);
  pointer-events: none;
  z-index: 0;
  transition: background 0.25s ease;
}

.totem-halo {
  position: absolute;
  width: min(100%, 370px);
  height: auto;
  top: 50%;
  left: 50%;
  margin-top: -195px;
  margin-left: calc(min(100%, 370px) / -2);
  color: var(--text);
  pointer-events: none;
  z-index: 1;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.halo-ring-outer {
  transform-origin: 210px 210px;
  animation: slowSpin 72s linear infinite;
}

.halo-ring-inner {
  transform-origin: 210px 210px;
  animation: slowSpinReverse 96s linear infinite;
}

@keyframes slowSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes slowSpinReverse {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

.mask-frame {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
  animation: maskBreath 6.5s ease-in-out infinite;
}

@keyframes maskBreath {
  0%,
  100% {
    margin-top: 0px;
  }
  50% {
    margin-top: -8px;
  }
}

.mask-image {
  width: clamp(210px, 26vw, 290px);
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 22px 32px rgba(15, 9, 4, 0.45))
    drop-shadow(0 0 28px rgba(var(--color-primary-rgb), 0.16));
  transition: filter 0.35s ease;
}

.totem-stage:hover .mask-image {
  filter: drop-shadow(0 28px 38px rgba(15, 9, 4, 0.55))
    drop-shadow(0 0 36px rgba(var(--color-primary-rgb), 0.26));
}

.mask-floor-shadow {
  width: 140px;
  height: 16px;
  margin-top: -12px;
  margin-bottom: 1.15rem;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(18, 11, 6, 0.35) 0%,
    rgba(var(--color-primary-rgb), 0.1) 50%,
    transparent 75%
  );
  filter: blur(6px);
  z-index: 1;
}

.totem-caption {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-soft);
}

.caption-diamond {
  width: 6px;
  height: 6px;
  background: var(--color-primary);
  transform: rotate(45deg);
  display: inline-block;
  box-shadow: 0 0 8px rgba(var(--color-primary-rgb), 0.5);
}

.caption-diamond:last-child {
  background: var(--color-teal);
  box-shadow: 0 0 8px rgba(var(--color-teal-rgb), 0.5);
}

@media (max-width: 860px) {
  .totem-stage {
    max-width: 310px;
    padding-top: 0.5rem;
  }
  .totem-halo {
    width: 290px;
    margin-top: -155px;
    margin-left: -145px;
  }
  .mask-image {
    width: 210px;
  }
}
</style>
