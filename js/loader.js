(() => {
  const loader = document.querySelector('#loader');
  const gear = document.querySelector('#gear');
  const start = document.querySelector('#start');
  const name = document.querySelector('#name');
  const fill = document.querySelector('#fill');
  const percent = document.querySelector('#percent');
  const label = document.querySelector('#label');
  const status = document.querySelector('#status');
  const portfolio = document.querySelector('#portfolio');
  let running = false;

  start.addEventListener('click', () => {
    if (running) return;
    running = true;
    start.disabled = true;
    start.hidden = true;
    loader.classList.add('ready');
    gear.classList.add('active');
    label.textContent = 'MECHANISM ENGAGED';

    window.setTimeout(() => name.classList.add('show'), 450);
    window.setTimeout(() => {
      name.classList.add('disintegrate');
      label.textContent = 'INITIALIZING SYSTEM';
      status.textContent = 'PORTFOLIO LOADING SEQUENCE';
      const began = performance.now();
      const duration = 3000;
      function tick(now) {
        const value = Math.min(100, Math.floor((now - began) / duration * 100));
        fill.style.width = `${value}%`;
        percent.textContent = `${String(value).padStart(2, '0')}%`;
        if (value < 100) requestAnimationFrame(tick);
        else {
          label.textContent = 'SYSTEM READY';
          status.textContent = 'PORTFOLIO INITIALIZED';
          window.setTimeout(() => {
            loader.classList.add('complete');
            window.setTimeout(() => {
              loader.hidden = true;
              portfolio.classList.add('reveal');
              portfolio.setAttribute('aria-hidden', 'false');
            }, 1800);
          }, 450);
        }
      }
      requestAnimationFrame(tick);
    }, 1800);
  });

  const skillName = document.querySelector('#skillName');
  const skillDescription = document.querySelector('#skillDescription');
  document.querySelectorAll('.portfolio a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      const from = window.scrollY;
      const to = target.getBoundingClientRect().top + from;
      const distance = to - from;
      const duration = Math.min(2400, Math.max(1900, Math.abs(distance) * 1.05));
      const began = performance.now();
      function glide(now) {
        const t = Math.min(1, (now - began) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        window.scrollTo(0, from + distance * eased);
        if (t < 1) requestAnimationFrame(glide);
        else history.pushState(null, '', link.getAttribute('href'));
      }
      requestAnimationFrame(glide);
    });
  });
  const responsiveness = document.querySelector('.decorative-slider');
  const syncResponsiveness = () => {
    const min = Number(responsiveness.min) || 0;
    const max = Number(responsiveness.max) || 100;
    const progress = ((Number(responsiveness.value) - min) / (max - min)) * 100;
    responsiveness.style.setProperty('--range-progress', `${progress}%`);
  };
  responsiveness.addEventListener('input', syncResponsiveness);
  responsiveness.addEventListener('click', event => event.stopPropagation());
  responsiveness.addEventListener('keydown', event => event.stopPropagation());
  syncResponsiveness();

  document.querySelectorAll('.tech-node').forEach(button => {
    const inspect = () => {
      document.querySelectorAll('.tech-node').forEach(item => {
        item.classList.remove('active');
        item.classList.remove('selected');
        item.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      skillName.textContent = button.dataset.skill;
      skillDescription.textContent = button.dataset.description;
      document.querySelector('#selectionHint').textContent = `MODULE ${button.dataset.index} SELECTED / ${button.dataset.skill.toUpperCase()}`;
    };
    button.addEventListener('click', event => {
      if (event.target.closest('button')) return;
      inspect();
    });
    button.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && button.getAttribute('role') === 'button') {
        event.preventDefault();
        inspect();
      }
    });
  });
  document.querySelectorAll('.tech-node').forEach(button => button.setAttribute('aria-selected', button.classList.contains('selected') ? 'true' : 'false'));
  const board = document.querySelector('.architecture-board');
  const flowState = document.querySelector('#flowState');
  document.querySelector('#simulateFlow').addEventListener('click', () => {
    board.classList.remove('simulating');
    void board.offsetWidth;
    board.classList.add('simulating');
    flowState.textContent = 'SIMULATING';
    window.setTimeout(() => { board.classList.remove('simulating'); flowState.textContent = 'ACTIVE'; }, 2600);
  });
  document.querySelector('#resetFlow').addEventListener('click', () => {
    board.classList.remove('simulating');
    flowState.textContent = 'ACTIVE';
    document.querySelectorAll('.tech-node').forEach(item => {
      item.classList.remove('active', 'selected');
      item.setAttribute('aria-selected', 'false');
    });
    document.querySelector('.tech-node[data-skill="JavaScript"]').classList.add('active');
    skillName.textContent = 'JavaScript';
    skillDescription.textContent = 'Interactive logic and expressive experiences.';
    document.querySelector('#selectionHint').textContent = 'CLICK ANY NODE TO INSPECT';
  });
  const themeToggle = document.querySelector('#themeToggle');
  themeToggle.addEventListener('click', () => {
    const light = themeToggle.getAttribute('aria-checked') !== 'true';
    themeToggle.setAttribute('aria-checked', String(light));
    document.querySelector('#skills').classList.toggle('theme-light', light);
    document.querySelector('#themeReadout').textContent = light ? 'DAY / IVORY ENAMEL' : 'NIGHT / BRASS';
  });
  const latencyReadout = document.querySelector('#latencyReadout');
  const apiCall = document.querySelector('#apiCall');
  const savedLatency = localStorage.getItem('ms-api-latency');
  function showLatency(ms, grade) {
    latencyReadout.textContent = `LATENCY ${ms} MS`;
    latencyReadout.dataset.grade = grade;
    document.querySelector('.backend-station .station-meter span:last-child').textContent = grade === 'good' ? 'LOW' : grade === 'warn' ? 'MODERATE' : 'HIGH';
  }
  if (savedLatency) {
    const ms = Number(savedLatency);
    showLatency(ms, ms < 150 ? 'good' : ms <= 250 ? 'warn' : 'bad');
  }
  apiCall.addEventListener('click', () => {
    apiCall.disabled = true;
    apiCall.textContent = '↻ REQUESTING';
    latencyReadout.textContent = 'LATENCY MEASURING';
    latencyReadout.dataset.grade = 'pending';
    const simulatedLatency = 85 + Math.floor(Math.random() * 206);
    window.setTimeout(() => {
      const grade = simulatedLatency < 150 ? 'good' : simulatedLatency <= 250 ? 'warn' : 'bad';
      showLatency(simulatedLatency, grade);
      localStorage.setItem('ms-api-latency', String(simulatedLatency));
      apiCall.textContent = '✓ RESPONSE OK';
      apiCall.disabled = false;
      window.setTimeout(() => { apiCall.textContent = '↗ CALL API'; }, 1400);
    }, simulatedLatency);
  });
  const contactRequest = document.querySelector('#contactRequest');
  contactRequest.addEventListener('click', async event => {
    event.stopPropagation();
    const email = 'mdmuzammilshaikh12@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const field = document.createElement('textarea');
      field.value = email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    document.querySelector('#contactStatus').textContent = '200 OK';
    contactRequest.textContent = 'COPIED ✓';
    window.setTimeout(() => { contactRequest.textContent = 'COPY EMAIL'; }, 1800);
  });

  const terminalHistory = document.querySelector('#terminalHistory');
  const terminalFeedback = document.querySelector('#terminalFeedback');
  const terminalInput = document.querySelector('#terminalInput');
  const terminalForm = document.querySelector('#terminalForm');
  const terminalResponses = {
    whoami: [
      "I am a developer who enjoys building clean, interactive, and meaningful digital experiences."
    ],
    skills: [
      'JavaScript ? Node.js ? React.js ? Express.js',
      'PostgreSQL ? MongoDB ? Prisma ? Supabase'
    ],
    projects: [
      'Pocket Specter: AI-powered legal assistant for querying Indian laws and analyzing legal documents.',
      'EonBoard Prep: Smart meeting scheduling and booking platform with Google Calendar integration.',
      'DocuForge: Real-time collaborative document editor with rich-text editing and role-based access.'
    ],
    contact: [
      'PHONE: 9321603743',
      'EMAIL: mdmuzammilshaikh12@gmail.com'
    ],
    system_check: [
      '[OK] Core systems operational.',
      '[OK] Developer profile loaded.',
      '[OK] All modules ready.'
    ],
    simulation: [
      'Initializing project environments...',
      'Loading selected builds...',
      '[SUCCESS] Simulation complete.'
    ]
  };
  function appendTerminalOutput(title, lines) {
    const output = document.createElement('div');
    output.className = 'terminal-output';
    if (title) {
      const heading = document.createElement('strong');
      heading.textContent = title;
      output.append(heading);
    }
    lines.forEach(text => {
      const line = document.createElement('span');
      line.className = 'terminal-line';
      line.textContent = `? ${text}`;
      output.append(line);
    });
    terminalHistory.append(output);
    terminalHistory.scrollTop = terminalHistory.scrollHeight;
  }
  function terminalCommand(command) {
    const raw = command.trim();
    const normalized = raw.toLowerCase().replace(/\s+/g, '_');
    const aliases = { 'who_am_i': 'whoami', 'system-check': 'system_check', 'systemcheck': 'system_check' };
    const key = aliases[normalized] || normalized;
    const line = document.createElement('div');
    line.className = 'terminal-prompt';
    const prompt = document.createElement('b');
    prompt.textContent = 'muzammil@dev-sys:~ $ ';
    line.append(prompt, document.createTextNode(raw));
    terminalHistory.append(line);
    if (terminalResponses[key]) {
      appendTerminalOutput('', terminalResponses[key]);
      terminalFeedback.textContent = key === 'simulation' ? 'SIMULATION COMPLETE' : 'COMMAND COMPLETE';
    } else {
      appendTerminalOutput('COMMAND NOT FOUND', ['Available commands: whoami, skills, projects, contact, system_check.']);
      terminalFeedback.textContent = 'UNKNOWN COMMAND';
    }
    document.querySelectorAll('.terminal-command').forEach(button => button.classList.toggle('active', button.dataset.command === key));
  }
  document.querySelectorAll('.terminal-command').forEach(button => button.addEventListener('click', () => terminalCommand(button.dataset.command)));
  terminalForm.addEventListener('submit', event => {
    event.preventDefault();
    const command = terminalInput.value.trim();
    if (!command) return;
    terminalCommand(command);
    terminalInput.value = '';
  });
  document.querySelector('#terminalRun').addEventListener('click', () => terminalCommand('simulation'));
  document.querySelector('#terminalReset').addEventListener('click', () => {
    terminalHistory.replaceChildren();
    const line = document.createElement('div');
    line.className = 'terminal-prompt';
    const prompt = document.createElement('b');
    prompt.textContent = 'muzammil@dev-sys:~ $ ';
    line.append(prompt, document.createTextNode('reset_console'));
    terminalHistory.append(line);
    appendTerminalOutput('', [
      'Clearing session data...',
      'Reinitializing terminal...',
      '[SUCCESS] Console restored.'
    ]);
    terminalFeedback.textContent = 'CONSOLE RESTORED';
    document.querySelectorAll('.terminal-command').forEach(button => button.classList.remove('active'));
    terminalInput.value = '';
  });
})();
