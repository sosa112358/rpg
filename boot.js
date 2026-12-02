(() => {
  const PROFILE_KEY = 'eldia-profile-list-v1';
  const SAVE_KEY = 'hoshiyomi-save';
  const WORLD_KEY = 'eldia-world-state';
  const nativeSet = Storage.prototype.setItem;
  const nativeRemove = Storage.prototype.removeItem;
  const parse = value => { try { return value ? JSON.parse(value) : null; } catch { return null; } };
  let profiles = parse(localStorage.getItem(PROFILE_KEY));
  if (!profiles || !Array.isArray(profiles.profiles)) profiles = { profiles: [], activeId: null };

  // Preserve the existing single-device save in the first profile.
  if (!profiles.profiles.length) {
    profiles.profiles.push({
      id: 'traveler-1',
      name: parse(localStorage.getItem(SAVE_KEY))?.playerName || '旅人 1',
      save: parse(localStorage.getItem(SAVE_KEY)),
      world: parse(localStorage.getItem(WORLD_KEY)),
      updatedAt: Date.now()
    });
    profiles.activeId = 'traveler-1';
    nativeSet.call(localStorage, PROFILE_KEY, JSON.stringify(profiles));
  }

  const gate = document.querySelector('#bootFlow');
  const loading = document.querySelector('#bootLoading');
  const picker = document.querySelector('#profileSelect');
  const list = document.querySelector('#profileList');
  const error = document.querySelector('#profileError');
  let activeId = null;
  const saveProfiles = () => nativeSet.call(localStorage, PROFILE_KEY, JSON.stringify(profiles));
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function renderProfiles() {
    list.innerHTML = profiles.profiles.map(profile => {
      const level = Number(profile.save?.level) || 1;
      const chapter = Number(profile.world?.chapterStage) || 0;
      const summary = profile.save ? `Lv.${level} ・ 章進行 ${chapter}` : '新しい冒険';
      const exportButton = profile.save ? `<button type="button" class="profile-export" data-export-profile="${escapeHtml(profile.id)}">書き出す</button>` : '';
      return `<article class="profile-card"><div class="profile-info"><b>${escapeHtml(profile.name)}</b><small>${summary}</small></div><button type="button" data-enter-profile="${escapeHtml(profile.id)}">${profile.save ? 'つづきから' : '開始'}</button>${exportButton}</article>`;
    }).join('');
  }

  function showPicker() {
    loading.hidden = true;
    picker.hidden = false;
    renderProfiles();
  }

  function showLoading(message) {
    picker.hidden = true;
    loading.hidden = false;
    document.querySelector('#bootMessage').textContent = message;
  }

  function exportProfile(profile) {
    const bundle = {
      format: 'eldia-save-v1',
      name: profile.name,
      save: profile.save || null,
      world: profile.world || null,
      exportedAt: new Date().toISOString()
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `eldia-save-${profile.name.replace(/[^\p{L}\p{N}_-]/gu, '_')}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function appendGameScript(source, onload) {
    const script = document.createElement('script');
    script.src = source;
    script.onload = onload;
    script.onerror = () => {
      error.textContent = 'ゲームを読み込めませんでした。通信を確認して再読み込みしてください。';
      gate.hidden = false;
      showPicker();
    };
    document.body.append(script);
  }

  function enterProfile(id) {
    const profile = profiles.profiles.find(item => item.id === id);
    if (!profile) return;
    activeId = profile.id;
    profiles.activeId = activeId;
    saveProfiles();
    window.activeEldiaProfileId = activeId;
    if (profile.save) nativeSet.call(localStorage, SAVE_KEY, JSON.stringify(profile.save));
    else nativeRemove.call(localStorage, SAVE_KEY);
    if (profile.world) nativeSet.call(localStorage, WORLD_KEY, JSON.stringify(profile.world));
    else nativeRemove.call(localStorage, WORLD_KEY);
    showLoading('冒険データを読み込んでいます…');
    setTimeout(() => appendGameScript('game.js?v=field-repair-20', () => {
      appendGameScript('field.js?v=field-repair-20', () => {
        appendGameScript('relic-ui.js?v=field-repair-20', () => {
          gate.hidden = true;
          try {
            if (screen.orientation?.type.startsWith('portrait')) screen.orientation.lock('landscape').catch(() => {});
          } catch {}
        });
      });
    }), 450);
  }

  function updateActiveProfile(key, value, removed = false) {
    if (!activeId || (key !== SAVE_KEY && key !== WORLD_KEY)) return;
    const profile = profiles.profiles.find(item => item.id === activeId);
    if (!profile) return;
    const property = key === SAVE_KEY ? 'save' : 'world';
    profile[property] = removed ? null : parse(value);
    profile.updatedAt = Date.now();
    saveProfiles();
  }

  Storage.prototype.setItem = function(key, value) {
    nativeSet.call(this, key, value);
    updateActiveProfile(key, value);
  };
  Storage.prototype.removeItem = function(key) {
    nativeRemove.call(this, key);
    updateActiveProfile(key, null, true);
  };

  list.addEventListener('click', event => {
    const enter = event.target.closest('[data-enter-profile]');
    const exportButton = event.target.closest('[data-export-profile]');
    if (enter) enterProfile(enter.dataset.enterProfile);
    else if (exportButton) {
      const profile = profiles.profiles.find(item => item.id === exportButton.dataset.exportProfile);
      if (profile) exportProfile(profile);
    }
  });

  document.querySelector('#createProfile').addEventListener('click', () => {
    if (profiles.profiles.length >= 5) {
      error.textContent = 'セーブ枠は5つまでです。';
      return;
    }
    const input = document.querySelector('#profileName');
    const name = input.value.trim().slice(0, 16) || `旅人 ${profiles.profiles.length + 1}`;
    profiles.profiles.push({ id: `traveler-${Date.now().toString(36)}`, name, save: null, world: null, updatedAt: Date.now() });
    saveProfiles();
    input.value = '';
    error.textContent = '新しいセーブを作成しました。一覧から「開始」を選んでください。';
    renderProfiles();
  });

  document.querySelector('#importProfile').addEventListener('click', () => document.querySelector('#profileFile').click());
  document.querySelector('#profileFile').addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const bundle = data.format === 'eldia-save-v1' ? data : { name: data.playerName || '移行したセーブ', save: data, world: null };
      if (!bundle.save || typeof bundle.save !== 'object') throw new Error('セーブデータが見つかりません。');
      if (profiles.profiles.length >= 5) throw new Error('セーブ枠がいっぱいです。');
      profiles.profiles.push({ id: `import-${Date.now().toString(36)}`, name: String(bundle.name || '移行したセーブ').slice(0, 16), save: bundle.save, world: bundle.world || null, updatedAt: Date.now() });
      saveProfiles();
      error.textContent = 'セーブを読み込みました。一覧から選んでください。';
      renderProfiles();
    } catch (cause) {
      error.textContent = cause.message || 'このファイルは読み込めませんでした。';
    }
    event.target.value = '';
  });

  document.querySelector('#switchAccount').addEventListener('click', () => {
    document.querySelector('#optionsDialog')?.close();
    location.href = `${location.pathname}?profiles=1&v=field-repair-20`;
  });

  if (new URLSearchParams(location.search).has('profiles')) showPicker();
  else {
    showLoading('タイトル画面を準備しています…');
    setTimeout(showPicker, 650);
  }
})();
