(() => {
  const screen = document.querySelector('.equipment-screen');
  const team = document.querySelector('.team-view');
  if (!screen || !team) return;

  team.querySelector('[data-party-id="gald"]')?.remove();
  team.remove();
  team.hidden = true;
  screen.append(team);

  const header = screen.querySelector('.equipment-header');
  const modes = document.createElement('nav');
  modes.className = 'equipment-mode-buttons';
  modes.innerHTML = '<button type="button" data-mode="gear">\u88c5\u5099</button><button type="button" data-mode="team">\u7de8\u6210</button><button type="button" data-mode="relic">\u8a18\u61b6\u523b\u5370</button>';
  header.insertBefore(modes, screen.querySelector('.equipment-close'));

  const panel = document.createElement('section');
  panel.className = 'relic-panel';
  panel.hidden = true;
  screen.append(panel);

  let owner = 'hero';
  let slot = 'core';
  let selectedId = '';
  const owners = () => {
    const s = window.rpgSave;
    return [
      ['hero', s.playerName || '\u4e3b\u4eba\u516c', true],
      ['lilia', '\u30ea\u30ea\u30a2', s.liliaJoined],
      ['kai', '\u30ab\u30a4', s.kaiJoined]
    ].filter(([, , unlocked]) => unlocked);
  };

  function button(label, dataset, active = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    Object.assign(b.dataset, dataset);
    b.classList.toggle('active', active);
    return b;
  }

  function render() {
    const s = window.rpgSave;
    if (!s) return;
    const slotNames = window.rpgRelicSlots || {};
    const sets = window.rpgRelicSets || {};
    const equipped = s.equippedRelics?.[owner] || {};
    const equippedId = equipped[slot] || '';
    const heldElsewhere = new Set(Object.entries(s.equippedRelics || {})
      .filter(([id]) => id !== owner).flatMap(([, map]) => Object.values(map || {})));
    const items = (s.relicInventory || []).filter(item => item.slot === slot &&
      (!heldElsewhere.has(item.id) || item.id === equippedId));
    if (!items.some(item => item.id === selectedId)) selectedId = equippedId || items[0]?.id || '';
    const selected = items.find(item => item.id === selectedId);
    const setCounts = {};
    for (const id of Object.values(equipped)) {
      const item = s.relicInventory.find(relic => relic.id === id);
      if (item) setCounts[item.set] = (setCounts[item.set] || 0) + 1;
    }

    panel.replaceChildren();
    const ownerRow = document.createElement('div');
    ownerRow.className = 'relic-owner-row';
    for (const [id, name] of owners()) ownerRow.append(button(name, { relicOwner: id }, id === owner));
    panel.append(ownerRow);

    const slotRow = document.createElement('div');
    slotRow.className = 'relic-slot-row';
    for (const [id, name] of Object.entries(slotNames)) {
      slotRow.append(button(name + (equipped[id] ? '  •' : ''), { relicSlot: id }, id === slot));
    }
    panel.append(slotRow);

    const layout = document.createElement('div');
    layout.className = 'relic-layout';
    const inventory = document.createElement('div');
    inventory.className = 'relic-list';
    if (!items.length) {
      inventory.innerHTML = '<p class="bag-empty">\u3053\u306e\u90e8\u4f4d\u306e\u8a18\u61b6\u523b\u5370\u306f\u307e\u3060\u3042\u308a\u307e\u305b\u3093\u3002\u523b\u5370\u306e\u8a66\u7df4\u3067\u96c6\u3081\u3088\u3046\u3002</p>';
    }
    for (const item of items) {
      const b = button('', { relicId: item.id }, item.id === selectedId);
      b.className = 'relic-card' + (item.id === selectedId ? ' active' : '');
      const name = document.createElement('b');
      name.textContent = '\u2726 ' + item.name;
      const details = document.createElement('small');
      details.textContent = (sets[item.set]?.name || item.set) + ' / ' +
        ((window.rpgRelicStatNames || {})[item.main] || item.main) + ' +' + item.stats[item.main];
      b.append(name, details);
      inventory.append(b);
    }
    layout.append(inventory);

    const detail = document.createElement('article');
    detail.className = 'relic-detail';
    if (selected) {
      const heading = document.createElement('small');
      heading.textContent = slotNames[selected.slot] + ' / ' + (sets[selected.set]?.name || selected.set);
      const name = document.createElement('h3');
      name.textContent = selected.name;
      const stat = document.createElement('p');
      stat.textContent = ((window.rpgRelicStatNames || {})[selected.main] || selected.main) + ' +' + selected.stats[selected.main];
      detail.append(heading, name, stat);
      if (selected.id !== equippedId) detail.append(button('\u3053\u306e\u8a18\u61b6\u523b\u5370\u3092\u88c5\u5099', { equipRelic: selected.id }));
      else detail.append(button('\u88c5\u5099\u3092\u5916\u3059', { removeRelic: selected.slot }));
    } else {
      detail.textContent = '\u8a18\u61b6\u523b\u5370\u3092\u9078\u3093\u3067\u304f\u3060\u3055\u3044\u3002';
    }
    layout.append(detail);
    panel.append(layout);

    const summary = document.createElement('section');
    summary.className = 'relic-set-summary';
    summary.innerHTML = '<h3>\u30bb\u30c3\u30c8\u52b9\u679c</h3>' + Object.entries(sets).map(([id, set]) =>
      '<p class="' + ((setCounts[id] || 0) >= 2 ? 'active' : '') + '"><b>' + set.name + ' (' +
      (setCounts[id] || 0) + '/3)</b><br>2\u500b: ' + set.twoLabel + '<br>3\u500b: ' + set.threeLabel + '</p>'
    ).join('');
    panel.append(summary);
  }

  panel.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.dataset.relicOwner) { owner = target.dataset.relicOwner; selectedId = ''; render(); }
    else if (target.dataset.relicSlot) { slot = target.dataset.relicSlot; selectedId = ''; render(); }
    else if (target.dataset.relicId) { selectedId = target.dataset.relicId; render(); }
    else if (target.dataset.equipRelic) window.rpgEquipRelic?.(owner, slot, target.dataset.equipRelic);
    else if (target.dataset.removeRelic) window.rpgUnequipRelic?.(owner, target.dataset.removeRelic);
  });

  modes.addEventListener('click', event => {
    const target = event.target.closest('[data-mode]');
    if (!target) return;
    screen.dataset.mode = target.dataset.mode;
    team.hidden = target.dataset.mode !== 'team';
    panel.hidden = target.dataset.mode !== 'relic';
    if (target.dataset.mode === 'team') window.dispatchEvent(new Event('rpg-growth-updated'));
    if (target.dataset.mode === 'relic') render();
  });
  window.addEventListener('rpg-growth-updated', () => { if (screen.dataset.mode === 'relic') render(); });

  const openQuick = window.rpgOpenQuick;
  window.rpgOpenQuick = id => {
    if (id === 'team') {
      screen.dataset.mode = 'team';
      screen.classList.add('visible');
      team.hidden = false;
      panel.hidden = true;
      window.dispatchEvent(new Event('rpg-growth-updated'));
      return;
    }
    if (id === 'growth' || id === 'equipment') {
      screen.dataset.mode = 'gear';
      team.hidden = true;
      panel.hidden = true;
    }
    openQuick?.(id);
  };
})();
