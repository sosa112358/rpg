(() => {
  const screen = document.querySelector('.equipment-screen');
  const team = document.querySelector('.team-view');
  if (!screen || !team) return;
  team.querySelector('[data-party-id="gald"]')?.remove();
  team.remove(); team.hidden = true; screen.append(team);
  const header = screen.querySelector('.equipment-header');
  const modes = document.createElement('nav');
  modes.className = 'equipment-mode-buttons';
  modes.innerHTML = '<button type="button" data-mode="gear">装備</button><button type="button" data-mode="team">編成</button><button type="button" data-mode="relic">記憶刻印</button>';
  header.insertBefore(modes, screen.querySelector('.equipment-close'));
  const panel = document.createElement('section'); panel.className = 'relic-panel'; panel.hidden = true; screen.append(panel);
  let owner = 'hero', slot = 'core', selectedId = '';
  const owners = () => {
    const s = window.rpgSave;
    return [['hero', s.playerName || '主人公', true], ['lilia', 'リリア', s.liliaJoined], ['kai', 'カイ', s.kaiJoined]].filter(([, , on]) => on);
  };
  const button = (label, data, active = false) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; Object.assign(b.dataset, data); b.classList.toggle('active', active); return b;
  };
  const pctKeys = new Set(['atkRate','magicRate','hpRate','critRate','critDamage','physicalDamage','magicDamage']);
  const valueText = (key, value) => pctKeys.has(key) ? (Number(value || 0) * 100).toFixed(1) + '%' : Math.round(Number(value || 0));
  function render() {
    const s = window.rpgSave; if (!s) return;
    const panelScrollTop = panel.scrollTop;
    const listScrollTop = panel.querySelector('.relic-list')?.scrollTop || 0;
    const slotNames = window.rpgRelicSlots || {}, sets = window.rpgRelicSets || {}, names = window.rpgRelicStatNames || {};
    const equipped = s.equippedRelics?.[owner] || {}, equippedId = equipped[slot] || '';
    const holders = new Map();
    for (const [who, map] of Object.entries(s.equippedRelics || {})) for (const id of Object.values(map || {})) holders.set(id, who);
    const items = (s.relicInventory || []).filter(item => item.slot === slot);
    if (!items.some(item => item.id === selectedId)) selectedId = equippedId || items[0]?.id || '';
    const selected = items.find(item => item.id === selectedId), counts = {};
    for (const id of Object.values(equipped)) { const item = s.relicInventory.find(r => r.id === id); if (item) counts[item.set] = (counts[item.set] || 0) + 1; }
    panel.replaceChildren();
    const ownerRow = document.createElement('div'); ownerRow.className = 'relic-owner-row';
    for (const [id, name] of owners()) ownerRow.append(button(name, { relicOwner: id }, id === owner)); panel.append(ownerRow);
    const slotRow = document.createElement('div'); slotRow.className = 'relic-slot-row';
    for (const [id, name] of Object.entries(slotNames)) slotRow.append(button(name + (equipped[id] ? '  ✓' : ''), { relicSlot: id }, id === slot)); panel.append(slotRow);

    const displayStats = owner === 'hero' ? { level: s.level, maxHp: s.maxHp, atk: s.atk, magic: s.magic } : (window.rpgGetCompanionStats?.(owner, s.characterLevels?.[owner]) || {});
    const status = document.createElement('section'); status.className = 'relic-character-status';
    const characterName = owners().find(([id]) => id === owner)?.[1] || '';
    status.innerHTML = '<b>' + characterName + ' の装備状況</b><span>Lv.' + Number(displayStats.level || s.characterLevels?.[owner] || s.level || 1) + '</span><span>HP ' + Number(displayStats.maxHp || (owner === 'hero' ? s.maxHp : 0)) + '</span><span>攻撃 ' + Number(displayStats.atk || (owner === 'hero' ? s.atk : 0)) + '</span><span>魔力 ' + Number(displayStats.magic || (owner === 'hero' ? s.magic : 0)) + '</span><span>装備 ' + Object.keys(equipped).length + '/5</span>';
    panel.append(status);

    const layout = document.createElement('div'); layout.className = 'relic-layout';
    const inventory = document.createElement('div'); inventory.className = 'relic-list';
    if (!items.length) inventory.innerHTML = '<p class="bag-empty">この部位の記憶刻印はまだありません。刻印の試練で集めましょう。</p>';
    for (const item of items) {
      const b = button('', { relicId: item.id }, item.id === selectedId); b.className = 'relic-card' + (item.id === selectedId ? ' active' : '');
      const title = document.createElement('b'); title.textContent = '✦ ' + item.name;
      const details = document.createElement('small'); const who = holders.get(item.id);
      details.textContent = (sets[item.set]?.name || item.set) + ' / +' + Number(item.level || 0) + ' / ' + (names[item.main] || item.main) + ' +' + valueText(item.main, item.stats?.[item.main]) + (who ? ' / ' + (owners().find(([id]) => id === who)?.[1] || '装備中') : ' / 未装備');
      b.append(title, details); inventory.append(b);
    }
    layout.append(inventory);
    const detail = document.createElement('article'); detail.className = 'relic-detail';
    if (selected) {
      const heading = document.createElement('small'); heading.textContent = slotNames[selected.slot] + ' / ' + (sets[selected.set]?.name || selected.set);
      const title = document.createElement('h3'); title.textContent = selected.name;
      const main = document.createElement('p'); main.className = 'relic-main-stat'; main.textContent = 'メインステータス　' + (names[selected.main] || selected.main) + ' +' + valueText(selected.main, selected.stats?.[selected.main]);
      const subTitle = document.createElement('b'); subTitle.textContent = 'サブステータス';
      const substats = document.createElement('ul'); substats.className = 'relic-substats';
      for (const sub of selected.substats || []) { const li = document.createElement('li'); li.textContent = (names[sub.key] || sub.key) + ' +' + valueText(sub.key, sub.value); substats.append(li); }
      const level = document.createElement('p'); level.className = 'relic-level'; level.textContent = '強化段階  +' + Number(selected.level || 0) + ' / 20';
      detail.append(heading, title, main, subTitle, substats, level);
      const dust = Number(s.inventory?.relicDust || 0), currentLevel = Number(selected.level || 0), cost = 1 + Math.floor(currentLevel / 4);
      if (currentLevel < 20) { const enhance = button('強化する（記憶の粉 ' + cost + ' / 所持 ' + dust + '）', { enhanceRelic: selected.id }); enhance.disabled = dust < cost; detail.append(enhance); }
      else { const max = document.createElement('p'); max.textContent = '最大強化'; detail.append(max); }
      const holder = holders.get(selected.id);
      if (selected.id !== equippedId) detail.append(button(holder && holder !== owner ? 'このキャラに装備を移す' : 'この記憶刻印を装備', { equipRelic: selected.id }));
      else detail.append(button('装備を外す', { removeRelic: selected.slot }));
      const material = document.createElement('small'); material.textContent = '記憶の粉: ' + dust + ' 個'; detail.append(material);
    } else detail.textContent = '記憶刻印を選んでください。';
    layout.append(detail); panel.append(layout);
    panel.scrollTop = panelScrollTop;
    panel.querySelector('.relic-list').scrollTop = listScrollTop;
    const summary = document.createElement('section'); summary.className = 'relic-set-summary';
    summary.innerHTML = '<h3>セット効果</h3>' + Object.entries(sets).map(([id, set]) => '<p class="' + ((counts[id] || 0) >= 2 ? 'active' : '') + '"><b>' + set.name + ' (' + (counts[id] || 0) + '/5)</b><br>2個: ' + set.twoLabel + '<br>4個: ' + set.fourLabel + '</p>').join(''); panel.append(summary);
  }
  panel.addEventListener('click', event => {
    const target = event.target.closest('button'); if (!target) return;
    if (target.dataset.relicOwner) { owner = target.dataset.relicOwner; selectedId = ''; render(); }
    else if (target.dataset.relicSlot) { slot = target.dataset.relicSlot; selectedId = ''; render(); }
    else if (target.dataset.relicId) { selectedId = target.dataset.relicId; render(); }
    else if (target.dataset.equipRelic) window.rpgEquipRelic?.(owner, slot, target.dataset.equipRelic);
    else if (target.dataset.removeRelic) window.rpgUnequipRelic?.(owner, target.dataset.removeRelic);
    else if (target.dataset.enhanceRelic) window.rpgEnhanceRelic?.(target.dataset.enhanceRelic);
  });
  modes.addEventListener('click', event => { const target = event.target.closest('[data-mode]'); if (!target) return; screen.dataset.mode = target.dataset.mode; team.hidden = target.dataset.mode !== 'team'; panel.hidden = target.dataset.mode !== 'relic'; if (target.dataset.mode === 'team') window.dispatchEvent(new Event('rpg-growth-updated')); if (target.dataset.mode === 'relic') render(); });
  window.addEventListener('rpg-growth-updated', () => { if (screen.dataset.mode === 'relic') render(); });
  const openQuick = window.rpgOpenQuick;
  window.rpgOpenQuick = id => { if (id === 'team') { screen.dataset.mode = 'team'; screen.classList.add('visible'); team.hidden = false; panel.hidden = true; window.dispatchEvent(new Event('rpg-growth-updated')); return; } if (id === 'growth' || id === 'equipment') { screen.dataset.mode = 'gear'; team.hidden = true; panel.hidden = true; } openQuick?.(id); };
})();
