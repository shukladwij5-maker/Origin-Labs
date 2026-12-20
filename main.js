/* ==========================================================================
   ORGN // OS — Interactive Runtime, 3D Sphere Orb & Autonomous Agent Tour
   ========================================================================== */

(() => {
  const scrollBar = document.querySelector('.scroll-progress');
  const orbModeReadout = document.getElementById('orb-mode-readout');
  const orbWattReadout = document.getElementById('orb-watt-readout');
  const notchShell = document.getElementById('notch-shell');

  /* Liquid Glass dynamic specular sheen tracking */
  notchShell?.addEventListener('pointermove', (e) => {
    const r = notchShell.getBoundingClientRect();
    notchShell.style.setProperty('--glass-x', `${e.clientX - r.left}px`);
    notchShell.style.setProperty('--glass-y', `${e.clientY - r.top}px`);
  }, { passive: true });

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
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     3. OS Window Tabs (Kindling / Apostrophe / Origin-Theta / Fat Tummy)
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
     4. Kindling Platform & Kindling Fire + 3D Sphere Coupling
     ------------------------------------------------------------------------ */
  const kindlingModes = {
    platform: {
      summary: 'Building the intelligence that powers useful AI applications.',
      focus: 'Capable, efficient & reliable AI',
      note: 'Designed to power real applications without unnecessary bloat.',
      signal: 'High-signal · Low generic filler',
      density: 0.72, speed: 0.9,
      orbReadout: 'INTELLIGENCE PLATFORM', watt: 'CAPABLE · RELIABLE'
    },
    fire: {
      summary: 'Kindling Fire — ORGN’s frontier flagship model.',
      focus: 'Frontier capability & reliable reasoning',
      note: 'Flagship intelligence engineered for depth with reduced generic or low-quality output.',
      signal: 'Frontier flagship · High-signal output',
      density: 0.92, speed: 1.25,
      orbReadout: 'KINDLING FIRE · FLAGSHIP', watt: 'FRONTIER INTELLIGENCE'
    },
    efficient: {
      summary: 'More capability with a lighter footprint.',
      focus: 'Sustainable, lean inference',
      note: 'Built to run thoughtfully across everyday and specialized hardware.',
      signal: 'Less waste · Practical speed',
      density: 0.45, speed: 1.1,
      orbReadout: 'LEAN ARCHITECTURE', watt: 'EFFICIENT BY DESIGN'
    },
  };

  let activeOrbState = kindlingModes.platform;

  function setKindlingMode(key) {
    const cfg = kindlingModes[key] || kindlingModes.platform;
    activeOrbState = cfg;
    document.querySelectorAll('.quant-btn[data-kmode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.kmode === key);
    });
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('k-summary', cfg.summary);
    setText('k-focus', cfg.focus);
    setText('k-note', cfg.note);
    setText('k-signal', cfg.signal);
    if (orbModeReadout) orbModeReadout.textContent = cfg.orbReadout;
    if (orbWattReadout) orbWattReadout.textContent = cfg.watt;
  }

  document.querySelectorAll('.quant-btn[data-kmode]').forEach((btn) => {
    btn.addEventListener('click', () => setKindlingMode(btn.dataset.kmode));
  });

  /* ------------------------------------------------------------------------
     5. Apostrophe Business Automation Workflows
     ------------------------------------------------------------------------ */
  const apostropheFlows = {
    ops: {
      badge: 'LESS MANUAL EFFORT',
      steps: [
        'Capture repetitive operational tasks',
        'Route through structured AI workflow logic',
        'Streamline handoffs across team tools',
        'Deliver clean, reviewable outcomes',
      ],
    },
    intel: {
      badge: 'BUSINESS INTELLIGENCE',
      steps: [
        'Gather scattered operational signals',
        'Surface clear patterns & bottlenecks',
        'Draft actionable summaries automatically',
        'Keep teams aligned with less busywork',
      ],
    },
    complex: {
      badge: 'COMPLEX WORKFLOWS',
      steps: [
        'Break multi-step processes into clear stages',
        'Use AI to handle edge cases & routing',
        'Verify outputs against business rules',
        'Complete end-to-end work more efficiently',
      ],
    },
  };

  function setApostropheFlow(key) {
    const data = apostropheFlows[key] || apostropheFlows.ops;
    document.querySelectorAll('.theta-prompt-btn[data-ap]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.ap === key);
    });
    const badgeEl = document.getElementById('ap-badge');
    const stepsEl = document.getElementById('ap-steps');
    if (badgeEl) badgeEl.textContent = data.badge;
    if (stepsEl) {
      stepsEl.innerHTML = data.steps
        .map((s, idx) => `<li class="done"><span>0${idx + 1}</span> ${s}</li>`)
        .join('');
    }
  }

  document.querySelectorAll('.theta-prompt-btn[data-ap]').forEach((btn) => {
    btn.addEventListener('click', () => setApostropheFlow(btn.dataset.ap));
  });

  /* ------------------------------------------------------------------------
     6. Origin-Theta Local Compiler Prompts
     ------------------------------------------------------------------------ */
  const thetaIdeas = {
    invoice: {
      time: 'LOCAL-FIRST · ZERO CLOUD LOCK-IN',
      steps: [
        'Parse intent & local schema',
        'Bind on-device extraction kernel',
        'Generate zero-overhead UI bundle',
        'Ready locally on your machine',
      ],
    },
    notes: {
      time: 'OFFLINE-READY · PRIVATE',
      steps: [
        'Index local Markdown & document vault',
        'Build on-device graph connections',
        'Mount instant spatial workspace',
        'Runs privately without cloud setup',
      ],
    },
    crm: {
      time: 'LOCAL STORE · YOUR DATA',
      steps: [
        'Create single-file encrypted local store',
        'Wire keyboard-first pipeline & follow-ups',
        'Skip SaaS bloat and boilerplate setup',
        'Ready for daily use on your machine',
      ],
    },
  };

  function setThetaIdea(key) {
    const data = thetaIdeas[key] || thetaIdeas.invoice;
    document.querySelectorAll('.theta-prompt-btn[data-idea]').forEach((b) => {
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

  document.querySelectorAll('.theta-prompt-btn[data-idea]').forEach((btn) => {
    btn.addEventListener('click', () => setThetaIdea(btn.dataset.idea));
  });

  /* ------------------------------------------------------------------------
     7. Fat Tummy Live Interactive Shell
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
      appendShell('<span class="dim">commands: install | tune | kindling | apostrophe | clear</span>');
    } else if (cmd === 'install') {
      appendShell('<span class="mint">✓ fattummy ready (CPU + accelerator backends)</span>');
    } else if (cmd === 'tune') {
      appendShell('<span class="mint">✓ fine-tuning complete → your model, your machine</span>');
    } else if (cmd === 'kindling') {
      appendShell('<span class="orange">→ Kindling Fire active: frontier flagship model, high-signal reasoning</span>');
    } else if (cmd === 'apostrophe') {
      appendShell('<span class="blue">→ Apostrophe workflow engine: streamlining repetitive business ops</span>');
    } else {
      appendShell(`<span class="dim">unknown command '${cmd}'. try 'help', 'kindling', or 'tune'.</span>`);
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
     8. Autonomous ORGN Agent Cursor Tour (Full-Site Choreography)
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
    const rawX = rect.left + rect.width * 0.5;
    const x = Math.min(Math.max(12, rawX), Math.max(12, window.innerWidth - 150));
    const y = Math.min(Math.max(12, rect.top + rect.height * 0.5), window.innerHeight - 40);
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
      // Act 1: Hero & 3D Kindling Orb
      const orbEl = document.getElementById('orb-canvas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      await wait(500);
      if (tourCancelled) return;
      moveCursorTo(orbEl, 'KINDLING ORB');
      pointerOffset = { x: 0.45, y: -0.25 };
      await wait(1000);
      pointerOffset = { x: 0, y: 0 };

      // Act 2: Kindling & Kindling Fire
      const stage = document.getElementById('os-stage');
      stage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(800);
      if (tourCancelled) return;

      switchApp('kindling');
      await agentClick(document.querySelector('.quant-btn[data-kmode="fire"]'), 'KINDLING FIRE');
      setKindlingMode('fire');
      await wait(1000);
      if (tourCancelled) return;

      // Act 3: Apostrophe Business Automation
      await agentClick(document.querySelector('.os-tab[data-app="apostrophe"]'), 'APOSTROPHE');
      switchApp('apostrophe');
      await wait(450);
      await agentClick(document.querySelector('.theta-prompt-btn[data-ap="complex"]'), 'AUTOMATING OPS');
      setApostropheFlow('complex');
      await wait(1000);
      if (tourCancelled) return;

      // Act 4: Origin-Theta Local Builder
      await agentClick(document.querySelector('.os-tab[data-app="theta"]'), 'ORIGIN–THETA');
      switchApp('theta');
      await wait(400);
      await agentClick(document.querySelector('.theta-prompt-btn[data-idea="notes"]'), 'LOCAL BUILD');
      setThetaIdea('notes');
      await wait(900);
      if (tourCancelled) return;

      // Act 5: Fat Tummy Live Shell
      await agentClick(document.querySelector('.os-tab[data-app="fattummy"]'), 'FATTUMMY.SH');
      switchApp('fattummy');
      await wait(450);
      moveCursorTo(shellInput, 'TYPING SHELL');
      await wait(550);
      await agentType(shellInput, 'kindling');
      if (tourCancelled) return;
      runShellCommand('kindling');
      shellInput.value = '';
      await wait(850);
      if (tourCancelled) return;

      await agentType(shellInput, 'tune');
      if (tourCancelled) return;
      runShellCommand('tune');
      shellInput.value = '';
      await wait(900);
      if (tourCancelled) return;

      // Act 6: Our Approach, Who We Are & Open Door
      document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await wait(850);
      for (const card of document.querySelectorAll('.principle-card')) {
        if (tourCancelled) return;
        await agentClick(card, 'OUR APPROACH');
        await wait(350);
      }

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
     9. Command Palette (⌘K)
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
     10. 3D Fibonacci Sphere-Ring Orb (#orb-canvas)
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
      if (!w || !h) {
        requestAnimationFrame(drawOrb);
        return;
      }
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (orbCanvas.width !== targetW || orbCanvas.height !== targetH) {
        orbCanvas.width = targetW;
        orbCanvas.height = targetH;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);
      angle += 0.008 * activeOrbState.speed;

      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.31;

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
     11. Old-ORGN Spark Canvas (#spark-canvas)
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
      if (sparkCanvas.width !== w || sparkCanvas.height !== h) {
        sparkCanvas.width = w;
        sparkCanvas.height = h;
      }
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
