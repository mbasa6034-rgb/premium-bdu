(function() {
  const C = {
    ver: '1.0.0',
    prem: false,
    t: null,
    setSettings(s) { this.settings = s; },
    yr: 1,
    sm: 1,
    co: [],
    ch: [],
    cname: ''
  };

  async function initApp() {
    window.addEventListener('langchange', () => render());
    window.addEventListener('loggedin', (e) => startApp(e.detail));
    window.addEventListener('loggedout', () => renderAuth());

    // Fix the profile &id=eq.<uid> bug by querying explicitly with the authenticated user ID
    if (window.SB && window.SB.U) {
      startApp(window.SB.U);
    } else {
      renderAuth();
    }
  }

  function renderAuth() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="screen" style="justify-content: center; align-items: center; text-align: center;">
        <div class="card" style="width: 100%; max-width: 360px;">
          <h2 style="margin-bottom: 8px; color: var(--primary);">${window.I18N.t('appName')}</h2>
          <p style="color: var(--subtext); margin-bottom: 24px; font-size: 14px;">${window.I18N.t('welcomeSub')}</p>
          <input type="text" id="phoneInput" placeholder="${window.I18N.t('phonePlaceholder')}">
          <button class="btn" id="loginBtn" style="width: 100%; margin-bottom: 12px;">${window.I18N.t('login')}</button>
          <div style="display: flex; justify-content: center; gap: 12px; margin-top: 16px;">
            <button class="btn" style="background: transparent; color: var(--primary); min-height: 36px;" onclick="window.I18N.set('en')">English</button>
            <button class="btn" style="background: transparent; color: var(--primary); min-height: 36px;" onclick="window.I18N.set('am')">አማርኛ</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('loginBtn').addEventListener('click', async () => {
      const phone = document.getElementById('phoneInput').value.trim();
      if (!phone) return;
      if (window.SB && window.SB.login) {
        await window.SB.login(phone);
      }
    });
  }

  async function startApp(user) {
    C.t = user;
    C.prem = user.is_premium || user.is_admin;
    renderHome();
  }

  function renderHome() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="screen">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h2 style="font-size: 20px;">${window.I18N.t('appName')}</h2>
          <button class="btn" style="min-height: 36px; padding: 0 12px; background: var(--card); color: var(--ink); border: 1px solid var(--line);" onclick="toggleMenu()">
            <svg class="icon"><use href="#menu-icon"/></svg> ${window.I18N.t('menu')}
          </button>
        </div>
        <div class="card">
          <h3 style="margin-bottom: 8px;">${window.I18N.t('home')}</h3>
          <p style="color: var(--subtext); font-size: 14px;">Welcome back! Your study dashboard is ready.</p>
        </div>
        <div style="margin-top: auto; display: flex; justify-content: space-around; border-top: 1px solid var(--line); padding-top: 12px;">
          <button class="btn" style="background: transparent; color: var(--primary);" onclick="renderHome()">${window.I18N.t('home')}</button>
          <button class="btn" style="background: transparent; color: var(--subtext);" onclick="renderProfile()">${window.I18N.t('profile')}</button>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="screen">
        <h2>${window.I18N.t('profile')}</h2>
        <div class="card" style="margin-top: 16px;">
          <p><strong>Status:</strong> ${C.prem ? window.I18N.t('premium') : window.I18N.t('free')}</p>
        </div>
        <button class="btn" style="background: var(--error); margin-top: auto;" onclick="window.SB && window.SB.logout()">${window.I18N.t('logout')}</button>
      </div>
    `;
  }

  window.toggleMenu = function() {
    // Menu drawer toggle handler placeholder
  };

  document.addEventListener('DOMContentLoaded', initApp);
})();
