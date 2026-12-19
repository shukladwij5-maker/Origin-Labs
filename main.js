/* ==========================================================================
   ORGN // OS — Interactive Runtime, 3D Sphere Orb & Autonomous Agent Tour
   ========================================================================== */

(() => {
  const scrollBar = document.querySelector('.scroll-progress');
  const orbModeReadout = document.getElementById('orb-mode-readout');
  const orbWattReadout = document.getElementById('orb-watt-readout');

  /* ------------------------------------------------------------------------
     1. Scroll Progress & Reveal Observer
     ------------------------------------------------------------------------ */
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) scrollBar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  }, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* ------------------------------------------------------------------------
     2. CRT Scanline Toggle & Mobile Drawer
     ------------------------------------------------------------------------ */
  const crtBtn = document.getElementById('scanline-toggle');
  crtBtn?.addEventListener('click', () => {
    const on = document.body.classList.toggle('crt-on');
    crtBtn.classList.toggle('is-on', on);
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle?.addEventListener('click', () => {
    const open = !mobileDrawer?.classList.contains('is-open');
    mobileDrawer?.classList.toggle('is-open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
  });

  /* ------------------------------------------------------------------------
     3. OS Window Tabs (Kindling / Origin-Theta / Fat Tummy)
     ------------------------------------------------------------------------ */
  const osTabs = document.querySelectorAll('.os-tab');
  const osPanes = document.querySelectorAll('.os-pane');

  function switchApp(appName) {
    osTabs.forEach((t) => {
      const active = t.dataset.app === appName;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    osPanes.forEach((p) => {
      const active = p.id === `pane-${appName}`;
      p.hidden = !active;
      p.classList.toggle('is-active', active);
    });
  }

  osTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchApp(tab.dataset.app));
  });

  /* ------------------------------------------------------------------------
     4. Kindling Quantization Lab + 3D Sphere Coupling
     ------------------------------------------------------------------------ */
  const quantConfigs = {
    fp16: {
      vram: '16.0 GB', vramPct: 100, eff: '1.0× tok/W', effPct: 24,
      hw: 'Cloud GPU Cluster', note: 'High memory bandwidth & thermal waste.',
      density: 1.0, speed: 0.55, orbReadout: 'FP16 · 100% COMPUTE', watt: '240W GPU'
    },
    int8: {
      vram: '8.2 GB', vramPct: 52, eff: '1.9× tok/W', effPct: 48,
      hw: 'Workstation / Pro Laptop', note: 'Half the footprint, full reasoning.',
      density: 0.72, speed: 0.85, orbReadout: 'INT8 · 52% COMPUTE', watt: '48W SOC'
    },
    int4: {
      vram: '4.1 GB', vramPct: 26, eff: '3.4× tok/W', effPct: 78,
      hw: 'Everyday Laptop / Edge', note: 'Zero cloud GPU rental required.',
      density: 0.48, speed: 1.15, orbReadout: 'INT4 · 22% COMPUTE', watt: '14W EDGE'
    },
    ternary: {
      vram: '1.7 GB', vramPct: 12, eff: '6.1× tok/W', effPct: 96,
      hw: 'Capable CPU / Mobile', note: 'Sparse ternary weights — extreme efficiency.',
      density: 0.28, speed: 1.5, orbReadout: '1.58-BIT · 12% COMPUTE', watt: '6W CPU'
    },
  };

  let activeOrbState = quantConfigs.int4;

  function setQuant(key) {
    const cfg = quantConfigs[key] || quantConfigs.int4;
    activeOrbState = cfg;
    document.querySelectorAll('.quant-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.quant === key);
    });
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const setBar = (id, p) => { const el = document.getElementById(id); if (el) el.style.width = `${p}%`; };

    setText('k-vram', cfg.vram);
    setBar('k-vram-bar', cfg.vramPct);
    setText('k-eff', cfg.eff);
    setBar('k-eff-bar', cfg.effPct);
    setText('k-hw', cfg.hw);
    setText('k-note', cfg.note);
    if (orbModeReadout) orbModeReadout.textContent = cfg.orbReadout;
    if (orbWattReadout) orbWattReadout.textContent = cfg.watt;
  }

  document.querySelectorAll('.quant-btn').forEach((btn) => {
    btn.addEventListener('click', () => setQuant(btn.dataset.quant));
  });

  /* ------------------------------------------------------------------------
     5. Origin-Theta Local Compiler Prompts
     ------------------------------------------------------------------------ */
  const thetaIdeas = {
    invoice: {
      time: 'COMPILED IN 1.4s · 0 CLOUD CALLS',
      steps: [
        'Parse intent & local SQLite schema',
        'Bind on-device OCR + extraction kernel',
        'Generate zero-dependency UI bundle',
        'Live at <code>localhost:4040</code> (Private)',
      ],
    },
    notes: {
      time: 'COMPILED IN 1.1s · 0 CLOUD CALLS',
      steps: [
        'Index local Markdown & PDF vault',
        'Build on-device vector + graph index',
        'Mount instant spatial graph canvas',
        'Live at <code>localhost:4041</code> (Offline Ready)',
      ],
    },
    crm: {
      time: 'COMPILED IN 0.9s · 0 CLOUD CALLS',
      steps: [
        'Create single-file encrypted local store',
        'Wire keyboard-first pipeline & reminders',
        'Skip auth, SaaS bloat, and webhook setup',
        'Live at <code>localhost:4042</code> (100% Yours)',
      ],
    },
  };

  function setThetaIdea(key) {
    const data = thetaIdeas[key] || thetaIdeas.invoice;
    document.querySelectorAll('.theta-prompt-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.idea === key);
    });
    const timeEl = document.getElementById('theta-time');
    const stepsEl = document.getElementById('theta-steps');
    if (timeEl) timeEl.textContent = data.time;
    if (stepsEl) {
      stepsEl.innerHTML = data.steps
        .map((s, idx) => `<li class="done"><span>0${idx + 1}</span> ${s}</li>`)
        .join('');
    }
  }

  document.querySelectorAll('.theta-prompt-btn').forEach((btn) => {
    btn.addEventListener('click', () => setThetaIdea(btn.dataset.idea));
  });

  /* ------------------------------------------------------------------------
     6. Fat Tummy Live Interactive Shell
     ------------------------------------------------------------------------ */
  const shellOutput = document.getElementById('shell-output');
  const shellForm = document.getElementById('shell-form');
  const shellInput = document.getElementById('shell-input');

  function appendShell(htmlStr) {
    if (!shellOutput) return;
    const div = document.createElement('div');
    div.innerHTML = htmlStr;
    shellOutput.appendChild(div);
    shellOutput.scrollTop = shellOutput.scrollHeight;
  }

  function runShellCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendShell(`<span class="mint">$</span> ${raw.replace(/</g, '&lt;')}`);
    if (cmd === 'clear') {
      if (shellOutput) shellOutput.innerHTML = '';
      return;
    }
    if (cmd === 'help') {
      appendShell('<span class="dim">commands: install | bench | tune | kindling | clear</span>');
    } else if (cmd === 'install') {
      appendShell('<span class="mint">✓ fattummy==0.9.4 ready (0 cloud dependencies)</span>');
    } else if (cmd === 'bench') {
      appendShell('<span class="blue">→ CPU (INT4): 44 tok/s · 3.9 GB RAM · 11W power draw</span>');
    } else if (cmd === 'tune') {
      appendShell('<span class="mint">✓ LoRA fine-tune complete → ./dist/local-model.gguf</span>');
    } else if (cmd === 'kindling') {
      appendShell('<span class="orange">→ Kindling sparse kernels active: -78% VRAM</span>');
    } else {
      appendShell(`<span class="dim">unknown command '${cmd}'. try 'help' or 'bench'.</span>`);
    }
  }

  shellForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!shellInput) return;
    runShellCommand(shellInput.value);
    shellInput.value = '';
  });

  const copyBtn = document.getElementById('copy-pip-btn');
  const copyLabel = document.getElementById('copy-pip-label');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('pip install fattummy');
      if (copyLabel) copyLabel.textContent = 'Copied to clipboard!';
      setTimeout(() => { if (copyLabel) copyLabel.textContent = 'Copy: pip install fattummy'; }, 1800);
    } catch {
      if (copyLabel) copyLabel.textContent = 'pip install fattummy';
    }
  });

  /* ------------------------------------------------------------------------
     7. Autonomous ORGN Agent Cursor Tour (Full-Site Choreography)
     ------------------------------------------------------------------------ */
  const agentCursor = document.getElementById('orgn-agent-cursor');
  const agentBadge = agentCursor?.querySelector('.cursor-badge');
  const autoDriveBtn = document.getElementById('auto-drive-btn');
  const autoDriveLabel = document.getElementById('auto-drive-label');
  const heroTourBtn = document.getElementById('hero-tour-btn');
  let tourActive = false;
  let tourCancelled = false;

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function setAgentLabel(txt) {
    if (agentBadge) agentBadge.textContent = `ORGN // ${txt}`;
  }

  function moveCursorTo(el, label) {
    if (!agentCursor || !el) return;
    if (label) setAgentLabel(label);
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width * 0.5;
    const y = rect.top + rect.height * 0.5;
    agentCursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  async function agentClick(el, label) {
    if (tourCancelled || !el) return;
    moveCursorTo(el, label);
    await wait(700);
    if (tourCancelled) return;
    agentCursor?.classList.add('is-clicking');
    el.classList.add('agent-highlight');
    await wait(160);
    agentCursor?.classList.remove('is-clicking');
    setTimeout(() => el.classList.remove('agent-highlight'), 700);
  }

  async function agentType(inputEl, text) {
    if (!inputEl) return;
    inputEl.value = '';
    for (const ch of text) {
      if (tourCancelled) return;
      inputEl.value += ch;
      await wait(75);
    }
  }

  function stopAgentTour() {
    tourCancelled = true;
    agentCursor?.classList.remove('is-active', 'is-clicking');
    autoDriveBtn?.classList.remove('is-running');
    if (autoDriveLabel) autoDriveLabel.textContent = 'Auto-Tour';
    setAgentLabel('AGENT');
  }

  async function startAgentTour() {
    if (tourActive) {
      stopAgentTour();
      return;
    }
    tourActive = true;
    tourCancelled = false;
    autoDriveBtn?.classList.add('is-running');
    if (autoDriveLabel) autoDriveLabel.textContent = 'Stop Tour';
    agentCursor?.classList.add('is-active');

    try {
      // Act 1: Hero & 3D Sparsity Orb
      const orbEl = document.getElementById('orb-canvas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      await wait(500);
      if (tourCancelled) return;
      moveCursorTo(orbEl, 'SPARSITY ORB');
      pointerOffset = { x: 0.45, y: -0.25 };
      await wait(1000);
      pointerOffset = { x: 0, y: 0 };

      // Act 2: Kindling FP16 -> 1.58-bit contrast
      const stage = document.getElementById('os-stage');
      stage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(800);
      if (tourCancelled) return;

      switchApp('kindling');
      await agentClick(document.querySelector('.quant-btn[data-quant="fp16"]'), 'BASELINE FP16');
      setQuant('fp16');
      await wait(900);
      if (tourCancelled) return;

      await agentClick(document.querySelector('.quant-btn[data-quant="ternary"]'), 'DIALING 1.58-BIT');
      setQuant('ternary');
      await wait(1000);
      if (tourCancelled) return;

      // Act 3: Origin-Theta Local Compiler
      await agentClick(document.querySelector('.os-tab[data-app="theta"]'), 'ORIGIN–THETA');
      switchApp('theta');
      await wait(400);
      await agentClick(document.querySelector('.theta-prompt-btn[data-idea="notes"]'), 'COMPILING LOCAL');
      setThetaIdea('notes');
      await wait(900);
      if (tourCancelled) return;

      // Act 4: Fat Tummy Live Shell with real typing
      await agentClick(document.querySelector('.os-tab[data-app="fattummy"]'), 'FATTUMMY.SH');
      switchApp('fattummy');
      await wait(450);
      moveCursorTo(shellInput, 'TYPING SHELL');
      await wait(550);
      await agentType(shellInput, 'bench');
      if (tourCancelled) return;
      runShellCommand('bench');
      shellInput.value = '';
      await wait(850);
      if (tourCancelled) return;

      await agentType(shellInput, 'kindling');
      if (tourCancelled) return;
      runShellCommand('kindling');
      shellInput.value = '';
      await wait(900);
      if (tourCancelled) return;

      // Act 5: Our Approach Principles
      document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(850);
      const cards = document.querySelectorAll('.principle-card');
      for (const card of cards) {
        if (tourCancelled) return;
        await agentClick(card, 'OUR APPROACH');
        await wait(350);
      }

      // Act 6: Who We Are -> Open Door
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(800);
      if (tourCancelled) return;
      await agentClick(document.querySelector('.about-stamp'), 'WHO WE ARE');
      await wait(550);

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(800);
      if (tourCancelled) return;
      await agentClick(document.querySelector('#contact .btn-primary'), 'OPEN DOOR');
      await wait(1000);
    } finally {
      stopAgentTour();
      tourActive = false;
    }
  }

  autoDriveBtn?.addEventListener('click', startAgentTour);
  heroTourBtn?.addEventListener('click', startAgentTour);

  /* ------------------------------------------------------------------------
     8. Command Palette (⌘K)
     ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    if (cmdInput) { cmdInput.value = ''; setTimeout(() => cmdInput.focus(), 20); }
  }
  function closeCmd() { if (cmdModal) cmdModal.hidden = true; }

  document.getElementById('cmd-trigger')?.addEventListener('click', openCmd);
  document.getElementById('cmd-backdrop')?.addEventListener('click', closeCmd);
  document.getElementById('cmd-close')?.addEventListener('click', closeCmd);

  cmdInput?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    cmdList?.querySelectorAll('li').forEach((li) => {
      li.style.display = li.textContent?.toLowerCase().includes(q) ? 'flex' : 'none';
    });
  });

  cmdList?.querySelectorAll('li').forEach((li) => {
    li.addEventListener('click', () => {
      const act = li.dataset.action || '';
      closeCmd();
      if (act.startsWith('app:')) {
        document.getElementById('os-stage')?.scrollIntoView({ behavior: 'smooth' });
        switchApp(act.slice(4));
      } else if (act === 'tour') {
        startAgentTour();
      } else if (act === 'crt') {
        crtBtn?.click();
      } else if (act.startsWith('url:')) {
        window.open(act.slice(4), '_blank', 'noopener,noreferrer');
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal?.hidden ? openCmd() : closeCmd();
    } else if (e.key === 'Escape' && cmdModal && !cmdModal.hidden) {
      closeCmd();
    }
  });

  /* ------------------------------------------------------------------------
     9. 3D Fibonacci Sphere-Ring Orb (#orb-canvas)
     ------------------------------------------------------------------------ */
  const orbCanvas = document.getElementById('orb-canvas');
  let pointerOffset = { x: 0, y: 0 };
  orbCanvas?.addEventListener('pointermove', (e) => {
    const r = orbCanvas.getBoundingClientRect();
    pointerOffset.x = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
    pointerOffset.y = ((e.clientY - r.top) / r.height - 0.5) * 1.4;
  });
  orbCanvas?.addEventListener('pointerleave', () => { pointerOffset = { x: 0, y: 0 }; });

  if (orbCanvas) {
    const ctx = orbCanvas.getContext('2d');
    const TOTAL = 160;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < TOTAL; i++) {
      const y = 1 - (i / (TOTAL - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
    }

    let angle = 0;
    function drawOrb() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = orbCanvas.clientWidth;
      const h = orbCanvas.clientHeight;
      if (orbCanvas.width !== w * dpr) {
        orbCanvas.width = w * dpr;
        orbCanvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);
      angle += 0.008 * activeOrbState.speed;

      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.31;

      // Outer orbital ring
      ctx.strokeStyle = 'rgba(62, 242, 168, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.24, R * 0.42, angle * 0.4 + pointerOffset.x * 0.3, 0, Math.PI * 2);
      ctx.stroke();

      const activeCount = Math.floor(TOTAL * activeOrbState.density);
      for (let i = 0; i < activeCount; i++) {
        const p = pts[i];
        const rotY = angle + pointerOffset.x;
        const rotX = pointerOffset.y * 0.7;

        const x1 = p.x * Math.cos(rotY) - p.z * Math.sin(rotY);
        const z1 = p.x * Math.sin(rotY) + p.z * Math.cos(rotY);
        const y2 = p.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = p.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        const scale = 1 / (1 - z2 * 0.35);
        const sx = cx + x1 * R * scale;
        const sy = cy + y2 * R * scale;
        const alpha = 0.25 + (z2 + 1) * 0.37;

        ctx.fillStyle = i % 7 === 0
          ? `rgba(251, 146, 60, ${alpha})`
          : `rgba(62, 242, 168, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawOrb);
    }
    requestAnimationFrame(drawOrb);
  }

  /* ------------------------------------------------------------------------
     10. Old-ORGN Spark Canvas (#spark-canvas)
     ------------------------------------------------------------------------ */
  const sparkCanvas = document.getElementById('spark-canvas');
  if (sparkCanvas) {
    const sCtx = sparkCanvas.getContext('2d');
    const sparks = Array.from({ length: 36 }, () => ({
      x: Math.random(), y: Math.random(),
      vy: -0.0004 - Math.random() * 0.0007,
      r: 1 + Math.random() * 1.4,
      mint: Math.random() > 0.25,
    }));

    function drawSparks() {
      const w = sparkCanvas.clientWidth;
      const h = sparkCanvas.clientHeight;
      if (sparkCanvas.width !== w) { sparkCanvas.width = w; sparkCanvas.height = h; }
      sCtx.clearRect(0, 0, w, h);

      sparks.forEach((s) => {
        s.y += s.vy;
        if (s.y < 0) { s.y = 1; s.x = Math.random(); }
        sCtx.fillStyle = s.mint ? 'rgba(62, 242, 168, 0.35)' : 'rgba(251, 146, 60, 0.3)';
        sCtx.beginPath();
        sCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        sCtx.fill();
      });
      requestAnimationFrame(drawSparks);
    }
    requestAnimationFrame(drawSparks);
  }
})();
