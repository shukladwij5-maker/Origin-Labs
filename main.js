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
     7. Fat Tummy Live Interactive Shell (In-Browser POSIX + ORGN Runtime)
     ------------------------------------------------------------------------ */
  const shellOutput = document.getElementById('shell-output');
  const shellForm = document.getElementById('shell-form');
  const shellInput = document.getElementById('shell-input');
  const shellPromptEl = document.getElementById('shell-prompt');
  const liveShellEl = document.querySelector('.live-shell');

  const escHtml = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const env = {
    USER: 'orgn',
    HOME: '/home/orgn',
    PWD: '/home/orgn',
    OLDPWD: '/home/orgn',
    SHELL: '/bin/fattummy-sh',
    PATH: '/usr/local/bin:/usr/bin:/bin',
    TERM: 'xterm-256color',
  };

  const installedPkgs = new Set(['fattummy==0.4.2', 'numpy==1.26.4', 'safetensors==0.4.3']);
  const cmdHistory = [];
  let historyIdx = -1;
  const bootTime = Date.now();

  const vfs = {
    '/': { type: 'dir', children: ['home', 'etc', 'tmp', 'usr'] },
    '/home': { type: 'dir', children: ['orgn'] },
    '/home/orgn': {
      type: 'dir',
      children: ['README.md', 'build.py', 'requirements.txt', 'kindling', 'apostrophe', 'theta'],
    },
    '/home/orgn/README.md': {
      type: 'file',
      content: [
        '# ORGN Labs // Local-First Workspace',
        '',
        'What if better took less?',
        '- Kindling: capable, efficient AI models (Kindling Fire flagship)',
        '- Apostrophe: business automation & workflow intelligence',
        '- Origin-Theta: local-first product builder',
        '- Fat Tummy: open-source model tooling (CPU + accelerator)',
      ].join('\n'),
    },
    '/home/orgn/build.py': {
      type: 'file',
      content: [
        'import fattummy as ft',
        '',
        'def main():',
        '    cfg = ft.load_config("kindling/config.json")',
        '    model = ft.Model.from_local(cfg["model"], device="auto")',
        '    print(f"→ {model.name} ready locally ({model.backend})")',
        '',
        'if __name__ == "__main__":',
        '    main()',
      ].join('\n'),
    },
    '/home/orgn/requirements.txt': {
      type: 'file',
      content: 'fattummy>=0.4.2\nnumpy>=1.26.0\nsafetensors>=0.4.0\n',
    },
    '/home/orgn/kindling': { type: 'dir', children: ['config.json', 'fire.model'] },
    '/home/orgn/kindling/config.json': {
      type: 'file',
      content: '{\n  "model": "kindling-fire",\n  "quant": "q4_k_m",\n  "local_only": true\n}\n',
    },
    '/home/orgn/kindling/fire.model': {
      type: 'file',
      content: 'KINDLING-FIRE-WEIGHTS v1.0 [efficient-reasoning-kernel]\n',
    },
    '/home/orgn/apostrophe': { type: 'dir', children: ['workflows.yaml'] },
    '/home/orgn/apostrophe/workflows.yaml': {
      type: 'file',
      content: 'pipelines:\n  - name: ops-routing\n    mode: automated\n  - name: biz-intel\n    signal: high\n',
    },
    '/home/orgn/theta': { type: 'dir', children: ['schema.json'] },
    '/home/orgn/theta/schema.json': {
      type: 'file',
      content: '{\n  "runtime": "origin-theta",\n  "cloud_lock_in": false\n}\n',
    },
    '/etc': { type: 'dir', children: ['os-release', 'hostname'] },
    '/etc/os-release': {
      type: 'file',
      content: 'NAME="ORGN // OS"\nVERSION="2026.1"\nID=orgn\nPRETTY_NAME="ORGN // OS (Local-First)"\n',
    },
    '/etc/hostname': { type: 'file', content: 'orgn-local\n' },
    '/tmp': { type: 'dir', children: [] },
    '/usr': { type: 'dir', children: ['bin'] },
    '/usr/bin': { type: 'dir', children: [] },
  };

  function resolvePath(rawPath, base = env.PWD) {
    let p = rawPath || env.HOME;
    if (p === '~') p = env.HOME;
    else if (p.startsWith('~/')) p = `${env.HOME}/${p.slice(2)}`;
    if (!p.startsWith('/')) p = `${base}/${p}`;
    const parts = [];
    for (const seg of p.split('/')) {
      if (!seg || seg === '.') continue;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    }
    return `/${parts.join('/')}`;
  }

  function parentAndName(absPath) {
    const idx = absPath.lastIndexOf('/');
    return [idx <= 0 ? '/' : absPath.slice(0, idx), absPath.slice(idx + 1)];
  }

  function writeFileVfs(absPath, content, append = false) {
    const [parent, name] = parentAndName(absPath);
    const parentNode = vfs[parent];
    if (!parentNode || parentNode.type !== 'dir') return `No such directory: ${parent}`;
    if (vfs[absPath]?.type === 'dir') return `Is a directory: ${absPath}`;
    if (!vfs[absPath]) {
      parentNode.children.push(name);
      vfs[absPath] = { type: 'file', content: '' };
    }
    vfs[absPath].content = append ? vfs[absPath].content + content : content;
    return null;
  }

  function formatPrompt(pwd = env.PWD) {
    const shortPwd = pwd === env.HOME ? '~' : pwd.startsWith(`${env.HOME}/`) ? `~${pwd.slice(env.HOME.length)}` : pwd;
    return `${env.USER}@orgn-local:${shortPwd}$`;
  }

  function syncPrompt() {
    if (shellPromptEl) shellPromptEl.textContent = formatPrompt();
  }

  function appendShell(htmlStr) {
    if (!shellOutput) return;
    const div = document.createElement('div');
    div.innerHTML = htmlStr;
    shellOutput.appendChild(div);
    shellOutput.scrollTop = shellOutput.scrollHeight;
  }

  function appendText(text, cls = '') {
    if (!text) return;
    const escaped = escHtml(text);
    appendShell(cls ? `<pre class="${cls}">${escaped}</pre>` : `<pre>${escaped}</pre>`);
  }

  function expandVars(str) {
    return str.replace(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g, (_, a, b) => env[a || b] ?? '');
  }

  function tokenize(input) {
    const tokens = [];
    let cur = '';
    let hasToken = false;
    let i = 0;
    while (i < input.length) {
      const ch = input[i];
      if (/\s/.test(ch)) {
        if (hasToken) { tokens.push({ type: 'word', val: cur }); cur = ''; hasToken = false; }
        i++;
      } else if (ch === '|' || ch === ';' || ch === '&' || ch === '>') {
        if (hasToken) { tokens.push({ type: 'word', val: cur }); cur = ''; hasToken = false; }
        const two = input.slice(i, i + 2);
        if (two === '&&' || two === '||' || two === '>>') {
          tokens.push({ type: 'op', val: two });
          i += 2;
        } else {
          tokens.push({ type: 'op', val: ch });
          i++;
        }
      } else if (ch === "'") {
        hasToken = true;
        i++;
        while (i < input.length && input[i] !== "'") cur += input[i++];
        i++;
      } else if (ch === '"') {
        hasToken = true;
        i++;
        let buf = '';
        while (i < input.length && input[i] !== '"') {
          if (input[i] === '\\' && i + 1 < input.length) { buf += input[i + 1]; i += 2; }
          else buf += input[i++];
        }
        cur += expandVars(buf);
        i++;
      } else if (ch === '\\' && i + 1 < input.length) {
        hasToken = true;
        cur += input[i + 1];
        i += 2;
      } else {
        hasToken = true;
        if (ch === '$') {
          const rest = input.slice(i);
          const m = rest.match(/^\$\{([A-Za-z_][A-Za-z0-9_]*)\}|^\$([A-Za-z_][A-Za-z0-9_]*)/);
          if (m) {
            cur += env[m[1] || m[2]] ?? '';
            i += m[0].length;
            continue;
          }
        }
        cur += ch;
        i++;
      }
    }
    if (hasToken) tokens.push({ type: 'word', val: cur });
    return tokens;
  }

  function ok(out = '', html = '') { return { out, err: '', code: 0, html }; }
  function fail(err, code = 1) { return { out: '', err, code }; }

  const commands = {
    help() {
      return ok([
        'ORGN // Fat Tummy Shell — supported commands:',
        '  Files & Nav : ls [-la], cd, pwd, tree, find, mkdir [-p], touch, rm [-rf], cp, mv',
        '  Text & Pipes: cat, head, tail, echo, grep [-inv], wc [-lwc], sort, uniq  (|, >, >>, &&, ;)',
        '  System      : whoami, id, hostname, uname [-a], date, uptime, env, export, which, history, clear',
        '  Dev & Tools : python [build.py | -c ...], pip [install|list], node -e "...", git [status|log|ls-files], curl <url>',
        '  ORGN Suite  : fattummy, install, tune, kindling [platform|fire|efficient], apostrophe, theta, crt, tour',
      ].join('\n'));
    },
    man(args) {
      if (!args[0]) return fail('What manual page do you want?');
      return ok(`${args[0]}(1) — ORGN // OS built-in. Run 'help' for full command summary.`);
    },
    clear() {
      if (shellOutput) shellOutput.innerHTML = '';
      return { out: '', err: '', code: 0, cleared: true };
    },
    pwd: () => ok(env.PWD),
    whoami: () => ok(env.USER),
    id: () => ok(`uid=1000(${env.USER}) gid=1000(${env.USER}) groups=1000(${env.USER}),orgn-labs`),
    hostname: () => ok('orgn-local'),
    uname(args) {
      return ok(args.includes('-a') ? 'ORGN-OS orgn-local 6.8.0-orgn #1 SMP local-first x86_64 GNU/Linux' : 'ORGN-OS');
    },
    date: () => ok(new Date().toString()),
    uptime() {
      const secs = Math.floor((Date.now() - bootTime) / 1000);
      const mins = Math.floor(secs / 60);
      return ok(`up ${mins}m ${secs % 60}s, 1 user, load average: 0.08, 0.04, 0.01 (lean mode)`);
    },
    history: () => ok(cmdHistory.map((c, idx) => `  ${String(idx + 1).padStart(3)}  ${c}`).join('\n')),
    env: () => ok(Object.entries(env).map(([k, v]) => `${k}=${v}`).join('\n')),
    export(args) {
      if (!args.length) return commands.env();
      for (const a of args) {
        const eq = a.indexOf('=');
        if (eq > 0) env[a.slice(0, eq)] = a.slice(eq + 1);
      }
      syncPrompt();
      return ok();
    },
    unset(args) {
      args.forEach((k) => delete env[k]);
      return ok();
    },
    which(args) {
      if (!args[0]) return fail('which: missing operand');
      return commands[args[0]] ? ok(`/usr/bin/${args[0]}`) : fail(`${args[0]} not found`);
    },
    echo(args) {
      const noNl = args[0] === '-n';
      const txt = (noNl ? args.slice(1) : args).join(' ');
      return ok(txt);
    },
    cd(args) {
      const target = args[0] === '-' ? env.OLDPWD : resolvePath(args[0] || env.HOME);
      const node = vfs[target];
      if (!node) return fail(`cd: ${args[0] || '~'}: No such file or directory`);
      if (node.type !== 'dir') return fail(`cd: ${args[0]}: Not a directory`);
      env.OLDPWD = env.PWD;
      env.PWD = target;
      syncPrompt();
      return ok();
    },
    ls(args) {
      const flags = args.filter((a) => a.startsWith('-')).join('');
      const showAll = flags.includes('a');
      const longFmt = flags.includes('l');
      const targets = args.filter((a) => !a.startsWith('-'));
      const targetPath = resolvePath(targets[0] || env.PWD);
      const node = vfs[targetPath];
      if (!node) return fail(`ls: cannot access '${targets[0]}': No such file or directory`);
      if (node.type === 'file') {
        const name = targetPath.split('/').pop();
        return ok(longFmt ? `-rw-r--r--  1 ${env.USER}  ${String(node.content.length).padStart(5)}  ${name}` : name);
      }
      let items = [...node.children].sort();
      if (showAll) items = ['.', '..', ...items];
      if (!longFmt) return ok(items.join('  '));
      return ok(items.map((name) => {
        if (name === '.' || name === '..') return `drwxr-xr-x  2 ${env.USER}     40  ${name}/`;
        const child = vfs[targetPath === '/' ? `/${name}` : `${targetPath}/${name}`];
        if (child?.type === 'dir') return `drwxr-xr-x  2 ${env.USER}     40  ${name}/`;
        const sz = child?.content.length ?? 0;
        return `-rw-r--r--  1 ${env.USER}  ${String(sz).padStart(5)}  ${name}`;
      }).join('\n'));
    },
    tree(args) {
      const root = resolvePath(args[0] || env.PWD);
      if (!vfs[root]) return fail(`tree: '${args[0]}': No such directory`);
      const lines = [args[0] || '.'];
      function walk(dir, prefix) {
        const children = [...(vfs[dir]?.children || [])].sort();
        children.forEach((name, idx) => {
          const last = idx === children.length - 1;
          const childPath = dir === '/' ? `/${name}` : `${dir}/${name}`;
          const isDir = vfs[childPath]?.type === 'dir';
          lines.push(`${prefix}${last ? '└── ' : '├── '}${name}${isDir ? '/' : ''}`);
          if (isDir) walk(childPath, `${prefix}${last ? '    ' : '│   '}`);
        });
      }
      if (vfs[root].type === 'dir') walk(root, '');
      return ok(lines.join('\n'));
    },
    find(args) {
      const rootArg = args[0] && !args[0].startsWith('-') ? args[0] : '.';
      const root = resolvePath(rootArg);
      const nameIdx = args.indexOf('-name');
      const pattern = nameIdx >= 0 ? args[nameIdx + 1] : null;
      const rx = pattern ? new RegExp(`^${pattern.replace(/\./g, '\\.').replace(/\*/g, '.*')}$`) : null;
      if (!vfs[root]) return fail(`find: '${rootArg}': No such file or directory`);
      const hits = [];
      for (const p of Object.keys(vfs).sort()) {
        if (p === root || p.startsWith(root === '/' ? '/' : `${root}/`)) {
          const base = p.split('/').pop() || '/';
          if (!rx || rx.test(base)) hits.push(p);
        }
      }
      return ok(hits.join('\n'));
    },
    cat(args, stdin) {
      if (!args.length) return ok(stdin || '');
      const parts = [];
      for (const a of args) {
        const p = resolvePath(a);
        const node = vfs[p];
        if (!node) return fail(`cat: ${a}: No such file or directory`);
        if (node.type === 'dir') return fail(`cat: ${a}: Is a directory`);
        parts.push(node.content.replace(/\n$/, ''));
      }
      return ok(parts.join('\n'));
    },
    head(args, stdin) {
      let n = 10;
      const files = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) { n = parseInt(args[++i], 10) || 10; }
        else files.push(args[i]);
      }
      const res = files.length ? commands.cat(files) : ok(stdin || '');
      if (res.code !== 0) return res;
      return ok(res.out.split('\n').slice(0, n).join('\n'));
    },
    tail(args, stdin) {
      let n = 10;
      const files = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) { n = parseInt(args[++i], 10) || 10; }
        else files.push(args[i]);
      }
      const res = files.length ? commands.cat(files) : ok(stdin || '');
      if (res.code !== 0) return res;
      return ok(res.out.split('\n').slice(-n).join('\n'));
    },
    mkdir(args) {
      const recursive = args.includes('-p');
      const dirs = args.filter((a) => !a.startsWith('-'));
      if (!dirs.length) return fail('mkdir: missing operand');
      for (const d of dirs) {
        const abs = resolvePath(d);
        if (vfs[abs]) {
          if (!recursive) return fail(`mkdir: cannot create directory '${d}': File exists`);
          continue;
        }
        const segs = abs.split('/').filter(Boolean);
        let cur = '';
        for (let i = 0; i < segs.length; i++) {
          const next = `${cur}/${segs[i]}`;
          if (!vfs[next]) {
            if (!recursive && i < segs.length - 1) return fail(`mkdir: cannot create directory '${d}': No such file or directory`);
            const parent = cur || '/';
            vfs[parent].children.push(segs[i]);
            vfs[next] = { type: 'dir', children: [] };
          }
          cur = next;
        }
      }
      return ok();
    },
    touch(args) {
      if (!args.length) return fail('touch: missing file operand');
      for (const f of args) {
        const abs = resolvePath(f);
        if (!vfs[abs]) {
          const err = writeFileVfs(abs, '', false);
          if (err) return fail(`touch: ${err}`);
        }
      }
      return ok();
    },
    rm(args) {
      const recursive = args.some((a) => a.startsWith('-') && (a.includes('r') || a.includes('R')));
      const force = args.some((a) => a.startsWith('-') && a.includes('f'));
      const targets = args.filter((a) => !a.startsWith('-'));
      if (!targets.length) return fail('rm: missing operand');
      for (const t of targets) {
        const abs = resolvePath(t);
        if (abs === '/') return fail("rm: refusing to remove '/'");
        const node = vfs[abs];
        if (!node) {
          if (!force) return fail(`rm: cannot remove '${t}': No such file or directory`);
          continue;
        }
        if (node.type === 'dir' && !recursive) return fail(`rm: cannot remove '${t}': Is a directory`);
        const [parent, name] = parentAndName(abs);
        if (vfs[parent]) vfs[parent].children = vfs[parent].children.filter((c) => c !== name);
        for (const k of Object.keys(vfs)) {
          if (k === abs || k.startsWith(`${abs}/`)) delete vfs[k];
        }
      }
      return ok();
    },
    cp(args) {
      const files = args.filter((a) => !a.startsWith('-'));
      if (files.length < 2) return fail('cp: missing destination file operand');
      const src = resolvePath(files[0]);
      if (!vfs[src]) return fail(`cp: cannot stat '${files[0]}': No such file or directory`);
      if (vfs[src].type === 'dir') return fail(`cp: -r not supported for directories yet`);
      let dst = resolvePath(files[1]);
      if (vfs[dst]?.type === 'dir') dst = `${dst === '/' ? '' : dst}/${src.split('/').pop()}`;
      const err = writeFileVfs(dst, vfs[src].content, false);
      return err ? fail(`cp: ${err}`) : ok();
    },
    mv(args) {
      const files = args.filter((a) => !a.startsWith('-'));
      if (files.length < 2) return fail('mv: missing destination file operand');
      const cpRes = commands.cp(files);
      if (cpRes.code !== 0) return cpRes;
      return commands.rm([files[0]]);
    },
    grep(args, stdin) {
      const flags = args.filter((a) => a.startsWith('-')).join('');
      const rest = args.filter((a) => !a.startsWith('-'));
      if (!rest.length) return fail('grep: missing pattern');
      const pattern = rest[0];
      const files = rest.slice(1);
      const rx = new RegExp(pattern, flags.includes('i') ? 'i' : '');
      const invert = flags.includes('v');
      const showNum = flags.includes('n');
      const inputRes = files.length ? commands.cat(files) : ok(stdin || '');
      if (inputRes.code !== 0) return inputRes;
      const lines = inputRes.out.split('\n');
      const matched = [];
      lines.forEach((line, idx) => {
        const hit = rx.test(line);
        if (invert ? !hit : hit) matched.push(showNum ? `${idx + 1}:${line}` : line);
      });
      return matched.length ? ok(matched.join('\n')) : { out: '', err: '', code: 1 };
    },
    wc(args, stdin) {
      const flags = args.filter((a) => a.startsWith('-')).join('');
      const files = args.filter((a) => !a.startsWith('-'));
      const res = files.length ? commands.cat(files) : ok(stdin || '');
      if (res.code !== 0) return res;
      const txt = res.out;
      const lines = txt ? txt.split('\n').length : 0;
      const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      const chars = txt.length;
      if (flags === 'l') return ok(String(lines));
      if (flags === 'w') return ok(String(words));
      if (flags === 'c') return ok(String(chars));
      return ok(`  ${lines}  ${words}  ${chars}${files[0] ? ` ${files[0]}` : ''}`);
    },
    sort(args, stdin) {
      const rev = args.includes('-r');
      const files = args.filter((a) => !a.startsWith('-'));
      const res = files.length ? commands.cat(files) : ok(stdin || '');
      if (res.code !== 0) return res;
      const lines = res.out.split('\n').sort();
      if (rev) lines.reverse();
      return ok(lines.join('\n'));
    },
    uniq(args, stdin) {
      const files = args.filter((a) => !a.startsWith('-'));
      const res = files.length ? commands.cat(files) : ok(stdin || '');
      if (res.code !== 0) return res;
      const out = [];
      for (const line of res.out.split('\n')) {
        if (out[out.length - 1] !== line) out.push(line);
      }
      return ok(out.join('\n'));
    },
    pip(args) {
      if (args[0] === 'list') return ok([...installedPkgs].sort().join('\n'));
      if (args[0] === 'install' && args[1]) {
        const pkg = args[1];
        installedPkgs.add(pkg.includes('==') ? pkg : `${pkg}==latest`);
        return ok('', `<span class="mint">✓ installed ${escHtml(pkg)} (local-first · CPU + accelerator ready)</span>`);
      }
      return ok('usage: pip install <package> | pip list');
    },
    python(args) {
      if (args[0] === '--version' || args[0] === '-V') return ok('Python 3.12.4 (ORGN Local Runtime)');
      if (args[0] === '-c' && args[1]) {
        const code = args.slice(1).join(' ');
        const m = code.match(/^print\((['"])(.*)\1\)$/);
        if (m) return ok(m[2]);
        try {
          if (/^[0-9+\-*/().\s%]+$/.test(code)) return ok(String(Function(`"use strict"; return (${code})`)()));
        } catch {}
        return ok(`[python] executed: ${code}`);
      }
      if (!args[0]) return fail('python: specify a script (e.g. python build.py) or -c "expr"');
      const abs = resolvePath(args[0]);
      if (!vfs[abs] || vfs[abs].type !== 'file') return fail(`python: can't open file '${args[0]}': No such file or directory`);
      if (abs.endsWith('/build.py')) {
        return ok('', '<span class="blue">→ kindling-fire ready locally (CPU + accelerator)</span>');
      }
      return ok(`✓ executed ${args[0]}`);
    },
    node(args) {
      if (args[0] === '-v' || args[0] === '--version') return ok('v22.4.0 (Browser V8)');
      if (args[0] === '-e' && args[1]) {
        const code = args.slice(1).join(' ');
        try {
          const res = Function(`"use strict"; return (${code})`)();
          return ok(res === undefined ? '' : typeof res === 'object' ? JSON.stringify(res, null, 2) : String(res));
        } catch (err) {
          return fail(`SyntaxError/Error: ${err.message}`);
        }
      }
      return fail('usage: node -e "<js expression>" | node -v');
    },
    git(args) {
      const sub = args[0];
      if (sub === 'status') {
        return ok('On branch main\nYour branch is up to date with \'origin/main\'.\n\nnothing to commit, working tree clean');
      }
      if (sub === 'branch') return ok('* main');
      if (sub === 'log') {
        return ok('commit 8f42c1a (HEAD -> main)\nAuthor: ORGN Labs <hello@orgn.in>\nDate:   2026-12-21\n\n    feat: local-first Kindling Fire & Fat Tummy runtime');
      }
      if (sub === 'ls-files') {
        return ok(Object.keys(vfs).filter((k) => k.startsWith('/home/orgn/') && vfs[k].type === 'file').map((k) => k.replace('/home/orgn/', '')).join('\n'));
      }
      return ok('git: supported subcommands: status, branch, log, ls-files');
    },
    async curl(args) {
      const url = args.find((a) => !a.startsWith('-'));
      if (!url) return fail('curl: try \'curl https://api.github.com/zen\'');
      try {
        const res = await fetch(url);
        const text = await res.text();
        return ok(text.slice(0, 800) + (text.length > 800 ? '\n...(truncated)' : ''));
      } catch (e) {
        return fail(`curl: network/CORS blocked for ${url} (${e.message})`);
      }
    },
    fattummy(args) {
      if (args.includes('--version') || args.includes('-v')) return ok('fattummy 0.4.2 (CPU + CUDA/Metal/Vulkan)');
      return ok('Fat Tummy v0.4.2 — build, use, and fine-tune models locally.\nTry: install | tune | pip list | python build.py');
    },
    install: () => commands.pip(['install', 'fattummy']),
    tune: () => ok('', '<span class="mint">✓ fine-tuning complete (4 steps · 1.8GB RAM) → your model, your machine</span>'),
    kindling(args) {
      const mode = ['platform', 'fire', 'efficient'].includes(args[0]) ? args[0] : 'fire';
      setKindlingMode(mode);
      return ok('', `<span class="orange">→ Kindling [${mode}] active: ${kindlingModes[mode].summary}</span>`);
    },
    apostrophe(args) {
      const flow = ['ops', 'intel', 'complex'].includes(args[0]) ? args[0] : 'ops';
      setApostropheFlow(flow);
      return ok('', `<span class="blue">→ Apostrophe [${flow}] workflow active</span>`);
    },
    theta(args) {
      const idea = ['invoice', 'notes', 'crm'].includes(args[0]) ? args[0] : 'invoice';
      setThetaIdea(idea);
      return ok('', `<span class="mint">→ Origin-Theta [${idea}] pipeline loaded</span>`);
    },
    crt(args) {
      const want = args[0];
      const on = want === 'on' ? true : want === 'off' ? false : !document.body.classList.contains('crt-on');
      document.body.classList.toggle('crt-on', on);
      crtBtn?.classList.toggle('is-on', on);
      return ok(`CRT scanlines ${on ? 'enabled' : 'disabled'}`);
    },
    tour() {
      startAgentTour();
      return ok('Starting ORGN Agent Tour...');
    },
  };
  commands.python3 = commands.python;
  commands.js = commands.node;

  async function execPipeline(tokens, stdin = '') {
    const stages = [];
    let cur = [];
    for (const tok of tokens) {
      if (tok.type === 'op' && tok.val === '|') {
        stages.push(cur);
        cur = [];
      } else {
        cur.push(tok);
      }
    }
    stages.push(cur);

    let data = stdin;
    let lastRes = ok();
    for (let i = 0; i < stages.length; i++) {
      let redir = null;
      const words = [];
      const stage = stages[i];
      for (let j = 0; j < stage.length; j++) {
        if (stage[j].type === 'op' && (stage[j].val === '>' || stage[j].val === '>>')) {
          redir = { append: stage[j].val === '>>', file: stage[j + 1]?.val };
          j++;
        } else {
          words.push(stage[j].val);
        }
      }
      if (!words.length) continue;
      const [cmdName, ...args] = words;
      const fn = commands[cmdName];
      if (!fn) {
        lastRes = fail(`${cmdName}: command not found (try 'help')`, 127);
        break;
      }
      lastRes = await fn(args, data);
      if (lastRes.err) break;
      if (redir?.file) {
        const err = writeFileVfs(resolvePath(redir.file), lastRes.out ? `${lastRes.out}\n` : '', redir.append);
        if (err) { lastRes = fail(err); break; }
        lastRes = ok();
      }
      data = lastRes.out || '';
    }
    return lastRes;
  }

  async function runShellCommand(raw, recordHistory = true) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (recordHistory && cmdHistory[cmdHistory.length - 1] !== trimmed) {
      cmdHistory.push(trimmed);
    }
    historyIdx = cmdHistory.length;

    appendShell(`<span class="mint">${escHtml(formatPrompt())}</span> ${escHtml(trimmed)}`);
    const tokens = tokenize(trimmed);
    if (!tokens.length) return;

    // Split by ;, &&, ||
    const groups = [];
    let cur = [];
    let nextOp = ';';
    for (const tok of tokens) {
      if (tok.type === 'op' && (tok.val === ';' || tok.val === '&&' || tok.val === '||')) {
        groups.push({ op: nextOp, tokens: cur });
        nextOp = tok.val;
        cur = [];
      } else {
        cur.push(tok);
      }
    }
    groups.push({ op: nextOp, tokens: cur });

    let lastCode = 0;
    for (const grp of groups) {
      if (grp.op === '&&' && lastCode !== 0) continue;
      if (grp.op === '||' && lastCode === 0) continue;
      const res = await execPipeline(grp.tokens);
      lastCode = res.code;
      if (res.cleared) continue;
      if (res.html) appendShell(res.html);
      else if (res.out) appendText(res.out);
      if (res.err) appendText(res.err, 'red');
    }
  }

  shellForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!shellInput) return;
    const val = shellInput.value;
    shellInput.value = '';
    await runShellCommand(val);
  });

  shellInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        shellInput.value = cmdHistory[historyIdx] || '';
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        shellInput.value = cmdHistory[historyIdx] || '';
      } else {
        historyIdx = cmdHistory.length;
        shellInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = shellInput.value;
      const parts = val.split(/\s+/);
      const last = parts[parts.length - 1] || '';
      if (parts.length <= 1 && !last.includes('/')) {
        const hits = Object.keys(commands).filter((c) => c.startsWith(last)).sort();
        if (hits.length === 1) shellInput.value = `${hits[0]} `;
        else if (hits.length > 1) appendText(hits.join('  '), 'dim');
      } else {
        const dirPart = last.includes('/') ? last.slice(0, last.lastIndexOf('/') + 1) : '';
        const prefix = last.includes('/') ? last.slice(last.lastIndexOf('/') + 1) : last;
        const dirPath = resolvePath(dirPart || env.PWD);
        const children = vfs[dirPath]?.children || [];
        const hits = children.filter((c) => c.startsWith(prefix)).sort();
        if (hits.length === 1) {
          const full = dirPath === '/' ? `/${hits[0]}` : `${dirPath}/${hits[0]}`;
          const suffix = vfs[full]?.type === 'dir' ? '/' : ' ';
          parts[parts.length - 1] = `${dirPart}${hits[0]}${suffix}`;
          shellInput.value = parts.join(' ');
        } else if (hits.length > 1) {
          appendText(hits.join('  '), 'dim');
        }
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      commands.clear();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      appendShell(`<span class="mint">${escHtml(formatPrompt())}</span> ${escHtml(shellInput.value)}^C`);
      shellInput.value = '';
    }
  });

  liveShellEl?.addEventListener('click', () => {
    if (!window.getSelection()?.toString()) shellInput?.focus();
  });

  syncPrompt();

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
