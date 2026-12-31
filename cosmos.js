/**
 * ALYA — A TIMELESS CONNECTION
 * High-DPI Cosmic Canvas Engine
 * Scenes:
 *   0 - The Beginning (deep parallax starfield + drifting nebula)
 *   1 - A Rare Soul (morphing faceted celestial star constellation)
 *   2 - Our Little Universe (binary stars + twin galaxies + light threads)
 *   3 - A Letter For Alya (warm atmospheric stardust reacting to typing)
 *   4 - 2027 New Chapter (champagne 3D bursts + silk rose petals)
 *   5 - The Final Surprise (calm velvet sky + supernova bloom on reveal)
 */

(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COLORS = {
    champagne: [244, 219, 166],
    roseGold: [230, 179, 168],
    pinkGlow: [232, 158, 184],
    ivory: [250, 244, 236],
    purple: [148, 104, 210],
    goldDeep: [212, 175, 106],
  };

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  class CosmosEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: true });
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = 1;
      this.scene = 0;
      this.time = 0;
      this.lastTime = 0;
      this.running = true;
      this.rafId = null;

      // Pointer & parallax
      this.pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };
      this.smoothPointer = { nx: 0, ny: 0 };

      // Scene 2 constellation state
      this.rareParticles = [];
      this.rareRotation = 0;

      // Scene 3 binary orbit state
      this.orbitAngle = 0;
      this.orbitPulse = 0; // 0..1 wave traveling between the two stars
      this.orbitTilt = 0.38;
      this.galaxyDust = [];

      // Scene 4 letter ambient boost
      this.letterGlow = 0;

      // Scene 5 celebration state
      this.bursts = [];
      this.petals = [];
      this.nextAutoBurst = 0;

      // Scene 6 finale state
      this.finaleRevealed = false;
      this.shockwaves = [];

      // Global layers
      this.stars = [];
      this.nebulae = [];
      this.ripples = [];
      this.sparks = [];

      this.resize();
      this.initBackground();
      this.initRareConstellation();
      this.initBinaryGalaxy();
      this.initPetals();
      this.bindEvents();
      this.loop(0);
    }

    isMobile() {
      return this.width < 768;
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile() ? 1.75 : 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    initBackground() {
      const count = this.isMobile() ? 130 : 230;
      this.stars = [];
      const palette = [COLORS.ivory, COLORS.ivory, COLORS.champagne, COLORS.roseGold, COLORS.pinkGlow];

      for (let i = 0; i < count; i++) {
        const depth = Math.random(); // 0 far, 1 near
        this.stars.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 0.45 + depth * 1.45,
          depth,
          alpha: 0.2 + Math.random() * 0.72,
          twinkleSpeed: 0.6 + Math.random() * 2.2,
          twinklePhase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)],
          vx: (Math.random() - 0.5) * (0.04 + depth * 0.08),
          vy: (Math.random() - 0.5) * (0.04 + depth * 0.08),
        });
      }

      this.nebulae = [
        { x: 0.2, y: 0.28, r: 0.46, color: [58, 11, 30], alpha: 0.42, speed: 0.09, phase: 0.4 },
        { x: 0.78, y: 0.22, r: 0.42, color: [48, 22, 74], alpha: 0.36, speed: 0.07, phase: 1.9 },
        { x: 0.52, y: 0.72, r: 0.48, color: [82, 18, 46], alpha: 0.28, speed: 0.08, phase: 3.2 },
        { x: 0.85, y: 0.76, r: 0.35, color: [148, 92, 110], alpha: 0.14, speed: 0.11, phase: 4.5 },
        { x: 0.15, y: 0.8, r: 0.38, color: [36, 17, 58], alpha: 0.35, speed: 0.06, phase: 5.1 },
      ];
    }

    initRareConstellation() {
      // Morphing particles forming an elegant 8-point celestial star & inner diamond halo
      const count = this.isMobile() ? 140 : 220;
      this.rareParticles = [];
      for (let i = 0; i < count; i++) {
        const ring = i % 5;
        let angle, radiusRatio;

        if (ring === 0 || ring === 1) {
          // 8-point star outline
          const t = (i / count) * Math.PI * 2 * 2.5;
          const star = Math.pow(Math.abs(Math.cos(t * 2)), 2.2) * 0.62 + 0.38;
          angle = t;
          radiusRatio = star * (ring === 0 ? 1.0 : 0.62);
        } else if (ring === 2) {
          // Outer delicate ring
          angle = (i / count) * Math.PI * 2;
          radiusRatio = 1.18 + (Math.random() - 0.5) * 0.06;
        } else {
          // Inner stardust cluster
          angle = Math.random() * Math.PI * 2;
          radiusRatio = Math.pow(Math.random(), 0.75) * 0.88;
        }

        const color =
          i % 3 === 0 ? COLORS.champagne : i % 3 === 1 ? COLORS.roseGold : COLORS.ivory;

        this.rareParticles.push({
          angle,
          radiusRatio,
          size: 0.8 + Math.random() * 1.9,
          color,
          phase: Math.random() * Math.PI * 2,
          x: this.width * 0.5 + (Math.random() - 0.5) * this.width * 0.6,
          y: this.height * 0.5 + (Math.random() - 0.5) * this.height * 0.6,
        });
      }
    }

    initBinaryGalaxy() {
      const count = this.isMobile() ? 110 : 190;
      this.galaxyDust = [];
      for (let i = 0; i < count; i++) {
        const belongsTo = i % 2; // 0 = champagne star, 1 = rose gold star
        const arm = (i % 3) * ((Math.PI * 2) / 3);
        const dist = Math.pow(Math.random(), 0.7) * 1.0;
        const angle = arm + dist * 2.4 + (Math.random() - 0.5) * 0.45;
        this.galaxyDust.push({
          belongsTo,
          dist,
          angle,
          speed: 0.28 + (1 - dist) * 0.35,
          size: 0.7 + Math.random() * 1.5,
          alpha: 0.25 + (1 - dist) * 0.6,
          color:
            belongsTo === 0
              ? Math.random() > 0.3
                ? COLORS.champagne
                : COLORS.ivory
              : Math.random() > 0.3
                ? COLORS.roseGold
                : COLORS.pinkGlow,
        });
      }
    }

    initPetals() {
      const count = this.isMobile() ? 18 : 30;
      this.petals = [];
      for (let i = 0; i < count; i++) {
        this.petals.push(this.createPetal(true));
      }
    }

    createPetal(randomY = false) {
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -30 - Math.random() * 80,
        size: 5 + Math.random() * 7.5,
        vy: 0.42 + Math.random() * 0.58,
        vx: (Math.random() - 0.5) * 0.45,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.5 + Math.random() * 0.9,
        alpha: 0.28 + Math.random() * 0.42,
        tint: Math.random() > 0.45 ? [214, 128, 148] : [230, 179, 168],
      };
    }

    setScene(index) {
      this.scene = index;
      if (index === 4) {
        this.nextAutoBurst = this.time + 0.5;
        this.spawnBurst(this.width * 0.32, this.height * 0.3, 1.0);
        this.spawnBurst(this.width * 0.68, this.height * 0.26, 0.95);
      }
      if (index === 5) {
        this.finaleRevealed = false;
      }
      // Subtle swirl of sparks on scene transition
      const cx = this.width * 0.5;
      const cy = this.height * 0.5;
      for (let i = 0; i < (this.isMobile() ? 18 : 30); i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.6 + Math.random() * 2.2;
        this.sparks.push({
          x: cx + (Math.random() - 0.5) * 60,
          y: cy + (Math.random() - 0.5) * 60,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
          size: 1 + Math.random() * 2,
          color: Math.random() > 0.45 ? COLORS.champagne : COLORS.roseGold,
        });
      }
    }

    triggerOrbitPulse() {
      this.orbitPulse = 1.0;
    }

    triggerLetterSpark(intensity = 1) {
      this.letterGlow = Math.min(1, this.letterGlow + 0.25 * intensity);
      const count = this.isMobile() ? 4 : 7;
      const cx = this.width * 0.5 + (Math.random() - 0.5) * Math.min(this.width * 0.65, 480);
      const cy = this.height * 0.5 + (Math.random() - 0.5) * Math.min(this.height * 0.5, 320);
      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.6;
        const sp = 0.25 + Math.random() * 0.9;
        this.sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.2,
          life: 1,
          decay: 0.014 + Math.random() * 0.015,
          size: 0.9 + Math.random() * 1.5,
          color: Math.random() > 0.5 ? COLORS.champagne : COLORS.roseGold,
        });
      }
    }

    triggerEnvelopeBurst() {
      const cx = this.width * 0.5;
      const cy = this.height * 0.5;
      this.shockwaves.push({ x: cx, y: cy, r: 10, maxR: Math.min(this.width, this.height) * 0.48, alpha: 0.65 });
      for (let i = 0; i < (this.isMobile() ? 38 : 65); i++) {
        const a = (i / (this.isMobile() ? 38 : 65)) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
        const sp = 1.2 + Math.random() * 3.8;
        this.sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          life: 1,
          decay: 0.01 + Math.random() * 0.012,
          size: 1.2 + Math.random() * 2.4,
          color: i % 2 === 0 ? COLORS.champagne : COLORS.roseGold,
        });
      }
    }

    triggerFinaleReveal() {
      this.finaleRevealed = true;
      const cx = this.width * 0.5;
      const cy = this.height * 0.48;
      this.shockwaves.push({
        x: cx,
        y: cy,
        r: 8,
        maxR: Math.max(this.width, this.height) * 0.72,
        alpha: 0.88,
      });
      setTimeout(() => {
        this.shockwaves.push({
          x: cx,
          y: cy,
          r: 8,
          maxR: Math.max(this.width, this.height) * 0.55,
          alpha: 0.55,
        });
      }, 280);

      const count = this.isMobile() ? 70 : 120;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.8 + Math.random() * 5.2;
        this.sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.0045 + Math.random() * 0.008,
          size: 1.1 + Math.random() * 2.6,
          color:
            i % 3 === 0 ? COLORS.champagne : i % 3 === 1 ? COLORS.roseGold : COLORS.ivory,
        });
      }
    }

    spawnBurst(x, y, scale = 1) {
      const count = Math.floor((this.isMobile() ? 32 : 54) * scale);
      const primary =
        Math.random() > 0.4 ? COLORS.champagne : Math.random() > 0.5 ? COLORS.roseGold : COLORS.pinkGlow;
      const particles = [];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const ringFactor = i % 3 === 0 ? 0.58 : 1.0;
        const speed = (1.6 + Math.random() * 2.8) * scale * ringFactor;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.009 + Math.random() * 0.011,
          size: (1.1 + Math.random() * 2.0) * scale,
          color: i % 4 === 0 ? COLORS.ivory : primary,
        });
      }
      this.bursts.push(particles);
      this.shockwaves.push({
        x,
        y,
        r: 4,
        maxR: 135 * scale,
        alpha: 0.42,
      });
    }

    spawnRipple(x, y) {
      this.ripples.push({ x, y, r: 4, maxR: 72, alpha: 0.55 });
      const count = this.isMobile() ? 8 : 13;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.6 + Math.random() * 2.1;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.018 + Math.random() * 0.018,
          size: 0.9 + Math.random() * 1.6,
          color: i % 2 === 0 ? COLORS.champagne : COLORS.roseGold,
        });
      }
    }

    bindEvents() {
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          this.resize();
          this.initBackground();
          this.initRareConstellation();
        }, 120);
      });

      const onPointerMove = (clientX, clientY) => {
        this.pointer.x = clientX;
        this.pointer.y = clientY;
        this.pointer.nx = (clientX / this.width - 0.5) * 2;
        this.pointer.ny = (clientY / this.height - 0.5) * 2;
        this.pointer.active = true;
      };

      window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
      window.addEventListener(
        'touchmove',
        (e) => {
          if (e.touches && e.touches[0]) {
            onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );

      document.addEventListener('visibilitychange', () => {
        this.running = document.visibilityState === 'visible';
        if (this.running && !this.rafId) {
          this.lastTime = performance.now();
          this.loop(this.lastTime);
        }
      });
    }

    loop(now) {
      if (!this.running) {
        this.rafId = null;
        return;
      }

      const dt = Math.min((now - (this.lastTime || now)) / 1000, 0.05);
      this.lastTime = now;
      this.time += prefersReduced ? dt * 0.22 : dt;

      this.smoothPointer.nx = lerp(this.smoothPointer.nx, this.pointer.nx, 0.05);
      this.smoothPointer.ny = lerp(this.smoothPointer.ny, this.pointer.ny, 0.05);

      this.update(dt);
      this.draw();

      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
      // Scene 2 rotation
      if (this.scene === 1) {
        this.rareRotation += prefersReduced ? 0.0005 : dt * 0.12;
      }

      // Scene 3 orbit
      if (this.scene === 2) {
        this.orbitAngle += prefersReduced ? 0.001 : dt * 0.42;
        this.orbitTilt = lerp(this.orbitTilt, 0.36 + this.smoothPointer.ny * 0.16, 0.06);
        if (this.orbitPulse > 0) {
          this.orbitPulse = Math.max(0, this.orbitPulse - dt * 0.65);
        }
      }

      // Scene 4 letter glow decay
      if (this.letterGlow > 0) {
        this.letterGlow = Math.max(0, this.letterGlow - dt * 0.35);
      }

      // Scene 5 automatic gentle champagne bursts
      if (this.scene === 4 && !prefersReduced && this.time >= this.nextAutoBurst) {
        const bx = this.width * (0.16 + Math.random() * 0.68);
        const by = this.height * (0.16 + Math.random() * 0.36);
        this.spawnBurst(bx, by, 0.68 + Math.random() * 0.42);
        this.nextAutoBurst = this.time + 1.9 + Math.random() * 1.8;
      }

      // Update background stars
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -4) s.x = this.width + 4;
        if (s.x > this.width + 4) s.x = -4;
        if (s.y < -4) s.y = this.height + 4;
        if (s.y > this.height + 4) s.y = -4;
      }

      // Update global sparks
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.985;
        sp.vy *= 0.985;
        sp.life -= sp.decay;
        if (sp.life <= 0) this.sparks.splice(i, 1);
      }

      // Update ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const r = this.ripples[i];
        r.r += 2.2;
        r.alpha *= 0.94;
        if (r.r > r.maxR || r.alpha < 0.015) this.ripples.splice(i, 1);
      }

      // Update shockwaves
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const w = this.shockwaves[i];
        w.r = lerp(w.r, w.maxR, 0.048);
        w.alpha *= 0.955;
        if (w.alpha < 0.01) this.shockwaves.splice(i, 1);
      }

      // Update 2027 bursts
      for (let b = this.bursts.length - 1; b >= 0; b--) {
        const group = this.bursts[b];
        for (let i = group.length - 1; i >= 0; i--) {
          const p = group[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.972;
          p.vy = p.vy * 0.972 + 0.028; // delicate gravity
          p.life -= p.decay;
          if (p.life <= 0) group.splice(i, 1);
        }
        if (group.length === 0) this.bursts.splice(b, 1);
      }

      // Update rose petals in Scene 5
      if (this.scene === 4 || (this.scene === 5 && this.finaleRevealed)) {
        for (let i = 0; i < this.petals.length; i++) {
          const p = this.petals[i];
          p.y += p.vy;
          p.x += p.vx + Math.sin(this.time * 0.9 + p.swayPhase) * p.swayAmp * 0.55;
          p.rot += p.rotSpeed;
          if (p.y > this.height + 35) {
            this.petals[i] = this.createPetal(false);
          }
        }
      }
    }

    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // 1. Rich layered nebulae
      this.drawNebulae(ctx);

      // 2. Parallax deep starfield
      this.drawStars(ctx);

      // 3. Scene-specific centerpiece visuals
      if (this.scene === 1) {
        this.drawRareConstellation(ctx);
      } else if (this.scene === 2) {
        this.drawBinaryUniverse(ctx);
      } else if (this.scene === 3) {
        this.drawLetterAura(ctx);
      } else if (this.scene === 4) {
        this.drawCelebration(ctx);
      } else if (this.scene === 5 && this.finaleRevealed) {
        this.drawPetals(ctx, 0.55);
      }

      // 4. Shockwaves, ripples & sparks
      this.drawShockwaves(ctx);
      this.drawRipples(ctx);
      this.drawSparks(ctx);
    }

    drawNebulae(ctx) {
      const px = this.smoothPointer.nx * 24;
      const py = this.smoothPointer.ny * 18;
      const sceneBoost = this.scene === 4 ? 1.2 : this.scene === 5 && !this.finaleRevealed ? 0.72 : 1.0;

      for (let i = 0; i < this.nebulae.length; i++) {
        const n = this.nebulae[i];
        const driftX = Math.sin(this.time * n.speed + n.phase) * 0.04;
        const driftY = Math.cos(this.time * n.speed * 0.8 + n.phase) * 0.03;
        const cx = (n.x + driftX) * this.width - px * (0.4 + i * 0.12);
        const cy = (n.y + driftY) * this.height - py * (0.4 + i * 0.12);
        const rad = Math.max(this.width, this.height) * n.r;

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, rgba(n.color, n.alpha * sceneBoost));
        g.addColorStop(0.55, rgba(n.color, n.alpha * 0.35 * sceneBoost));
        g.addColorStop(1, rgba(n.color, 0));

        ctx.fillStyle = g;
        ctx.fillRect(0, 0, this.width, this.height);
      }
    }

    drawStars(ctx) {
      const px = this.smoothPointer.nx * 30;
      const py = this.smoothPointer.ny * 22;

      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        const twinkle = 0.6 + 0.4 * Math.sin(this.time * s.twinkleSpeed + s.twinklePhase);
        const alpha = s.alpha * twinkle;
        const sx = s.x - px * s.depth;
        const sy = s.y - py * s.depth;

        ctx.fillStyle = rgba(s.color, alpha);
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.35) {
          ctx.fillStyle = rgba(s.color, alpha * 0.22);
          ctx.beginPath();
          ctx.arc(sx, sy, s.r * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawRareConstellation(ctx) {
      const cx = this.width * 0.5 - this.smoothPointer.nx * 14;
      const cy = this.height * (this.isMobile() ? 0.34 : 0.46) - this.smoothPointer.ny * 10;
      const baseR = Math.min(this.width, this.height) * (this.isMobile() ? 0.28 : 0.27);

      // Soft central luminous halo
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 1.45);
      halo.addColorStop(0, rgba(COLORS.champagne, 0.16));
      halo.addColorStop(0.45, rgba(COLORS.roseGold, 0.08));
      halo.addColorStop(1, rgba(COLORS.purple, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Delicate rotating geometry rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(this.rareRotation * 0.5);
      ctx.strokeStyle = rgba(COLORS.champagne, 0.16);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-this.rareRotation * 0.85);
      ctx.strokeStyle = rgba(COLORS.roseGold, 0.14);
      ctx.beginPath();
      const sq = baseR * 0.72;
      ctx.rect(-sq * 0.707, -sq * 0.707, sq * 1.414, sq * 1.414);
      ctx.stroke();
      ctx.restore();

      // Morphing particles pulling slightly toward pointer
      for (let i = 0; i < this.rareParticles.length; i++) {
        const p = this.rareParticles[i];
        const a = p.angle + this.rareRotation * (i % 2 === 0 ? 0.65 : -0.42);
        const pulse = 1 + Math.sin(this.time * 1.6 + p.phase) * 0.035;
        let tx = cx + Math.cos(a) * baseR * p.radiusRatio * pulse;
        let ty = cy + Math.sin(a) * baseR * p.radiusRatio * pulse;

        if (this.pointer.active) {
          const dx = this.pointer.x - tx;
          const dy = this.pointer.y - ty;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const pull = (1 - dist / 140) * 18;
            tx += (dx / dist) * pull;
            ty += (dy / dist) * pull;
          }
        }

        p.x = lerp(p.x, tx, 0.065);
        p.y = lerp(p.y, ty, 0.065);

        const alpha = 0.45 + 0.45 * Math.sin(this.time * 2.1 + p.phase);
        ctx.fillStyle = rgba(p.color, alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawBinaryUniverse(ctx) {
      const cx = this.width * 0.5;
      const cy = this.height * (this.isMobile() ? 0.37 : 0.47);
      const rx = Math.min(this.width * 0.32, 230);
      const ry = rx * this.orbitTilt;

      // Subtle concentric orbital ellipses
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14 + this.smoothPointer.nx * 0.08);

      ctx.strokeStyle = rgba(COLORS.champagne, 0.14);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = rgba(COLORS.roseGold, 0.09);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 1.24, ry * 1.24, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Calculate two orbiting soul stars
      const s1x = Math.cos(this.orbitAngle) * rx;
      const s1y = Math.sin(this.orbitAngle) * ry;
      const s2x = Math.cos(this.orbitAngle + Math.PI) * rx;
      const s2y = Math.sin(this.orbitAngle + Math.PI) * ry;

      // Shimmering harmonic light filaments connecting the two stars
      for (let t = 0; t < 3; t++) {
        const wave = Math.sin(this.time * 1.8 + t * 2.1) * (18 + t * 8);
        const mx = (s1x + s2x) * 0.5;
        const my = (s1y + s2y) * 0.5 + wave;
        const grad = ctx.createLinearGradient(s1x, s1y, s2x, s2y);
        const boost = 1 + this.orbitPulse * 1.6;
        grad.addColorStop(0, rgba(COLORS.champagne, 0.38 * Math.min(1, boost * 0.7)));
        grad.addColorStop(0.5, rgba(COLORS.ivory, (0.28 + this.orbitPulse * 0.45)));
        grad.addColorStop(1, rgba(COLORS.roseGold, 0.38 * Math.min(1, boost * 0.7)));

        ctx.strokeStyle = grad;
        ctx.lineWidth = (t === 0 ? 1.4 : 0.75) + this.orbitPulse * 1.2;
        ctx.beginPath();
        ctx.moveTo(s1x, s1y);
        ctx.quadraticCurveTo(mx, my, s2x, s2y);
        ctx.stroke();
      }

      // Orbit pulse traveling orb
      if (this.orbitPulse > 0.02) {
        const progress = 1 - this.orbitPulse;
        const px = lerp(s1x, s2x, progress);
        const py = lerp(s1y, s2y, progress);
        const pg = ctx.createRadialGradient(px, py, 0, px, py, 28);
        pg.addColorStop(0, rgba(COLORS.ivory, this.orbitPulse * 0.95));
        pg.addColorStop(0.4, rgba(COLORS.champagne, this.orbitPulse * 0.55));
        pg.addColorStop(1, rgba(COLORS.roseGold, 0));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, 28, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw twin mini-galaxies swirling around each star
      const galR = Math.min(this.width * 0.14, 92);
      for (let i = 0; i < this.galaxyDust.length; i++) {
        const d = this.galaxyDust[i];
        const a = d.angle + this.time * d.speed;
        const bx = d.belongsTo === 0 ? s1x : s2x;
        const by = d.belongsTo === 0 ? s1y : s2y;
        const gx = bx + Math.cos(a) * d.dist * galR;
        const gy = by + Math.sin(a) * d.dist * galR * 0.58;
        ctx.fillStyle = rgba(d.color, d.alpha * (0.65 + 0.35 * Math.sin(this.time * 2 + i)));
        ctx.beginPath();
        ctx.arc(gx, gy, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shared glowing barycenter
      const centerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 26 + this.orbitPulse * 18);
      centerGlow.addColorStop(0, rgba(COLORS.ivory, 0.35 + this.orbitPulse * 0.35));
      centerGlow.addColorStop(1, rgba(COLORS.roseGold, 0));
      ctx.fillStyle = centerGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 26 + this.orbitPulse * 18, 0, Math.PI * 2);
      ctx.fill();

      // Star 1 (Champagne Gold)
      this.drawLuminousStar(ctx, s1x, s1y, 13, COLORS.champagne);
      // Star 2 (Soft Rose Gold)
      this.drawLuminousStar(ctx, s2x, s2y, 13, COLORS.roseGold);

      ctx.restore();
    }

    drawLuminousStar(ctx, x, y, r, color) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.8);
      glow.addColorStop(0, rgba(COLORS.ivory, 0.95));
      glow.addColorStop(0.22, rgba(color, 0.72));
      glow.addColorStop(0.6, rgba(color, 0.16));
      glow.addColorStop(1, rgba(color, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r * 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = rgba(COLORS.ivory, 0.98);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLetterAura(ctx) {
      const cx = this.width * 0.5;
      const cy = this.height * 0.5;
      const r = Math.min(this.width, this.height) * (0.42 + this.letterGlow * 0.12);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgba(COLORS.champagne, 0.1 + this.letterGlow * 0.14));
      g.addColorStop(0.5, rgba(COLORS.roseGold, 0.05 + this.letterGlow * 0.06));
      g.addColorStop(1, rgba(COLORS.purple, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    drawCelebration(ctx) {
      // Draw radial champagne bursts
      for (let b = 0; b < this.bursts.length; b++) {
        const group = this.bursts[b];
        for (let i = 0; i < group.length; i++) {
          const p = group[i];
          ctx.fillStyle = rgba(p.color, p.life);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.4 + p.life * 0.7), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw drifting rose petals
      this.drawPetals(ctx, 1.0);
    }

    drawPetals(ctx, opacityMult) {
      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.58 + 0.35 * Math.sin(this.time * 1.4 + p.swayPhase));
        ctx.fillStyle = rgba(p.tint, p.alpha * opacityMult);
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.6, p.size * 0.8, p.size * 0.8, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.85, -p.size * 0.6, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }
    }

    drawShockwaves(ctx) {
      for (let i = 0; i < this.shockwaves.length; i++) {
        const w = this.shockwaves[i];
        ctx.strokeStyle = rgba(COLORS.champagne, w.alpha);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    drawRipples(ctx) {
      for (let i = 0; i < this.ripples.length; i++) {
        const r = this.ripples[i];
        ctx.strokeStyle = rgba(COLORS.roseGold, r.alpha);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    drawSparks(ctx) {
      for (let i = 0; i < this.sparks.length; i++) {
        const sp = this.sparks[i];
        ctx.fillStyle = rgba(sp.color, sp.life);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  window.CosmosEngine = CosmosEngine;
})();
