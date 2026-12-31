/* Module: login-screen — Nita Literary Club
 * Self-contained screen module. Mounts into any container via:
 *   window.LoginScreen.mount(container, { onSubmit, onForgotPassword })
 */

window.LoginScreen = (function () {
  const SPARKLES = [
    [8, 3, 0.7, 28, 18, 3.2, -2, 0],
    [14, 4, 0.55, -18, 23, 4.1, -9, 0.5],
    [21, 2.5, 0.85, 22, 15, 2.6, -5, 1],
    [29, 3.5, 0.65, -26, 21, 3.6, -14, 0.2],
    [36, 3, 0.8, 16, 17, 2.9, -7, 0.8],
    [43, 4.5, 0.6, -20, 25, 4.5, -18, 0.4],
    [49, 2.5, 0.9, 30, 14, 2.3, -3, 1.1],
    [55, 3, 0.75, -14, 19, 3.3, -11, 0.3],
    [61, 4, 0.65, 24, 22, 3.8, -6, 0.9],
    [67, 2.5, 0.85, -22, 16, 2.8, -15, 0.6],
    [74, 3.5, 0.7, 18, 20, 3.5, -4, 0.1],
    [81, 3, 0.6, -28, 24, 4.2, -13, 1.2],
    [88, 4, 0.75, -16, 18, 3.0, -8, 0.7],
    [93, 2.5, 0.8, -20, 16, 2.5, -1, 0.4],
    [18, 2, 0.7, 14, 19, 2.7, -12, 0.5],
    [58, 2, 0.85, 20, 15, 2.2, -10, 0.2],
    [71, 2.5, 0.75, -12, 17, 2.9, -16, 0.8],
    [33, 2, 0.7, 26, 22, 3.4, -3, 0.6]
  ];

  function renderSparkles() {
    return SPARKLES.map(([left, size, peak, drift, d1, d2, delay1, delay2]) =>
      `<span class="ls-sparkle" style="left:${left}%;width:${size}px;height:${size}px;--peak:${peak};--drift:${drift}px;animation-duration:${d1}s,${d2}s;animation-delay:${delay1}s,${delay2}s;"></span>`
    ).join('');
  }

  function template(cfg) {
    return `
      <main class="ls-scene" aria-label="${cfg.name} — Castle at Night">
        <div class="ls-castle-bg"></div>
        <div class="ls-mist"></div>
        <div class="ls-sparkles" aria-hidden="true">${renderSparkles()}</div>
        <div class="ls-vignette"></div>

        <section class="ls-auth-shell" aria-label="Sign in to ${cfg.name}">
          <div class="ls-auth-panel">
            <header class="ls-club-brand">
              <span class="ls-brand-eyebrow">${cfg.shortName}</span>
              <h1 class="ls-club-title">${cfg.name}</h1>
              <p class="ls-club-tagline">${cfg.tagline}</p>
            </header>

            <div class="ls-login-card" id="lsLoginCard">
              <span class="ls-lantern-mount" aria-hidden="true"></span>
              <div class="ls-lantern-rig" id="lsLanternRig" title="Tap to swing lantern" aria-hidden="true">
                <div class="ls-lantern-swing" id="lsLanternSwing">
                  <div class="ls-lantern-halo"></div>
                  <img class="ls-lantern-img" src="assets/lantern.webp?v=2" alt="" decoding="async" />
                  <span class="ls-lantern-flicker"></span>
                </div>
              </div>

              <div class="ls-stagger ls-stagger-1">
                <h2 class="ls-card-heading">Welcome back</h2>
                <p class="ls-card-sub">Sign in to enter the magical world</p>
              </div>

              <form class="ls-auth-form" id="lsAuthForm" novalidate>
                <div class="ls-field ls-stagger ls-stagger-2">
                  <label for="lsUsername">Username</label>
                  <input class="ls-input" id="lsUsername" type="text" placeholder="Enter your username" autocomplete="username" autocapitalize="none" spellcheck="false" required />
                </div>

                <div class="ls-field ls-stagger ls-stagger-3">
                  <label for="lsPassword">Password</label>
                  <div class="ls-input-wrap">
                    <input class="ls-input has-eye" id="lsPassword" type="password" placeholder="Enter your password" autocomplete="current-password" required />
                    <button type="button" class="ls-eye-btn" id="lsTogglePw" aria-label="Show password">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <div class="ls-form-row ls-stagger ls-stagger-4">
                  <button type="button" class="ls-text-link" id="lsForgotBtn">Forgot password?</button>
                </div>

                <div class="ls-error-msg" id="lsErrorMsg" role="alert"></div>

                <button type="submit" class="ls-btn-submit ls-stagger ls-stagger-5" id="lsSubmitBtn"><span>Sign In</span></button>
              </form>
            </div>
          </div>
        </section>

        <div class="ls-orb-layer" id="lsOrbLayer" aria-hidden="true"></div>
      </main>
    `;
  }

  function launchLanternLightToButton(lanternFlameEl, submitBtn, orbLayer) {
    if (!lanternFlameEl || !submitBtn || !orbLayer) return;
    const startRect = lanternFlameEl.getBoundingClientRect();
    const endRect = submitBtn.getBoundingClientRect();
    if (!startRect.width || !endRect.width) {
      submitBtn.classList.add('is-lit');
      return;
    }

    const sx = startRect.left + startRect.width / 2;
    const sy = startRect.top + startRect.height / 2;
    const ex = endRect.left + endRect.width * 0.62;
    const ey = endRect.top + endRect.height / 2;
    const cx = Math.max(sx, ex) + 52;
    const cy = sy + (ey - sy) * 0.44;

    const orb = document.createElement('div');
    orb.className = 'ls-light-orb';
    orbLayer.appendChild(orb);

    const duration = 920;
    const t0 = performance.now();
    let lastSpark = 0;

    function step(now) {
      const raw = Math.min(1, (now - t0) / duration);
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const inv = 1 - t;
      const x = inv * inv * sx + 2 * inv * t * cx + t * t * ex;
      const y = inv * inv * sy + 2 * inv * t * cy + t * t * ey;
      const scale = 0.85 + Math.sin(raw * Math.PI) * 0.55;

      orb.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;

      if (now - lastSpark > 36 && raw < 0.96) {
        lastSpark = now;
        const sp = document.createElement('span');
        const sz = (3 + Math.random() * 4).toFixed(1);
        sp.className = 'ls-orb-spark';
        sp.style.left = x.toFixed(1) + 'px';
        sp.style.top = y.toFixed(1) + 'px';
        sp.style.width = sz + 'px';
        sp.style.height = sz + 'px';
        sp.style.setProperty('--sx', ((Math.random() - 0.5) * 20).toFixed(1) + 'px');
        sp.style.setProperty('--sy', ((Math.random() - 0.3) * 18).toFixed(1) + 'px');
        orbLayer.appendChild(sp);
        setTimeout(() => sp.remove(), 700);
      }

      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
        const localX = ((ex - endRect.left) / endRect.width * 100).toFixed(1) + '%';
        const localY = ((ey - endRect.top) / endRect.height * 100).toFixed(1) + '%';
        submitBtn.style.setProperty('--hit-x', localX);
        submitBtn.style.setProperty('--hit-y', localY);
        submitBtn.classList.add('is-lit');

        orb.style.transition = 'transform 0.28s ease-out, opacity 0.28s ease-out';
        orb.style.opacity = '0';
        orb.style.transform = `translate3d(${ex.toFixed(1)}px, ${ey.toFixed(1)}px, 0) scale(2.4)`;
        setTimeout(() => orb.remove(), 320);
      }
    }
    requestAnimationFrame(step);
  }

  let orbTimer = null;

  function mount(container, options = {}) {
    if (!container) return;
    const cfg = window.NLC_CONFIG || {
      name: 'Nita Literary Club',
      shortName: 'NLC',
      tagline: 'Explore · Learn · Express'
    };

    container.innerHTML = template(cfg);

    const pwInput = container.querySelector('#lsPassword');
    const togglePw = container.querySelector('#lsTogglePw');
    const forgotBtn = container.querySelector('#lsForgotBtn');
    const authForm = container.querySelector('#lsAuthForm');
    const usernameInput = container.querySelector('#lsUsername');
    const lanternRig = container.querySelector('#lsLanternRig');
    const lanternSwing = container.querySelector('#lsLanternSwing');
    const lanternFlame = container.querySelector('.ls-lantern-flicker');
    const submitBtn = container.querySelector('#lsSubmitBtn');
    const submitLabel = submitBtn.querySelector('span');
    const errorMsg = container.querySelector('#lsErrorMsg');
    const orbLayer = container.querySelector('#lsOrbLayer');

    function setError(text) {
      if (!text) {
        errorMsg.textContent = '';
        errorMsg.classList.remove('show');
      } else {
        errorMsg.textContent = text;
        errorMsg.classList.add('show');
      }
    }

    function setLoading(loading) {
      submitBtn.disabled = loading;
      submitLabel.textContent = loading ? 'Signing in…' : 'Sign In';
    }

    togglePw.addEventListener('click', () => {
      const hidden = pwInput.type === 'password';
      pwInput.type = hidden ? 'text' : 'password';
      togglePw.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
    });

    usernameInput.addEventListener('input', () => setError(''));
    pwInput.addEventListener('input', () => setError(''));

    forgotBtn.addEventListener('click', () => {
      if (typeof options.onForgotPassword === 'function') {
        options.onForgotPassword(usernameInput.value.trim());
      } else {
        window.NLC_UI.showToast('Contact an Executive to reset your password.');
      }
    });

    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setError('');
      const credentials = {
        username: usernameInput.value.trim(),
        password: pwInput.value
      };
      if (!credentials.username || !credentials.password) {
        setError('Invalid credentials.');
        return;
      }
      if (typeof options.onSubmit === 'function') {
        setLoading(true);
        try {
          await options.onSubmit(credentials, { setError });
        } catch (err) {
          setError((err && err.message) || 'Sign in failed. Please try again.');
        } finally {
          if (container.contains(submitBtn)) setLoading(false);
        }
      } else {
        window.NLC_UI.showToast('Preview only — Signed in!');
      }
    });

    lanternRig.addEventListener('click', () => {
      lanternSwing.classList.remove('nudged');
      void lanternSwing.offsetWidth;
      lanternSwing.classList.add('nudged');
    });

    // Deluminator light orb leaves the swinging lantern at 1.5s
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(orbTimer);
    if (prefersReduced) {
      submitBtn.classList.add('is-lit');
    } else {
      orbTimer = setTimeout(() => launchLanternLightToButton(lanternFlame, submitBtn, orbLayer), 1500);
    }
  }

  function unmount() {
    clearTimeout(orbTimer);
    orbTimer = null;
  }

  return { mount, unmount };
})();
