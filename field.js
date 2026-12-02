(() => {
  let objective;
  let characterArt = null;
  const forestEnemyArt={bell:new Image(),moth:new Image()};forestEnemyArt.bell.src='assets/bell-stag.svg?v=field-repair-20';forestEnemyArt.moth.src='assets/star-moth.svg?v=field-repair-20';
  const setText=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value};
  setText('#topGacha','召喚');setText('#topCharacters','キャラ');setText('#topOptions','設定');
  const soundButton=document.querySelector('#soundBtn');if(soundButton){soundButton.textContent='♪';soundButton.setAttribute('aria-label','音の設定')}
  setText('#battleTitle','遺跡の入口');setText('#turnLabel','味方のターン');setText('#battle .battle-bg','灰に沈んだ遺跡');setText('#battleToast','魔物が現れた！');
  setText('#resultRarity','★★★');setText('#resultName','仲間');setText('#resultClose','仲間にする');
  setText('#optionsDialog .options-head h2','オプション');setText('#optionsClose','閉じる');
  document.querySelectorAll('[data-option-tab]').forEach(b=>{b.textContent=({settings:'設定',achievements:'実績',save:'セーブ情報'})[b.dataset.optionTab]||b.textContent});
  const settingsLabel=document.querySelector('#optionsSettings label');if(settingsLabel){const input=settingsLabel.querySelector('input');settingsLabel.textContent='サウンド';if(input)settingsLabel.prepend(input)}
  const resetButton=document.querySelector('#resetGame');if(resetButton)resetButton.textContent='ゲームデータを初期化';
  const resetNote=document.querySelector('.reset-note');if(resetNote)resetNote.textContent='物語・仲間・アイテム・マップの進行を最初からやり直します。';
  const home = document.querySelector('#home');
  const hero = home.querySelector('.hero');
  hero.className = 'field-heading';
  hero.innerHTML = '<div><p class="eyebrow">CHAPTER 01 ・ 星見の丘</p><h1>フィールド</h1><p>歩いて、旅人に話しかけて、宝箱を見つけよう。</p></div><div class="field-help">移動　W A S D / 矢印キー　　調べる　Space</div>';
  hero.querySelector('.eyebrow').textContent = 'CHAPTER 01 ・ 星見の丘';
  hero.querySelector('h1').textContent = '星見の丘';
  hero.querySelector('p:not(.eyebrow)').textContent = '村人と話し、森を歩き、星の物語を見つけよう。';
  hero.querySelector('.field-help').textContent = '移動: WASD / 矢印キー　会話: Space';
  const field = document.createElement('section');
  field.className = 'adventure';
  field.innerHTML = '<div class="world-frame"><canvas id="world" aria-label="星見の丘を歩くドット絵2Dフィールド"></canvas><span class="world-location">星見の丘　—　夜</span><div id="worldMessage" class="world-message">WASD / 矢印キーで歩く。青い旅人や宝箱の近くで Space。</div></div><div class="field-toolbar"><div class="field-legend"><span>主人公</span><span>旅人</span><span>宝箱</span></div><div class="touch-pad" aria-label="移動操作"><button data-move="up" aria-label="上へ">▲</button><button data-move="left" aria-label="左へ">◀</button><button data-move="down" aria-label="下へ">▼</button><button data-move="right" aria-label="右へ">▶</button></div><button id="fieldAction" class="primary field-action">調べる <span>Space</span></button></div>';
  hero.after(field);
  hero.remove();
  const worldFrame = field.querySelector('.world-frame');
  const realmPicker=document.createElement('dialog');realmPicker.className='realm-picker';realmPicker.innerHTML='<h2>秘境の装備を選ぶ</h2><p>選んだ一式に対応した魔物と装備が出現します。</p><div class="realm-set-list"><button data-realm-set="abyss">秘境喰らい <small>攻撃・魔法</small></button><button data-realm-set="wolf">灰狼狩り <small>物理・会心</small></button><button data-realm-set="wisp">幽光祈り <small>魔力・魔法会心</small></button><button data-realm-set="grave">棺守り <small>HP・物理</small></button><button data-realm-set="frost">霜夜の祈り <small>魔力・魔法</small></button></div><button class="realm-cancel">戻る</button>';worldFrame.append(realmPicker);
  let pendingRealmEntry=false;
  realmPicker.addEventListener('click',e=>{if(e.target.closest('.realm-cancel')){realmPicker.close();pendingRealmEntry=false;return}const button=e.target.closest('[data-realm-set]');if(!button)return;window.selectedSecretSet=button.dataset.realmSet;secretRealmKind='gear';mapId='secret';player.x=secretFoe.x-130;player.y=secretFoe.y;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector('.world-location').textContent='遺跡の秘境';setObjective('選んだ装備セットの魔物を倒そう');say('選んだ装備の気配が、秘境の奥に満ちた。');realmPicker.close();pendingRealmEntry=false;saveWorld()});
  const relicRealmPicker=document.createElement("dialog");relicRealmPicker.className="realm-picker relic-realm-picker";relicRealmPicker.innerHTML="<h2>\u523b\u5370\u306e\u8a66\u7df4</h2><p>\u907a\u8de1\u306b\u6b8b\u308b\u8a18\u61b6\u3092\u4e09\u3064\u306e\u90e8\u4f4d\u306b\u7d50\u3073\u3001\u7d44\u5408\u305b\u3067\u540c\u8abf\u3092\u8d77\u3053\u3059\u88c5\u5177\u3002</p><div class=\"realm-set-list\"><button data-relic-set=\"verdant\">\u96e8\u88c2\u308c\u306e\u8a18\u9332 <small>\u9b54\u529b\u30fb\u9b54\u6cd5\u5f37\u5316</small></button><button data-relic-set=\"ember\">\u65ad\u7ae0\u306e\u7089 <small>\u653b\u6483\u30fb\u4f1a\u5fc3\u30c0\u30e1\u30fc\u30b8</small></button><button data-relic-set=\"tide\">\u9727\u9418\u306e\u884c\u8def <small>\u9632\u5fa1\u30fb\u4f1a\u5fc3\u7387</small></button><button data-relic-set=\"night\">\u9ed2\u5929\u306e\u53cd\u6b4c <small>HP\u30fb\u7269\u7406\u5f37\u5316</small></button><button data-relic-material=\"dust\">\u8a18\u61b6\u7c89\u306e\u8a66\u7df4 <small>\u8056\u907a\u7269\u306e\u5f37\u5316\u7d20\u6750\u5c02\u7528</small></button></div><button class=\"realm-cancel\">\u623b\u308b</button>";worldFrame.append(relicRealmPicker);relicRealmPicker.addEventListener("click",e=>{if(e.target.closest(".realm-cancel")){relicRealmPicker.close();return}const material=e.target.closest("[data-relic-material]");if(material){secretRealmKind="relic-enhance";mapId="secret";player.x=secretFoe.x-130;player.y=secretFoe.y;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector(".world-location").textContent="記憶粉の試練";setObjective("魔物を倒して聖遺物の強化素材を集めよう");say("聖遺物を強化する記憶の粉を求め、専用の試練へ進んだ。");relicRealmPicker.close();saveWorld();return}const b=e.target.closest("[data-relic-set]");if(!b)return;window.selectedSecretSet=b.dataset.relicSet;secretRealmKind="relic";mapId="secret";player.x=secretFoe.x-130;player.y=secretFoe.y;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector(".world-location").textContent="\u523b\u5370\u306e\u8a66\u7df4";setObjective("\u523b\u5370\u306e\u8a66\u7df4\u306e\u9b54\u7269\u3092\u5012\u3057\u3066\u88c5\u5099\u3092\u5f97\u3088\u3046");say("\u9078\u3093\u3060\u8a18\u61b6\u523b\u5370\u306e\u6c17\u914d\u304c\u79d8\u5883\u3092\u6e80\u305f\u3057\u305f\u3002");relicRealmPicker.close();saveWorld()});
  const gearMaterialPicker=document.createElement('dialog');gearMaterialPicker.className='realm-picker';gearMaterialPicker.innerHTML='<h2>装備素材の試練</h2><p>集めたい素材の秘境を選んでください。</p><div class="realm-set-list"><button data-material-realm="enhance">鍛錬坑道 <small>装備強化の鍛錬片</small></button><button data-material-realm="break-weapon">武器突破試練</button><button data-material-realm="break-head">頭具突破試練</button><button data-material-realm="break-body">胴具突破試練</button><button data-material-realm="break-legs">脚具突破試練</button></div><button class="realm-cancel">戻る</button>';worldFrame.append(gearMaterialPicker);gearMaterialPicker.addEventListener('click',e=>{if(e.target.closest('.realm-cancel')){gearMaterialPicker.close();return}const b=e.target.closest('[data-material-realm]');if(!b)return;secretRealmKind=b.dataset.materialRealm;mapId='secret';player.x=secretFoe.x-130;player.y=secretFoe.y;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector('.world-location').textContent=secretRealmKind==='enhance'?'鍛錬坑道':'部位突破試練';setObjective('秘境の魔物を倒して装備素材を集めよう');gearMaterialPicker.close();saveWorld()});
  worldFrame.querySelector('.world-location').textContent='\u5c01\u9396\u3055\u308c\u305f\u53e4\u4ee3\u907a\u8de1';
  const resourceHud = document.querySelector('.resources');
  if (resourceHud) { resourceHud.insertAdjacentHTML('beforeend','<span class="village-coin-chip">◉ <b id="villageCoinCount">'+(window.rpgSave.villageCoins||0)+'</b></span>'); worldFrame.append(resourceHud); }
  window.addEventListener('rpg-growth-updated',()=>{const coin=document.querySelector('#villageCoinCount');if(coin)coin.textContent=window.rpgSave.villageCoins||0});
  // Keep exploration, story, battle, and summons on one persistent game screen.
  const dashboard = document.createElement('div');
  dashboard.className = 'game-dashboard';
  field.after(dashboard);
  dashboard.append(field);
  const panel = document.createElement('aside');
  panel.className = 'quick-panel';
  panel.innerHTML = '<div class="quick-tabs"><button data-quick="story" class="active">\u7269\u8a9e</button><button data-quick="battle">\u6226\u95d8</button><button data-quick="gacha">\u53ec\u559a</button><button data-quick="growth">\u80b2\u6210</button><button data-quick="equipment">\u88c5\u5099</button><button data-quick="bag">\u30d0\u30c3\u30b0</button><button data-quick="team">\u7de8\u6210</button></div><div class="quick-content"><section class="quick-pane" id="quick-story"></section><section class="quick-pane" id="quick-battle"></section><section class="quick-pane" id="quick-gacha"></section><section class="quick-pane growth-pane" id="quick-growth"></section><section class="quick-pane" id="quick-bag"></section><section class="quick-pane" id="quick-team"></section></div>';
  dashboard.append(panel);
  const storySection = document.querySelector('#story');
  const gachaSection = document.querySelector('#gacha');
  const battleSection = document.querySelector('#battle');
  document.querySelector('#quick-story').append(storySection.querySelector('.story-card'));
  document.querySelector('#quick-gacha').append(gachaSection.querySelector('.banner'), gachaSection.querySelector('.summon-actions'), gachaSection.querySelector('#roster'));
  const quickGrowth = document.querySelector('#quick-growth');
  const quickBag=document.querySelector('#quick-bag'),quickTeam=document.querySelector('#quick-team');
  quickGrowth.innerHTML = '<div class="growth-title"><div><small>STATUS / CHAPTER 01</small><h2>\u540d\u3082\u306a\u304d\u5263\u58eb</h2></div><b id="growth-level">Lv.1</b></div><div class="growth-stats"><span>HP <b id="growth-hp">1000</b></span><span>MP <b id="growth-mp">20</b></span><span>\u653b\u6483 <b id="growth-atk">100</b></span><span>\u9b54\u529b <b id="growth-magic">40</b></span><span>\u4f1a\u5fc3\u7387 <b id="growth-crit">0%</b></span><span>\u4f1a\u5fc3\u30c0\u30e1\u30fc\u30b8 <b id="growth-crit-dmg">100%</b></span></div><div class="growth-exp"><div><span>\u7d4c\u9a13\u5024</span><b id="growth-exp-label">0 / 60</b></div><i><span id="growth-exp-bar"></span></i></div><p class="growth-points">\u6280\u80fd\u30dd\u30a4\u30f3\u30c8 <b id="growth-points">0</b>&nbsp;&bull;&nbsp;\u6226\u95d8\u3067\u7d4c\u9a13\u5024\u3092\u5f97\u3066\u30ec\u30d9\u30eb\u30a2\u30c3\u30d7</p><div class="formula-note">\u7269\u7406: \u653b\u6483\u529b \u00d7 \u30b9\u30ad\u30eb\u500d\u7387 \u00d7 \u4f1a\u5fc3\u30c0\u30e1\u30fc\u30b8 - \u76f8\u624b\u306e\u9632\u5fa1\u529b<br>\u9b54\u6cd5: \u9b54\u529b \u00d7 \u9b54\u6cd5\u500d\u7387 \u00d7 \u4f1a\u5fc3\u30c0\u30e1\u30fc\u30b8 - \u76f8\u624b\u306e\u9b54\u6cd5\u9632\u5fa1\u529b<br>\u4f1a\u5fc3\u7387 <span id="growth-formula-crit">0%</span> / \u4f1a\u5fc3\u30c0\u30e1\u30fc\u30b8 <span id="growth-formula-crit-dmg">100%</span></div><h3>\u7fd2\u5f97\u3067\u304d\u308b\u30b9\u30ad\u30eb</h3><div class="skill-list" id="skill-list"></div>';
  const teamView=document.createElement('section');teamView.className='team-view party-select';teamView.innerHTML='<h3>パーティ編成 <small>最大4人</small></h3><p>メンバーを選択してください。主人公を外すこともできます。</p><div class="party-roster"><button type="button" data-party-id="hero">主人公</button><button type="button" data-party-id="lilia">リリア</button><button type="button" data-party-id="kai">カイ</button><button type="button" data-party-id="gald">ガルド</button></div><strong id="party-active"></strong><div class="party-slots"></div><hr><h3>フィールド操作キャラ</h3><p>フィールドを歩くキャラを1人選びます。同行キャラは表示されません。</p><div class="field-roster"><button type="button" data-field-id="hero">主人公</button><button type="button" data-field-id="lilia">リリア</button><button type="button" data-field-id="kai">カイ</button><button type="button" data-field-id="gald">ガルド</button></div>';quickTeam.append(teamView);teamView.addEventListener('click',e=>{const fieldButton=e.target.closest('[data-field-id]');if(fieldButton&&!fieldButton.disabled){window.rpgSave.fieldCharacter=fieldButton.dataset.fieldId;window.rpgSaveGame?.();renderTeamView();return}const b=e.target.closest('[data-party-id]');if(!b||b.disabled)return;const ids=[...(window.rpgSave.partyMembers||['hero'])],id=b.dataset.partyId,next=ids.includes(id)?ids.filter(v=>v!==id):ids.length<4?[...ids,id]:ids;if(!next.length){toast('パーティには1人以上必要です');return}window.rpgSetPartyMembers?.(next)});function renderTeamView(){const s=window.rpgSave,ids=s.partyMembers||['hero'],fieldId=['hero','lilia','kai','gald'].includes(s.fieldCharacter)?s.fieldCharacter:'hero';teamView.querySelectorAll('[data-party-id]').forEach(b=>{const id=b.dataset.partyId,unlocked=id==='hero'||id==='lilia'&&s.liliaJoined||id==='kai'&&s.kaiJoined||id==='gald'&&s.galdJoined;b.disabled=!unlocked;b.classList.toggle('active',ids.includes(id));b.title=unlocked?'クリックで編成を切り替え':'ストーリーで仲間になると編成できます'});teamView.querySelector('#party-active').textContent='編成 '+ids.length+' / 4';teamView.querySelector('.party-slots').innerHTML=Array.from({length:4},(_,i)=>'<span>'+(ids[i]?({hero:s.playerName||'主人公',lilia:'リリア',kai:'カイ',gald:'ガルド'}[ids[i]]):'空き')+'</span>').join('');teamView.querySelectorAll('[data-field-id]').forEach(b=>{const id=b.dataset.fieldId,unlocked=id==='hero'||id==='lilia'&&s.liliaJoined||id==='kai'&&s.kaiJoined||id==='gald'&&s.galdJoined;b.disabled=!unlocked;b.classList.toggle('active',fieldId===id);b.title=unlocked?'タップして操作キャラに設定':'仲間になった後に選べます'})}window.addEventListener('rpg-growth-updated',renderTeamView);window.dispatchEvent(new Event('rpg-growth-updated'))
  quickGrowth.insertAdjacentHTML('beforeend','<section class="lilia-growth"><h3>リリア <small id="lilia-growth-status">未加入</small> <small id="lilia-growth-level">Lv.1</small></h3><div class="growth-stats"><span>HP <b id="lilia-growth-hp">900</b></span><span>MP <b id="lilia-growth-mp">50</b></span><span>攻撃 <b id="lilia-growth-atk">60</b></span><span>魔力 <b id="lilia-growth-magic">20</b></span><span>会心率 <b id="lilia-growth-crit">10%</b></span><span>会心ダメージ <b id="lilia-growth-crit-dmg">110%</b></span></div></section>')
  quickGrowth.insertAdjacentHTML('beforeend','<section class="gald-growth"><h3>\u30ac\u30eb\u30c9 <small id="gald-growth-status">\u672a\u52a0\u5165</small> <small id="gald-growth-level">Lv.1</small></h3><div class="growth-stats"><span>HP <b id="gald-growth-hp">1450</b></span><span>MP <b id="gald-growth-mp">30</b></span><span>\u653b\u6483 <b id="gald-growth-atk">110</b></span><span>\u9b54\u529b <b id="gald-growth-magic">8</b></span></div></section>');
  quickGrowth.insertAdjacentHTML('beforeend','<section class="kai-growth"><h3>&#12459;&#12452; <small id="kai-growth-status">&#26410;&#21152;&#20837;</small> <small id="kai-growth-level">Lv.1</small></h3><div class="growth-stats"><span>HP <b id="kai-growth-hp">1250</b></span><span>MP <b id="kai-growth-mp">25</b></span><span>&#25915;&#25731; <b id="kai-growth-atk">90</b></span><span>&#39764;&#21147; <b id="kai-growth-magic">5</b></span></div></section>');;
  const equipmentScreen=document.createElement('section');equipmentScreen.className='equipment-screen';equipmentScreen.innerHTML='<header class="equipment-header"><div><small>INVENTORY / EQUIPMENT</small><h2>\u88c5\u5099</h2></div><button class="equipment-close">&times;</button></header><div class="equipment-characters" id="equipmentCharacters"></div><div class="equipment-categories"><button data-slot="weapon" class="active">\u6b66\u5668</button><button data-slot="head">\u982d</button><button data-slot="body">\u80f4\u4f53</button><button data-slot="legs">\u4e0b\u534a\u8eab</button></div><div class="equipment-layout"><div class="gear-grid" id="gearGrid"></div><article class="gear-detail" id="gearDetail"></article></div>';
  home.append(equipmentScreen);let selectedGearSlot='weapon',selectedGearId=null,selectedGearOwner='hero';const gearLabels={weapon:'\u6b66\u5668',head:'\u982d',body:'\u80f4\u4f53',legs:'\u4e0b\u534a\u8eab'};
  equipmentScreen.insertAdjacentHTML('beforeend','<section class="bag-view"><h3>&#25345;&#12385;&#29289;</h3><div class="bag-materials"></div><h3>&#35013;&#20633;&#21697;</h3><div class="bag-gear"></div></section>');const bagView=equipmentScreen.querySelector('.bag-view');quickBag.append(bagView);
  const gearSvg=(slot,id='')=>{const palette={black:['#d8d4c8','#777c82','#34343a'],iron:['#e3e7df','#a8b2b4','#555c63'],ashen:['#f0c987','#cf7548','#594038'],abyss:['#e2d6ff','#9778d5','#382c52'],wolf:['#e7ded0','#a3a38f','#51493e'],wisp:['#a8efff','#54a8dd','#396a91'],grave:['#e6e0d3','#aaa18d','#56524e'],frost:['#cbf5ff','#79d6ee','#4a718b']},c=palette[id]||palette.black,weapon=id==='wisp'||id==='frost'?'<path d="M22 52 43 14" stroke="'+c[0]+'" stroke-width="5"/><path d="M22 52 43 14" stroke="'+c[1]+'" stroke-width="2"/><path d="M39 14q5-13 13-3 2 8-8 11-7-1-5-8" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="2"/><circle cx="46" cy="13" r="3" fill="#fff"/><path d="m17 48 10 7m-14-2 10 8" stroke="'+c[2]+'" stroke-width="4" stroke-linecap="round"/>':id==='wolf'?'<path d="m13 50 24-36 7 5-24 36zM31 53 49 23l7 5-18 29z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="2"/><path d="m11 46 12 8m-15-2 12 9m18-13 8 5" stroke="'+c[2]+'" stroke-width="4" stroke-linecap="round"/>':id==='grave'?'<path d="m14 52 24-43 13 7-21 43z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="2"/><path d="m36 17 13 7-5 9-13-7z" fill="'+c[2]+'" stroke="'+c[0]+'" stroke-width="2"/><path d="m11 46 13 9m-16-2 12 9" stroke="'+c[2]+'" stroke-width="4" stroke-linecap="round"/>':'<path d="M13 51 43 10l12 10-34 39z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="2"/><path d="m17 47 28-34 4 5-29 35z" fill="'+c[0]+'"/><path d="m40 13 8-8 12 10-8 9z" fill="'+c[2]+'" stroke="'+c[0]+'" stroke-width="2"/><path d="m12 45 12 10m-16-3 12 10" stroke="'+c[2]+'" stroke-width="4" stroke-linecap="round"/><path d="m22 40 5 4" stroke="#fff" stroke-width="2"/>';const armor={head:'<path d="M13 43Q15 12 32 12t19 31l-9 7H22z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="3"/><path d="M11 43h42v8H11zM25 18h14" fill="'+c[2]+'" stroke="'+c[0]+'" stroke-width="2"/>',body:'<path d="m23 13 9 7 9-7 14 10-8 12-6-4v21H23V31l-6 4-8-12z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="3"/><path d="M27 23h10v25H27z" fill="'+c[2]+'"/>',legs:'<path d="m17 12 15 5 15-5 5 43H35l-3-23-4 23H12z" fill="'+c[1]+'" stroke="'+c[0]+'" stroke-width="3"/><path d="M16 45h14m8 0h13" stroke="'+c[2]+'" stroke-width="4"/>'};return '<svg viewBox="0 0 64 64" aria-hidden="true" class="gear-art '+slot+'"><defs><linearGradient id="blade-'+slot+'-'+id+'" x1="0" y1="1" x2="1" y2="0"><stop stop-color="'+c[2]+'"/><stop offset=".5" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[0]+'"/></linearGradient></defs><g stroke-linecap="round" stroke-linejoin="round">'+(slot==='weapon'?weapon:armor[slot]||armor.head)+'</g></svg>'};
  const lootDialog=document.createElement('dialog');lootDialog.className='loot-dialog';lootDialog.innerHTML='<header><small>FIELD REWARD</small><button type="button" aria-label="\u9589\u3058\u308b">\u00d7</button></header><h2>\u6226\u5229\u54c1</h2><div class="loot-card"><div class="loot-art"></div><div><small class="loot-slot"></small><strong class="loot-name"></strong><span class="loot-set"></span></div></div><p>\u30d0\u30c3\u30b0\u306b\u8ffd\u52a0\u3057\u307e\u3057\u305f</p><button type="button" class="loot-confirm">\u53d7\u3051\u53d6\u308b</button>';document.body.append(lootDialog);const closeLoot=()=>lootDialog.close();lootDialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',closeLoot));function showLootReward(r){if(!r)return;const art=lootDialog.querySelector('.loot-art'),slot=lootDialog.querySelector('.loot-slot'),name=lootDialog.querySelector('.loot-name'),set=lootDialog.querySelector('.loot-set');if(r.material){art.innerHTML='<span class="relic-loot-icon">✧</span>';slot.textContent='秘境素材';name.textContent=r.name;set.textContent='所持数に追加しました'}else if(r.relic&&r.item){art.innerHTML='<span class="relic-loot-icon">\u2726</span>';slot.textContent=window.rpgRelicSlots?.[r.item.slot]||'';name.textContent=r.item.name;set.textContent=(window.rpgRelicSets?.[r.item.set]?.name||r.set||'')+'\u30bb\u30c3\u30c8'}else{art.innerHTML=gearSvg(r.slot,r.id);slot.textContent=gearLabels[r.slot]||'';name.textContent=r.name;set.textContent=r.set+'\u30bb\u30c3\u30c8'}lootDialog.showModal()}
  function renderBag(){const v=quickBag.querySelector('.bag-view'),inv=window.rpgSave.inventory,labels={relicDust:'記憶の粉',grain:'穀物',root:'根菜',expCore:'\u7d4c\u9a13\u6838',ashShard:'\u7070\u7247',herb:'\u85ac\u8349',mushroom:'\u7070\u8338',meal:'\u4fdd\u5b58\u98df',wood:'\u6728\u6750',stone:'\u77f3\u6750',gearOre:'鍛錬片',breakWeapon:'武器突破素材',breakHead:'頭具突破素材',breakBody:'胴具突破素材',breakLegs:'脚具突破素材'};v.querySelector('.bag-materials').innerHTML=Object.entries(labels).map(([id,label])=>'<div class="bag-item"><span>'+label+'</span><b>'+Number(inv[id]||0)+'</b></div>').join('');v.querySelector('.bag-gear').innerHTML=(window.rpgSave.ownedGear||[]).map(key=>{const [slot,id]=key.split(':'),item=window.rpgGear[slot]?.[id];return item?'<div class="bag-gear-card">'+gearSvg(slot,id)+'<span>'+item.name+'<small>'+gearLabels[slot]+' / '+Number(window.rpgSave.gearCounts?.[key]||1)+'</small></span></div>':''}).join('')||'<p class="bag-empty">\u88c5\u5099\u306f\u307e\u3060\u3042\u308a\u307e\u305b\u3093</p>';let relicSection=v.querySelector('.bag-relics');if(!relicSection){relicSection=document.createElement('section');relicSection.className='bag-relics';v.append(relicSection)}const relics=window.rpgSave.relicInventory||[];relicSection.innerHTML='<h3>\u8a18\u61b6\u523b\u5370 ('+relics.length+')</h3>'+ (relics.length?relics.map(item=>'<div class="bag-item"><span>'+((window.rpgRelicSets?.[item.set]?.name)||item.set)+' / '+(window.rpgRelicSlots?.[item.slot]||item.slot)+'</span><b>'+((window.rpgRelicStatNames||{})[item.main]||item.main)+' +'+item.stats[item.main]+'</b></div>').join(''):'<p class="bag-empty">\u8a18\u61b6\u523b\u5370\u306f\u307e\u3060\u3042\u308a\u307e\u305b\u3093</p>')}
  function openBag(){renderBag()}window.addEventListener('rpg-growth-updated',openBag);
  function renderEquipment(){
    const screenScrollTop=equipmentScreen.scrollTop,gridScrollTop=equipmentScreen.querySelector('#gearGrid').scrollTop;
    const s=window.rpgSave,gear=window.rpgGear,ownerGear=selectedGearOwner==='hero'?s.equipment:s.companionEquipment[selectedGearOwner],stats=selectedGearOwner==='hero'?s:window.rpgGetCompanionStats(selectedGearOwner,s.characterLevels?.[selectedGearOwner]||s.level),equippedId=s.equippedGearInstances?.[selectedGearOwner]?.[selectedGearSlot];
    const owners=[['hero',s.playerName||'主人公',true],['lilia','リリア',s.liliaJoined],['kai','カイ',s.kaiJoined],['gald','ガルド',s.galdJoined]];equipmentScreen.querySelector('#equipmentCharacters').innerHTML=owners.filter(x=>x[2]).map(([id,name])=>'<button type="button" data-gear-owner="'+id+'" class="'+(id===selectedGearOwner?'active':'')+'">'+name+' <small>Lv.'+(id==='hero'?s.level:(s.characterLevels?.[id]||s.level))+'</small></button>').join('');
    const list=(s.gearInstances||[]).filter(v=>v.slot===selectedGearSlot&&gear[selectedGearSlot]?.[v.gearId]);if(!list.some(v=>v.instanceId===selectedGearId))selectedGearId=equippedId||list[0]?.instanceId||null;
    equipmentScreen.querySelector('#gearGrid').innerHTML=list.map(v=>{const item=gear[selectedGearSlot][v.gearId],holder=Object.entries(s.equippedGearInstances||{}).find(([,slots])=>slots[selectedGearSlot]===v.instanceId)?.[0],holderName=holder?({hero:s.playerName||'主人公',lilia:'リリア',kai:'カイ'}[holder]):'未装備',lv=v.breakthrough*10+v.enhance;return '<button class="gear-card '+(selectedGearId===v.instanceId?'selected':'')+'" data-gear-id="'+v.instanceId+'"><span class="gear-icon">'+gearSvg(selectedGearSlot,v.gearId)+'</span><b>'+item.name+'</b><small>'+holderName+' / 強化 +'+lv+'</small><i>'+(item.atk?'攻撃 +'+item.atk:'HP +'+(item.hp||0))+'</i></button>'}).join('')||'<p class="bag-empty">この部位の装備はありません</p>';
    const instance=list.find(v=>v.instanceId===selectedGearId)||list[0],item=instance?gear[selectedGearSlot][instance.gearId]:gear[selectedGearSlot][ownerGear[selectedGearSlot]],setCounts=stats.gearSetCounts||s.gearSetCounts||{},level=instance?instance.breakthrough*10+instance.enhance:0,holder=instance&&Object.entries(s.equippedGearInstances||{}).find(([,slots])=>slots[selectedGearSlot]===instance.instanceId)?.[0],matKey='break'+selectedGearSlot[0].toUpperCase()+selectedGearSlot.slice(1),oreCost=instance?1+Math.floor(level/5):1;
    if(!item){equipmentScreen.querySelector('#gearDetail').innerHTML='<p>装備を選択してください</p>';return}
    equipmentScreen.querySelector('#gearDetail').innerHTML='<div class="detail-item"><div class="detail-icon">'+gearSvg(selectedGearSlot,instance?.gearId||ownerGear[selectedGearSlot])+'</div><div><small>'+gearLabels[selectedGearSlot]+' / '+(holder?({hero:s.playerName||'主人公',lilia:'リリア',kai:'カイ'}[holder]):'未装備')+'</small><h3>'+item.name+'</h3></div></div><p class="gear-description">強化レベル '+level+' / '+(item.atk?'攻撃力 +'+item.atk:'最大HP +'+(item.hp||0))+'</p><div class="gear-stats"><span>HP <b>'+stats.maxHp+'</b></span><span>物理攻撃 <b>'+stats.atk+'</b></span><span>魔法攻撃 <b>'+stats.magic+'</b></span><span>会心率 <b>'+Math.round(stats.critRate*100)+'%</b></span></div><h4>強化素材</h4><p>鍛錬片 '+Number(s.inventory.gearOre||0)+' / 次の強化 '+oreCost+'個</p><button class="gear-enhance" '+(!instance||instance.enhance>=10||instance.breakthrough>=10||s.inventory.gearOre<oreCost?'disabled':'')+'>装備を強化 (+1)</button><p>突破素材 '+Number(s.inventory[matKey]||0)+'個 / 強化10ごとに突破</p><button class="gear-breakthrough" '+(!instance||instance.enhance<10||instance.breakthrough>=10||!s.inventory[matKey]?'disabled':'')+'>限界突破</button><h4>このキャラの装備</h4><div class="equipped-slots">'+Object.keys(gearLabels).map(slot=>'<span>'+gearLabels[slot]+'<b>'+gear[slot][(selectedGearOwner==='hero'?s.equipment:s.companionEquipment[selectedGearOwner])[slot]].name+'</b></span>').join('')+'</div><section class="gear-set-info"><b>セット効果</b>'+Object.entries(window.rpgGearSets||{}).map(([id,set])=>{const count=Number(setCounts[id]||0);return '<p class="'+(count>=2?'active':'')+'"><strong>'+set.name+' ('+count+'/4)</strong><br>2個: '+set.twoLabel+'<br>4個: '+set.fourLabel+'</p>'}).join('')+'</section><button class="gear-equip" '+(!instance||holder===selectedGearOwner? 'disabled':'')+'>装備する</button>';
    equipmentScreen.scrollTop=screenScrollTop;equipmentScreen.querySelector('#gearGrid').scrollTop=gridScrollTop;
  }
  equipmentScreen.querySelector('#equipmentCharacters').addEventListener('click',e=>{const btn=e.target.closest('[data-gear-owner]');if(!btn)return;selectedGearOwner=btn.dataset.gearOwner;selectedGearId=null;renderEquipment()});equipmentScreen.querySelector('.equipment-categories').addEventListener('click',e=>{const btn=e.target.closest('[data-slot]');if(!btn)return;selectedGearSlot=btn.dataset.slot;selectedGearId=window.rpgSave.equippedGearInstances?.[selectedGearOwner]?.[selectedGearSlot];equipmentScreen.querySelectorAll('[data-slot]').forEach(x=>x.classList.toggle('active',x===btn));renderEquipment()});equipmentScreen.querySelector('#gearGrid').addEventListener('click',e=>{const card=e.target.closest('[data-gear-id]');if(card){selectedGearId=card.dataset.gearId;renderEquipment()}});equipmentScreen.querySelector('#gearDetail').addEventListener('click',e=>{if(e.target.closest('.gear-level-up')){window.rpgLevelUpCharacter?.(selectedGearOwner);renderEquipment();renderGrowthPanel()}if(e.target.closest('.gear-level-up')){window.rpgLevelUpCharacter?.(selectedGearOwner);renderEquipment();renderGrowthPanel()}if(e.target.closest('.gear-equip')&&selectedGearId)window.rpgEquipGear(selectedGearSlot,selectedGearId,selectedGearOwner);if(e.target.closest('.gear-enhance')&&selectedGearId)window.rpgEnhanceGear(selectedGearId);if(e.target.closest('.gear-breakthrough')&&selectedGearId)window.rpgBreakthroughGear(selectedGearId);if(e.target.closest('.gear-enhance, .gear-breakthrough')){renderEquipment();renderBag()}});equipmentScreen.querySelector('.equipment-close').addEventListener('click',()=>equipmentScreen.classList.remove('visible'));
  function renderGrowthPanel(){
    const s=window.rpgSave;if(!s)return;quickGrowth.querySelector('#growth-level').textContent='Lv.'+s.level;
    quickGrowth.querySelector('#growth-hp').textContent=s.maxHp;
    quickGrowth.querySelector('#growth-mp').textContent=s.maxMp;
    quickGrowth.querySelector('#growth-atk').textContent=s.atk;quickGrowth.querySelector('#growth-magic').textContent=s.magic;quickGrowth.querySelector('#growth-crit').textContent=(Math.round(s.critRate*1000)/10)+'%';quickGrowth.querySelector('#growth-crit-dmg').textContent=(Math.round(s.critDamage*1000)/10)+'%';quickGrowth.querySelector('#growth-formula-crit').textContent=(Math.round(s.critRate*1000)/10)+'%';quickGrowth.querySelector('#growth-formula-crit-dmg').textContent=(Math.round(s.critDamage*1000)/10)+'%';
    quickGrowth.querySelector('#growth-exp-label').textContent=s.exp+' / '+s.expNext;
    quickGrowth.querySelector('#growth-exp-bar').style.width=Math.min(100,s.exp/s.expNext*100)+'%';
    quickGrowth.querySelector('#growth-points').textContent=s.skillPoints;quickGrowth.querySelector('.growth-title h2').textContent=s.playerName||'名もなき剣士';
    const l=window.rpgLiliaStats(s.characterLevels?.lilia||s.level);const k=window.rpgKaiStats(s.characterLevels?.kai||s.level);const g=window.rpgGaldStats(s.characterLevels?.gald||s.level);quickGrowth.querySelector('#gald-growth-status').textContent=s.galdJoined?'\u4ef2\u9593':'\u672a\u52a0\u5165';quickGrowth.querySelector('#gald-growth-level').textContent='Lv.'+g.level;quickGrowth.querySelector('#gald-growth-hp').textContent=g.maxHp;quickGrowth.querySelector('#gald-growth-mp').textContent=g.maxMp;quickGrowth.querySelector('#gald-growth-atk').textContent=g.atk;quickGrowth.querySelector('#gald-growth-magic').textContent=g.magic;quickGrowth.querySelector('#kai-growth-status').textContent=s.kaiJoined?'\u4ef2\u9593':'\u672a\u52a0\u5165';quickGrowth.querySelector('#kai-growth-level').textContent='Lv.'+k.level;quickGrowth.querySelector('#kai-growth-hp').textContent=k.maxHp;quickGrowth.querySelector('#kai-growth-mp').textContent=k.maxMp;quickGrowth.querySelector('#kai-growth-atk').textContent=k.atk;quickGrowth.querySelector('#kai-growth-magic').textContent=k.magic;quickGrowth.querySelector('#lilia-growth-status').textContent=s.liliaJoined?'仲間':'初戦で加入';quickGrowth.querySelector('#lilia-growth-level').textContent='Lv.'+l.level;quickGrowth.querySelector('#lilia-growth-hp').textContent=l.maxHp;quickGrowth.querySelector('#lilia-growth-mp').textContent=l.maxMp;quickGrowth.querySelector('#lilia-growth-atk').textContent=l.atk;quickGrowth.querySelector('#lilia-growth-magic').textContent=l.magic;quickGrowth.querySelector('#lilia-growth-crit').textContent=(l.critRate*100)+'%';quickGrowth.querySelector('#lilia-growth-crit-dmg').textContent=(Math.round(l.critDamage*1000)/10)+'%';
    quickGrowth.querySelector('#skill-list').innerHTML=window.rpgSkills.map(skill=>{
      const learned=s.learnedSkills.includes(skill.id),equipped=s.equippedSkill===skill.id,available=s.level>=skill.level&&s.skillPoints>=skill.points;
      const action=['lilia','kai'].includes(skill.owner)?'<button disabled>仲間専用・習得済み</button>':learned?'<button data-equip-skill="'+skill.id+'" '+(equipped?'disabled':'')+'>'+(equipped?'\u88c5\u5099\u4e2d':'\u30bb\u30c3\u30c8')+'</button>':available?'<button data-learn-skill="'+skill.id+'">\u7fd2\u5f97 ('+skill.points+' SP)</button>':'<button disabled>'+(s.level<skill.level?'Lv.'+skill.level+'\u3067\u89e3\u653e':'SP\u4e0d\u8db3')+'</button>'
      return '<article class="skill-card '+(learned?'learned':'locked')+'"><div><strong>'+skill.name+'</strong><small>\u5fc5\u8981Lv '+skill.level+' / '+(skill.type==='magic'?'\u9b54\u6cd5':'\u7269\u7406')+' / MP '+skill.mp+'</small><p>'+skill.desc+'</p></div>'+action+'</article>';
    }).join('');
  }
  quickGrowth.addEventListener('click',e=>{const learn=e.target.closest('[data-learn-skill]'),equip=e.target.closest('[data-equip-skill]');if(learn)window.rpgLearnSkill(learn.dataset.learnSkill);if(equip)window.rpgEquipSkill(equip.dataset.equipSkill);renderGrowthPanel()});
  window.addEventListener('rpg-growth-updated',renderGrowthPanel);window.addEventListener('rpg-growth-updated',renderEquipment);window.addEventListener('rpg-companion-joined',renderGrowthPanel);window.addEventListener('rpg-player-name-changed',renderGrowthPanel);renderGrowthPanel();
  const quickBattle = document.querySelector('#quick-battle');
  const battleStage = battleSection.querySelector('.battlefield');
  const battleBottom = battleSection.querySelector('.battle-bottom');
  const battleHero = document.createElement('canvas');
  battleHero.className = 'battle-hero-stand'; battleHero.width = 240; battleHero.height = 300; battleHero.setAttribute('aria-label','主人公');
  battleStage.append(battleBottom,battleHero);
  battleSection.classList.remove('screen','active');battleSection.classList.add('battle-shell');battleSection.append(battleSection.querySelector('.battle-head'),battleStage);quickBattle.append(battleSection);
  storySection.remove(); gachaSection.remove();
  document.querySelector('.home-lower')?.remove();
  document.querySelector('#chapterCards')?.remove();
  const quickPanes = [...document.querySelectorAll('.quick-pane')];
  const encounterOverlay = document.createElement('div');
  encounterOverlay.className = 'encounter-overlay';
  encounterOverlay.innerHTML = '<section class="encounter-window"><button class="encounter-close" type="button">× 閉じる</button><div class="encounter-body"></div></section>';
  home.append(encounterOverlay);
  const encounterBody = encounterOverlay.querySelector('.encounter-body');
  quickPanes.forEach(p => encounterBody.append(p));
  encounterOverlay.addEventListener('click', e => { if (e.target === encounterOverlay || e.target.closest('.encounter-close')) { if(encounterOverlay.classList.contains('battle-open'))return; encounterOverlay.classList.remove('visible'); } });
  const prologue = document.createElement('div');
  prologue.className = 'prologue-overlay'+(window.rpgSave?.playerName?'':' visible');
  prologue.innerHTML = '<section class="prologue-box"><small>CHAPTER 01 / ASHEN VILLAGE</small><div class="dialogue-layout"><canvas class="dialogue-portrait" width="150" height="180" aria-label="話している人物"></canvas><div class="dialogue-copy"><h2></h2><p></p></div></div><button type="button" class="primary">次へ <span>▶</span></button></section>';
  home.append(prologue);
  const nameEntry = document.createElement('label');
  nameEntry.className = 'prologue-name-entry';
  nameEntry.hidden = true;
  nameEntry.innerHTML = 'あなたの名前 <input id="prologueHeroName" type="text" maxlength="12" autocomplete="nickname" placeholder="名前を入力">';
  prologue.querySelector('.dialogue-copy').append(nameEntry);
  const heroNameInput = nameEntry.querySelector('input');
  const HERO_LABEL = '名もなき剣士';
  const opening = [
    ['名もなき剣士', '冷たい石床の上で、あなたは目を覚ました。手には見覚えのない黒い剣。自分の名前も、ここへ来た理由も思い出せない。'],
    ['遺跡の少女', '「……やっと目覚めたんだね」少女はリリアと名乗った。地上では、太陽が黒く染まった災厄『灰の夜』から、すでに300年が過ぎていた。'],
    ['リリア', '「あなたは、この世界を滅ぼした存在を倒すために作られた剣士なの」その言葉を遮るように石扉が砕け、魔物が遺跡へなだれ込んだ。黒い剣を握り、戦いに備えよう。'],
    ['リリア', '……もう魔物が来る。戦いの前に、あなたの名前を教えて。']
  ];
  const chapterDialogues = {
    afterFirstBattle: [[HERO_LABEL,'敵を倒せた……。リリア、助けてくれてありがとう。'],['リリア','ううん。でも、ここはまだ危険だよ。遺跡の奥から、別の魔物が来るかもしれない。'],[HERO_LABEL,'ここに留まるのは危ない。地上へ出よう。'],['リリア','出口はあの石段の先。外には小さな村があるの。そこで、あなたの剣のことを話すね。'],['リリア','足元に気をつけて。外へ出たら、まずガルドを探そう。'],[HERO_LABEL,'これからも一緒に来て、戦ってくれるか。'],['リリア','もちろん。仲間として一緒に行くよ。ファイアボールで援護するね。'],[HERO_LABEL,'よし、二人で手がかりを探そう。']],
    lilia: [
      ['リリア','歩ける？　あなたは祭壇のそばで眠っていたの。黒い剣だけが、ずっとあなたを待っていたみたいに残されていた。'],
      ['名もなき剣士','俺を知っているのか。どうして、ここにいた？'],
      ['リリア','わからない。私が覚えているのは、あなたを目覚めさせることだけ。地上へ出れば、何か思い出せるかもしれない。'],
      ['リリア','でも、石門の向こうから灰喰いが来る。剣が近づくと、あいつらはひどく興奮するの。気をつけて。']
    ],
    gald: [
      ['ガルド','あの魔物を退けたのはお前か。俺はガルド、城塞騎士団の生き残りだ。'],
      ['名もなき剣士','村はなぜ、こんな姿に？'],
      ['ガルド','灰の夜から三百年。ここは「灰に沈む村」と呼ばれている。人々は食料庫の地下に身を隠しているが、魔物が道を塞いだ。'],
      ['ガルド','村を救うには、まず生存者を集め、教会跡の鐘を鳴らす。鐘の音があれば、地下にいる者たちへ合図を送れる。'],
      ['ガルド','一人では危険だ。星のかけらで仲間を呼べる術を教える。誰を頼るかは、お前が決めろ。' ],
      ['ガルド','カイ、遺跡から来た二人と一緒に行け。村の道を知っているのはお前だ。'],
      ['カイ','カイだ。剣なら任せてくれ。魔法のリリアと、前衛の俺で道を切り開こう。']
    ],
    survivor: [
      ['村人','鐘楼へ向かう道に、灰色の鎧を着た大きな魔物がいた。そいつが現れてから、魔物たちが村へ押し寄せたんだ。'],
      ['名もなき剣士','その魔物は、黒い剣を見ていたか？'],
      ['村人','ああ。まるで剣を知っているように、こちらを指さしていた。……頼む、鐘楼の道を取り戻してくれ。']
    ],
    traces: [
      [['村人','この足跡は鐘楼ではなく、古い教会へ続いている。魔物は何かを探していたのかもしれない。']],
      [['リリア','この壁の印……古文書にあった封印と同じ形。鐘楼の地下へ入る鍵になりそう。']],
      [['名もなき剣士','この剣が近づくと、灰が逆巻いている。魔物は俺を追っているんじゃない。剣の中の何かを恐れている。']]
    ],
    elder: [
      ['老婆','教会の地下には、灰の夜より前の記録が隠されている。あの剣を持つ人が来たら渡せと、先祖から言い伝えられてきた。'],
      ['名もなき剣士','俺を待っていた人がいたのか。'],
      ['老婆','待っていたのはあなたではなく、その剣かもしれないね。古文書を読めば、鐘楼の魔物がなぜあなたを狙うのか、手がかりが見つかるだろう。']
    ],
    manuscript: [
      ['リリア','これは灰の夜の記録……「黒き剣は、天より降りた声を断つため鍛えられた」とある。'],
      ['ガルド','神の声を断つ剣だと？　そんなものが本当に存在するなら、騎士団が知らないはずはない。'],
      ['名もなき剣士','この剣を作ったのは誰だ。俺は何者なんだ。'],
      ['リリア','答えはない。でも続きに、鐘楼の封印を解く言葉が記されている。あの魔物を止めれば、村人を助けられる。']
    ],
    bossIntro: [
      ['灰鎧の将','その剣を、まだ持っていたか。三百年経っても、役目を忘れぬとはな。'],
      ['名もなき剣士','俺を知っているのか。お前は何者だ？'],
      ['灰鎧の将','思い出すな。思い出せば、また世界を灰にする。剣を渡せ。村人は見逃してやろう。'],
      ['リリア','信じないで。あいつは、村人を鐘楼に閉じ込めている！'],
      ['灰鎧の将','ならば、ここで終わらせる。']
    ],
    bellGuard: [
      ['ガルド','鐘楼の守りがまだ残っている。あれを倒せば、地下の人たちへ合図を送れる。'],
      ['リリア','鐘が鳴ったら、村の人たちを逃がすの。灰鎧の将は私たちが引きつける。'],
      ['名もなき剣士','やろう。村を、そしてこの剣が隠しているものを確かめる。']
    ],
    ending: [
      ['灰鎧の将','なぜ……剣が、主の声に応えない……'],
      ['ガルド','鐘楼の魔物が倒れたぞ！　地下のみんな、もう出てきていい！'],
      ['老婆','古文書の最後に、まだ一行あるよ。「剣士が目覚めたなら、神々もまた目覚める」……。'],
      ['リリア','この村は救われた。でも、あなたの剣が何のために作られたのかは、まだわからない。'],
      ['名もなき剣士','なら、確かめに行こう。俺の記憶も、この世界で起きたことも。']
    ]
  };
  let openingIndex = 0;
  let activePages = opening, dialogueDone = null;
  const portraitCanvas = prologue.querySelector('.dialogue-portrait');
  const portraitCtx = portraitCanvas.getContext('2d');
  const portraits = { '\u30ab\u30a4': {x:20,y:330,w:100,h:140},
    '名もなき剣士': {x:680,y:90,w:80,h:150}, 'リリア': {x:20,y:90,w:105,h:155}, 'ガルド': {x:365,y:90,w:105,h:155},
    '村人': {x:10,y:586,w:82,h:145}, '老婆': {x:1060,y:586,w:112,h:145}, '灰喰い': {x:10,y:858,w:80,h:82}, '灰鎧の将': {x:680,y:90,w:90,h:155}
  };
  function drawSpeaker(name) {
    portraitCtx.clearRect(0,0,150,180);
    if(name===HERO_LABEL||name===window.rpgSave?.playerName){
      const heroSheet=window.protagonistSheet;
      if(heroSheet?.complete&&heroSheet.naturalWidth)portraitCtx.drawImage(heroSheet,400,26,158,222,12,0,126,174);
      else if(characterArt)portraitCtx.drawImage(characterArt,680,90,80,150,12,0,126,174);
      return;
    }
    const crop=portraits[name]||portraits['村人'];
    if(characterArt) portraitCtx.drawImage(characterArt,crop.x,crop.y,crop.w,crop.h,8,0,134,166);
  }
  function syncStoryPortrait() {
    const canvas=document.querySelector('#storyPortrait');
    if(!canvas)return;
    const title=document.querySelector('#storyTitle')?.textContent||'';
    const speaker=title.includes('リリア')||title.includes('侵入')?'リリア':HERO_LABEL;
    if(speaker===HERO_LABEL&&window.protagonistSheet?.complete&&window.protagonistSheet.naturalWidth){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=false;c.drawImage(window.protagonistSheet,400,26,158,222,0,0,canvas.width,canvas.height);const name=document.querySelector('#storySpeaker');if(name)name.textContent=window.rpgSave?.playerName||HERO_LABEL;return;}
    if(!characterArt)return;
    const crop=portraits[speaker];
    const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(characterArt,crop.x,crop.y,crop.w,crop.h,0,0,canvas.width,canvas.height);
    const name=document.querySelector('#storySpeaker');if(name)name.textContent=speaker;
  }
  window.addEventListener('rpg-player-name-changed',syncStoryPortrait);
  function playDialogue(pages, done) { activePages=pages.map(page=>[page[0]===HERO_LABEL?(window.rpgSave?.playerName||HERO_LABEL):page[0],page[1]]); openingIndex=0; dialogueDone=done||null; showOpening(); prologue.classList.add('visible'); held.clear(); }
  const showOpening = () => {
    const page=activePages[openingIndex];
    const speaker=page[0]===HERO_LABEL?(window.rpgSave?.playerName||HERO_LABEL):page[0];
    prologue.querySelector('h2').textContent=speaker;
    prologue.querySelector('p').textContent=page[1];
    drawSpeaker(speaker);
    const asksForName=activePages===opening&&openingIndex===opening.length-1;
    nameEntry.hidden=!asksForName;
    if(asksForName){heroNameInput.value=window.rpgSave?.playerName||'';heroNameInput.focus();}
    prologue.querySelector('button').innerHTML=openingIndex===activePages.length-1?'冒険を始める <span>▶</span>':'次へ <span>▶</span>';
  };
  showOpening();
  if(window.rpgSave?.playerName)prologue.classList.remove('visible');
  prologue.querySelector('button').addEventListener('click', () => {
    if(activePages===opening&&openingIndex===opening.length-1){const name=heroNameInput.value.replace(/[<>]/g,'').trim().slice(0,12);if(!name){heroNameInput.focus();heroNameInput.setCustomValidity('名前を入力してください');heroNameInput.reportValidity();return;}heroNameInput.setCustomValidity('');if(!window.rpgSetPlayerName?.(name)){heroNameInput.focus();return;}}
    if (++openingIndex < activePages.length) showOpening();
    else {
      prologue.classList.remove('visible');
      const done=dialogueDone; dialogueDone=null; activePages=opening;
      if(done) done();
      else { storyMet=true; chapterStage=1; setObjective('リリアに話しかけ、遺跡の出口を探そう'); say('リリア「立てる？ この先に出口がある。でも、魔物が近くまで来ているみたい……」'); }
    }
  });
  const joystick = document.createElement('div');
  joystick.className = 'mobile-joystick'; joystick.setAttribute('aria-label', 'スティックで移動');
  joystick.innerHTML = '<span class="joystick-base"></span><span class="joystick-knob"></span>';
  field.querySelector('.touch-pad').after(joystick);
  const stickZone=document.createElement('div');stickZone.className='mobile-stick-zone';stickZone.setAttribute('aria-hidden','true');worldFrame.append(stickZone);
  const joystickKnob = joystick.querySelector('.joystick-knob');
  const joystickState = {x:0,y:0,pointer:null,floating:false};
  const resetJoystick = () => { joystickState.x=0; joystickState.y=0; joystickState.pointer=null; joystickKnob.style.transform='translate(-50%,-50%)';if(joystickState.floating){joystick.style.left='';joystick.style.top='';joystick.style.right='';joystick.style.bottom='';joystick.style.position='';joystickState.floating=false} };
  joystick.addEventListener('pointerdown', e => { e.preventDefault(); joystickState.pointer=e.pointerId; joystick.setPointerCapture(e.pointerId); moveJoystick(e); });
  joystick.addEventListener('pointermove', e => { if(joystickState.pointer===e.pointerId) moveJoystick(e); });
  joystick.addEventListener('pointerup', resetJoystick);
  joystick.addEventListener('pointercancel', resetJoystick);
  stickZone.addEventListener('pointerdown',e=>{if(e.clientX>window.innerWidth/2)return;e.preventDefault();joystickState.pointer=e.pointerId;joystickState.floating=true;joystick.style.position='fixed';joystick.style.left=Math.max(4,Math.min(window.innerWidth/2-96,e.clientX-64))+'px';joystick.style.top=Math.max(4,Math.min(window.innerHeight-136,e.clientY-64))+'px';joystick.style.right='auto';joystick.style.bottom='auto';stickZone.setPointerCapture(e.pointerId);moveJoystick(e)});
  stickZone.addEventListener('pointermove',e=>{if(joystickState.pointer===e.pointerId)moveJoystick(e)});
  stickZone.addEventListener('pointerup',resetJoystick);stickZone.addEventListener('pointercancel',resetJoystick);
  function moveJoystick(e) {
    const rect=joystick.getBoundingClientRect(), radius=rect.width*.34;
    const dx=e.clientX-(rect.left+rect.width/2), dy=e.clientY-(rect.top+rect.height/2), distance=Math.hypot(dx,dy), scale=distance>radius?radius/distance:1;
    joystickState.x=dx*scale/radius; joystickState.y=dy*scale/radius;
    joystickKnob.style.transform=`translate(calc(-50% + ${dx*scale}px),calc(-50% + ${dy*scale}px))`;
  }
  function selectQuick(id, open = true) {
    const chosen = ['gacha','battle','growth','bag','team'].includes(id) ? id : 'story';
    quickPanes.forEach(p => p.classList.toggle('active', p.id === 'quick-' + chosen));
    document.querySelectorAll('[data-quick]').forEach(b => b.classList.toggle('active', b.dataset.quick === chosen));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.screen === chosen));
    if (open) { held.clear(); encounterOverlay.classList.add('visible'); }
    encounterOverlay.classList.toggle('battle-open',chosen==='battle');
    if(chosen==='story')syncStoryPortrait();
    if (chosen === 'battle' && !battle.started) startBattle();
  }
  window.rpgOpenQuick=id=>{if(id==='growth'||id==='equipment'){selectQuick('growth',false);renderGrowthPanel();renderEquipment();equipmentScreen.classList.add('visible')}else{selectQuick(id);if(id==='bag')renderBag();if(id==='team')renderTeamView()}};
  document.querySelectorAll('[data-quick]').forEach(b => b.addEventListener('click', () => window.rpgOpenQuick(b.dataset.quick)));
  // Existing navigation and story transitions now switch the in-screen panel only.
  setScreen = id => selectQuick(id);
  document.querySelectorAll('.nav-item').forEach(b => {
    b.textContent = b.dataset.screen === 'battle' ? '戦闘' : b.dataset.screen === 'gacha' ? '召喚' : b.dataset.screen === 'story' ? '物語' : '世界';
    const icon = document.createElement('span');
    icon.textContent = b.dataset.screen === 'battle' ? '⚔' : b.dataset.screen === 'gacha' ? '✧' : b.dataset.screen === 'story' ? '▤' : '⌖';
    b.prepend(icon);
    b.classList.toggle('active', b.dataset.screen === 'story');
  });
  selectQuick('story', false);
  document.querySelector('#storyNext').addEventListener('click', e => {
    if (document.querySelector('#storyProgress').textContent.trim().startsWith(String(story.length).padStart(2, '0'))) {
      e.preventDefault(); e.stopImmediatePropagation(); storyComplete = true; setObjective('\u907a\u8de1\u306e\u9b54\u7269\u3092\u5012\u305d\u3046'); say('\u77f3\u6249\u304c\u7834\u308c\u3001\u7070\u55b0\u3044\u304c\u8972\u3044\u304b\u304b\u3063\u3066\u304d\u305f\uff01');
      encounterOverlay.classList.remove('visible');
      setObjective('森のスライムを倒そう');
      say('道の先にスライムがいる。近づくと戦闘が始まるよ。');
    }
  }, true);
  const canvas = document.querySelector('#world');
  const ctx = canvas.getContext('2d');
  const minimap = document.createElement('canvas');
  minimap.className = 'world-minimap'; minimap.width = 220; minimap.height = 142;
  minimap.setAttribute('aria-label','現在地と目的地のミニマップ');
  const miniCtx = minimap.getContext('2d');
  document.querySelector('.world-frame').append(minimap);
  const mapOverlay=document.createElement('div');mapOverlay.className='world-map-overlay';mapOverlay.innerHTML='<button type="button" aria-label="閉じる">&times;</button><p>MAP · 行き先を選択</p><div class="map-zoom"><button type="button" data-map-zoom="out" aria-label="縮小">−</button><span>100%</span><button type="button" data-map-zoom="in" aria-label="拡大">＋</button></div><nav class="map-destinations" aria-label="ワープ先"></nav>';document.body.append(mapOverlay);
  let mapZoom=1;
  const mapClose=()=>{mapOverlay.classList.remove('visible');document.querySelector('.world-frame').append(minimap);minimap.width=220;minimap.height=142};
  function openWorldMap(){if(mapOverlay.classList.contains('visible'))return;mapOverlay.insertBefore(minimap,mapOverlay.querySelector('.map-destinations'));minimap.width=1000;minimap.height=646;mapZoom=1;mapOverlay.querySelector('.map-zoom span').textContent='100%';mapOverlay.classList.add('visible');renderMapDestinations()}
  mapOverlay.querySelector('.map-zoom').addEventListener('click',e=>{const b=e.target.closest('[data-map-zoom]');if(!b)return;mapZoom=Math.max(.75,Math.min(2.25,mapZoom+(b.dataset.mapZoom==='in'?.25:-.25)));mapOverlay.querySelector('.map-zoom span').textContent=Math.round(mapZoom*100)+'%'});
  minimap.title='マップを開く';minimap.addEventListener('click',openWorldMap);
  function renderMapDestinations(){const nav=mapOverlay.querySelector('.map-destinations');nav.innerHTML='';const destinations=[{id:'village',label:'灰に沈む村',map:'outside',x:2120,y:1120,show:true},{id:'ruins',label:'古代遺跡',map:'ruins',x:1450,y:1120,show:Number(chapterStage)>=3},{id:'forest',label:'灰冠の森',map:'outside',x:3180,y:2310,show:Number(chapterStage)>=8.6}];for(const d of destinations){if(!d.show)continue;const b=document.createElement('button');b.type='button';b.textContent=d.label+(mapId===d.map&&Math.hypot(player.x-d.x,player.y-d.y)<180?' (\u73fe\u5728\u5730)':'');b.addEventListener('click',()=>{mapId=d.map;player.x=d.x;player.y=d.y;mapTransitionLockUntil=Date.now()+900;saveWorld();mapClose()});nav.append(b)}if(!nav.children.length)nav.innerHTML='<span class="warp-empty">ワープ石を調べると、ここから移動できます。</span>'}
  mapOverlay.querySelector('button').addEventListener('click',mapClose);mapOverlay.addEventListener('click',e=>{if(e.target===mapOverlay)mapClose()});window.addEventListener('keydown',e=>{if(e.key==='Escape'&&mapOverlay.classList.contains('visible'))mapClose()});
  const message = document.querySelector('#worldMessage');
  const fieldAction = document.querySelector('#fieldAction');
  message.textContent = '\u53e4\u4ee3\u907a\u8de1\u3067\u76ee\u3092\u899a\u307e\u3057\u305f\u3002\u30ea\u30ea\u30a2\u306b\u8fd1\u3065\u3044\u3066\u8a71\u3092\u805e\u3053\u3046\u3002';
  objective = document.createElement('div');
  objective.className = 'quest-hud';
  objective.innerHTML = '<small>CHAPTER 01 / NEXT</small><strong>\u30ea\u30ea\u30a2\u304b\u3089\u8a71\u3092\u805e\u3053\u3046</strong>';
  document.querySelector('.world-frame').append(objective);
  let storyObjective='';
  function setObjective(text) { storyObjective=text;if (objective) objective.querySelector('strong').textContent = text; saveWorld(); }
  function saveWorld(){
    if(localStorage.getItem('eldia-resetting')==='1')return;
    try{localStorage.setItem('eldia-world-state',JSON.stringify({chapterStage,storyMet,storyComplete,summonMet,slimeMet,battleWon,pendingClue,playerX:player.x,playerY:player.y,playerDir:player.dir,travelerX:traveler.x,travelerY:traveler.y,chestOpened:chest.opened,clueFound:clueSites.map(o=>o.found),wardFound:wardSites.map(o=>o.found),forestMemories:forestMemories.map(o=>o.found),forestSeals:forestSeals.map(o=>o.found),chapterOneClues:chapterOneClues.map(o=>o.found),memoryFound,secretRealmKind,selectedSecretSet:window.selectedSecretSet,houseReturnX:currentHouseReturn.x,houseReturnY:currentHouseReturn.y,houseTitle:currentHouseTitle,objective:storyObjective||objective?.querySelector('strong')?.textContent||'',mapId,discoveredWarps:[...discoveredWarps],homeLootTaken:[...homeLootTaken],houseIndex:currentHouseIndex}));}catch{}
  }
  const levelHud = document.createElement('div');levelHud.className='hero-progress';levelHud.innerHTML='<b>Lv.<span id="field-level">1</span></b><div><i><span id="field-exp-bar"></span></i><small id="field-exp">0 / 60 EXP</small></div><span class="hero-stats">HP <b id="field-hp">120</b> / ATK <b id="field-atk">32</b> / MAG <b id="field-magic">20</b></span>';
  document.querySelector('.world-frame').append(levelHud);
  function refreshLevelHud(){const s=window.rpgSave;if(!s)return;levelHud.querySelector('#field-level').textContent=s.level;levelHud.querySelector('#field-exp').textContent=s.exp+' / '+s.expNext+' EXP';levelHud.querySelector('#field-exp-bar').style.width=Math.min(100,s.exp/s.expNext*100)+'%';levelHud.querySelector('#field-hp').textContent=s.maxHp;levelHud.querySelector('#field-atk').textContent=s.atk;levelHud.querySelector('#field-magic').textContent=s.magic;}
  window.addEventListener('rpg-growth-updated',refreshLevelHud);refreshLevelHud();
  let W = 1200, H = 675, renderScale = 1;
  const WORLD_W = 5600, WORLD_H = 3200, TILE = 50;
  function resizeWorldCanvas() {
    const rect = worldFrame.getBoundingClientRect();
    if (rect.width < 100 || rect.height < 100) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = H * rect.width / rect.height;
    renderScale = rect.height / H * dpr;
    const width = Math.round(rect.width * dpr), height = Math.round(rect.height * dpr);
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    ctx.imageSmoothingEnabled = false;
  }
  resizeWorldCanvas();
  window.addEventListener('resize', resizeWorldCanvas, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(resizeWorldCanvas).observe(worldFrame);
  ctx.imageSmoothingEnabled = false;
  const spriteSheet = new Image();
  spriteSheet.src = 'assets/protagonist-sheet.png?v=chapter1-ash';
  const characterSheet = new Image();
  characterSheet.src = 'assets/character-sheet.png?v=chapter1-ash';
  characterSheet.addEventListener('load', () => {
    const layer = document.createElement('canvas');
    layer.width = characterSheet.naturalWidth; layer.height = characterSheet.naturalHeight;
    const layerCtx = layer.getContext('2d', {willReadFrequently:true});
    layerCtx.drawImage(characterSheet, 0, 0);
    const pixels = layerCtx.getImageData(0, 0, layer.width, layer.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      if (pixels.data[i] < 12 && pixels.data[i + 1] < 12 && pixels.data[i + 2] < 12) pixels.data[i + 3] = 0;
    }
    layerCtx.putImageData(pixels, 0, 0);
    characterArt = layer;
    window.characterArt = layer;
    drawSpeaker(activePages[openingIndex][0]);
    syncStoryPortrait();
    draw();
  });
  spriteSheet.addEventListener('load', () => draw());
  spriteSheet.addEventListener('load', () => { window.protagonistSheet=spriteSheet; drawSpeaker(activePages[openingIndex][0]); syncStoryPortrait(); window.dispatchEvent(new Event('rpg-battle-art-ready')); });
  spriteSheet.addEventListener('error', () => console.error('主人公スプライトを読み込めませんでした。'));

  const savedWorld=(()=>{try{return JSON.parse(localStorage.getItem('eldia-world-state')||'{}')}catch{return {}}})();
  const discoveredWarps=new Set(Array.isArray(savedWorld.discoveredWarps)?savedWorld.discoveredWarps:[]);
  const homeLootTaken=new Set(Array.isArray(savedWorld.homeLootTaken)?savedWorld.homeLootTaken:[]);
  let mapId=['ruins','outside','secret','growth','house','crownwood','archive'].includes(savedWorld.mapId)?savedWorld.mapId:(Number(savedWorld.chapterStage)>=3?'outside':'ruins');if(mapId==='crownwood')mapId='outside';
  const villageService=document.createElement('dialog');villageService.className='village-service';villageService.innerHTML='<header><div><small>VILLAGE WORKS</small><h2></h2></div><button type="button" data-service-close aria-label="閉じる">×</button></header><p class="service-wallet"></p><div class="service-options"></div><p class="service-feedback" role="status"></p>';document.body.append(villageService);let serviceMode='shop';function renderVillageService(note=''){const s=window.rpgSave,inv=s.inventory,seeds=s.seeds,options=villageService.querySelector('.service-options'),wallet=villageService.querySelector('.service-wallet'),title=villageService.querySelector('h2');wallet.textContent='村の通貨 '+s.villageCoins+' 枚';villageService.querySelector('.service-feedback').textContent=note;const row=(label,detail,action,disabled=false)=>'<button type="button" data-service-action="'+action+'" '+(disabled?'disabled':'')+'><span>'+label+'<small>'+detail+'</small></span><b>›</b></button>';if(serviceMode==='shop'){title.textContent='種苗と旅の市';wallet.textContent='通貨 '+s.villageCoins+' 枚 | 種 薬草 '+seeds.herb+' 灰茸 '+seeds.mushroom+' 穀物 '+seeds.grain+' 根菜 '+seeds.root;options.innerHTML='<h3>買う</h3>'+row('薬草の種','6枚','buy-seedHerb')+row('灰茸の菌床','9枚','buy-seedMushroom')+row('穀物の種','5枚','buy-seedGrain')+row('根菜の種','7枚','buy-seedRoot')+row('薬草','8枚','buy-herb')+row('灰茸','10枚','buy-mushroom')+'<h3>売る（各1個）</h3>'+[['herb','薬草',4],['mushroom','灰茸',5],['grain','穀物',3],['root','根菜',4],['wood','木材',2],['stone','石材',2],['ashShard','灰片',3]].map(([id,n,p])=>row(n,inv[id]+'個 / '+p+'枚','sell-'+id,!(inv[id]>0))).join('')}else if(serviceMode==='farm'){title.textContent='畑の手入れ';const crop=s.farmCrop,left=Math.max(0,Math.ceil((Number(s.farmReadyAt||0)-Date.now())/1000));wallet.textContent='種 薬草 '+seeds.herb+' 灰茸 '+seeds.mushroom+' 穀物 '+seeds.grain+' 根菜 '+seeds.root;options.innerHTML='<p class="farm-status">'+(crop?(left?'育成中 / あと '+left+' 秒':'収穫できます'):'畑は空です。種を植えて育てましょう。')+'</p>'+[['herb','薬草',45],['mushroom','灰茸',60],['grain','穀物',40],['root','根菜',50]].map(([id,n,sec])=>row(n+'の種','所持 '+seeds[id]+' / '+sec+'秒','plant-'+id,Boolean(crop)||!seeds[id])).join('')+row('収穫する','育った作物を収穫','harvest',!crop||left>0)}else if(serviceMode==='workbench'){title.textContent='作業台のレシピ';options.innerHTML='<p>必要素材を使って装備や強化素材を作ります。</p>'+row('灰渡りの剣','灰片5 / 石材3 / 木材2','craft-ashen-blade',inv.ashShard<5||inv.stone<3||inv.wood<2)+row('灰よけの兜','灰片3 / 石材4','craft-ash-helm',inv.ashShard<3||inv.stone<4)+row('灰よけの鎖帷子','灰片4 / 石材2 / 木材4','craft-scale-armor',inv.ashShard<4||inv.stone<2||inv.wood<4)+row('石守りの脚具','灰片2 / 石材5 / 木材2','craft-stone-guards',inv.ashShard<2||inv.stone<5||inv.wood<2)+row('鍛錬片','灰片2 / 石材2','craft-ore',inv.ashShard<2||inv.stone<2)}else{title.textContent='野営料理';options.innerHTML='<p>料理は戦闘中に道具として使えます。</p>'+row('灰夜のスープ','灰茸1 + 薬草1 → 保存食1','cook-soup',inv.mushroom<1||inv.herb<1)+row('穀物のおかゆ','穀物2 + 薬草1 → 保存食2','cook-porridge',inv.grain<2||inv.herb<1)+row('根菜の香草煮','根菜2 + 薬草1 → 保存食2','cook-roast',inv.root<2||inv.herb<1)}villageService.showModal()}villageService.addEventListener('click',e=>{if(e.target.closest('[data-service-close]')){villageService.close();return}const action=e.target.closest('[data-service-action]')?.dataset.serviceAction;if(!action)return;let result=false,note='素材か通貨が足りません。';if(action.startsWith('buy-')){result=window.rpgShopBuy(action.slice(4));note=result?'購入しました。':'通貨が足りません。'}else if(action.startsWith('sell-')){result=window.rpgShopSell(action.slice(5));note=result?'売却しました。':'売れる品がありません。'}else if(action.startsWith('plant-')){result=window.rpgPlantCrop(action.slice(6));note=result?'種を植えました。育つまで待ちましょう。':'種がないか畑が使用中です。'}else if(action==='harvest'){result=window.rpgHarvestCrop();note=result?'収穫しました。作物と村の通貨を得ました。':'まだ収穫できません。'}else if(action.startsWith('craft-')){result=window.rpgCraftRecipe(action.slice(6));note=result?result.name+'を作りました。':'素材が足りません。'}else if(action.startsWith('cook-')){result=window.rpgCook(action.slice(5));note=result?'保存食を'+result+'個作りました。':'材料が足りません。'}renderVillageService(note);window.rpgSaveGame?.()});
  const exitPoint={x:870,y:590},returnPoint={x:965,y:550},crownwoodGate={x:2760,y:650},crownwoodReturn={x:2005,y:2480},villageRest={x:1100,y:1070},forestRest={x:2820,y:1805},villageWarp={x:2580,y:590},forestWarp={x:2290,y:2290},archiveRest={x:1640,y:1500},secretGate={x:720,y:1020},relicGate={x:1120,y:1010},enhanceGate={x:430,y:1390},breakthroughGate={x:1240,y:1390},secretReturn={x:1380,y:1390},secretFoe={x:1510,y:1250},growthGate={x:430,y:1110},growthReturn={x:1290,y:1460},growthAltar={x:1740,y:1160},memoryAltar={x:1580,y:400},homestead={x:1270,y:875},farmPlot={x:1300,y:1015},workbench={x:1500,y:875},cookpot={x:1510,y:1015},shopStall={x:1840,y:930},homeInsideDoor={x:1550,y:1650};
  window.rpgSave.structures={farm:false,workbench:false,...(window.rpgSave.structures||{})};
  const player = {x:!savedWorld.mapId?(Number(savedWorld.chapterStage)>=3?returnPoint.x:690):(Number(savedWorld.playerX)||570),y:!savedWorld.mapId?(Number(savedWorld.chapterStage)>=3?returnPoint.y:565):(Number(savedWorld.playerY)||590),dir:savedWorld.playerDir||'down',step:0,moving:false};
  if(mapId==='ruins'){player.x=Math.max(45,Math.min(1755,player.x));player.y=Math.max(300,Math.min(1225,player.y));}else if(mapId==='secret'||mapId==='growth'){player.x=Math.max(1240,Math.min(1810,player.x));player.y=Math.max(1120,Math.min(1500,player.y));}else if(mapId==='crownwood'){player.x=Math.max(1905,Math.min(3495,player.x));player.y=Math.max(1305,Math.min(2635,player.y));}else if(mapId==='archive'){player.x=Math.max(1260,Math.min(2940,player.x));player.y=Math.max(460,Math.min(1860,player.y));}else if(mapId==='outside'){player.x=Math.max(55,Math.min(WORLD_W-55,player.x));player.y=Math.max(300,Math.min(WORLD_H-55,player.y));}
  const traveler = {x:Number(savedWorld.travelerX)||690,y:Number(savedWorld.travelerY)||565};
  const chest = {x:760,y:730,opened:Boolean(savedWorld.chestOpened)};
  const slime = {x: 790, y: 680};
  const village = {x: 1160, y: 770};
  const houseNames=['\u30a4\u30aa\u306e\u85ac\u8349\u5c0f\u5c4b','\u30bb\u30ca\u306e\u4ed5\u7acb\u3066\u5c4b','\u30ce\u30a2\u306e\u65c5\u4eba\u5bbf','\u30df\u30ec\u306e\u9418\u5b88\u306e\u5bb6','\u30ab\u30ca\u306e\u53e4\u9053\u5177\u5e97','\u30e6\u30ce\u306e\u98df\u5802','\u30d0\u30eb\u306e\u6728\u5de5\u5c0f\u5c4b','\u30cf\u30ca\u306e\u82b1\u5c4b','\u30c8\u30ef\u306e\u77f3\u5de5\u623f','\u30ec\u30f3\u306e\u898b\u5f35\u6240'];const houseResidents=['\u30a4\u30aa','\u30bb\u30ca','\u30ce\u30a2','\u30df\u30ec','\u30ab\u30ca','\u30e6\u30ce','\u30d0\u30eb','\u30cf\u30ca','\u30c8\u30ef','\u30ec\u30f3'];const houseLoots=[{item:'herb',qty:3,label:'\u85ac\u8349\u00d73'},{item:'ashShard',qty:2,label:'\u7070\u7247\u00d72'},{item:'meal',qty:1,label:'\u7070\u591c\u306e\u30b9\u30fc\u30d7'},{item:'crystals',qty:6,label:'\u661f\u306e\u304b\u3051\u3089\u00d76'},{item:'wood',qty:3,label:'\u6728\u6750\u00d73'},{item:'herb',qty:2,label:'\u85ac\u8349\u00d72'},{item:'stone',qty:3,label:'\u77f3\u6750\u00d73'},{item:'meal',qty:1,label:'\u5e72\u3057\u8089\u306e\u5305\u307f'},{item:'ashShard',qty:3,label:'\u7070\u7247\u00d73'},{item:'crystals',qty:8,label:'\u661f\u306e\u304b\u3051\u3089\u00d78'}];const villageHomes=[[110,420,104,65],[420,445,132,74],[800,360,110,68],[1380,420,124,80],[1480,810,94,66],[1960,405,138,78],[2290,780,124,74],[2540,395,118,68],[3010,470,116,68],[3750,970,130,74]].map(([x,y,w,h],id)=>({id,x,y,w,h,name:houseNames[id],resident:houseResidents[id],loot:houseLoots[id],doorX:x+Math.floor(w*.43)+10,doorY:y+h+5}));
  let currentHouseIndex=Number.isInteger(Number(savedWorld.houseIndex))?Number(savedWorld.houseIndex):-1;
  let currentHouseReturn={x:Number(savedWorld.houseReturnX)||homestead.x+150,y:Number(savedWorld.houseReturnY)||homestead.y+90},currentHouseTitle=savedWorld.houseTitle||'主人公の家';
  const summoner = {x: 1110, y: 840};
  const witness = {x: 1320, y: 610};
  const elder = {x: 1460, y: 825};
  const roadGuard = {x: 1570, y: 970};
  const bellGuard = {x: 1480, y: 930};
  const chapterBoss = {x: 1640, y: 1010};
  const clueSites = [{x:1240,y:720,found:Boolean(savedWorld.clueFound?.[0])},{x:1420,y:650,found:Boolean(savedWorld.clueFound?.[1])},{x:1500,y:800,found:Boolean(savedWorld.clueFound?.[2])}];
  const wardSites=[{x:540,y:1080,found:Boolean(savedWorld.wardFound?.[0])},{x:1740,y:1100,found:Boolean(savedWorld.wardFound?.[1])},{x:2310,y:1190,found:Boolean(savedWorld.wardFound?.[2])}];let memoryFound=Boolean(savedWorld.memoryFound),secretRealmKind=savedWorld.secretRealmKind||'gear';window.selectedSecretSet=savedWorld.selectedSecretSet||'abyss';
  const growthMobs=[{x:1470,y:1205,key:'growth-slime',label:'\u7d50\u6676\u30b9\u30e9\u30a4\u30e0'},{x:1650,y:1280,key:'growth-skeleton',label:'\u5fd8\u5374\u306e\u9aa8\u5175'},{x:1540,y:1460,key:'growth-wisp',label:'\u7070\u970a'},{x:1740,y:1430,key:'growth-skeleton',label:'\u5fd8\u5374\u306e\u9aa8\u5175'}];
  const pond = {x: 960, y: 635, rx: 142, ry: 600};
  const held = new Set();
  // Hand-placed tree groups frame the paths and landmarks.
  const trees = [
    {x:130,y:365},{x:310,y:365},{x:510,y:365},{x:135,y:790},{x:320,y:910},
    {x:810,y:370},{x:790,y:900},{x:1210,y:350},{x:1280,y:620},{x:1470,y:430},
    {x:1420,y:900},{x:1690,y:700}
  ];
  const crownwoodTrees=[[1940,1430],[2030,1690],[2100,2010],[2140,2300],[2250,1420],[2300,1880],[2380,2520],[2510,1360],[2580,2050],[2670,2480],[2790,1430],[2930,2220],[3030,1340],[3140,1770],[3220,2460],[3340,2070],[3440,1560],[3420,2360]].map(([x,y],i)=>({x,y,size:.9+(i%3)*.12}));
  const crownwoodMobs=[{id:'stag-1',x:3430,y:2280,key:'wildBellStag',label:'\u7070\u51a0\u306e\u89d2\u7363'},{id:'star-moth-1',x:3120,y:1430,key:'wildStarMoth',label:'\u661f\u55b0\u3044\u86fe'},{id:'wolf-1',x:2910,y:2460,key:'wildWolf',label:'\u7070\u72fc'},{id:'goblin-1',x:2840,y:1920,key:'wildGoblin',label:'\u68ee\u30b4\u30d6\u30ea\u30f3'},{id:'wisp-1',x:3260,y:1570,key:'wildWisp',label:'\u6b8b\u97ff\u970a'},{id:'wolf-2',x:3080,y:2390,key:'wildWolf',label:'\u7070\u72fc'},{id:'moth-1',x:3380,y:1890,key:'wildMoth',label:'\u7070\u7ffc\u306e\u86fe'},{id:'hound-1',x:3260,y:2510,key:'wildAshHound',label:'\u7070\u55b0\u3044\u72ac'},{id:'thorn-1',x:3000,y:2180,key:'wildThornImp',label:'\u68ee\u68d8\u306e\u5c0f\u9b54'}];
  const crownwoodMobPosition=mob=>({x:mob.x,y:mob.y});const defeatedWildMobs=new Map();let pendingWildMobId=null;
  const forestTrees=[];
  for(let gx=2800;gx<3500;gx+=108)for(let gy=300;gy<2580;gy+=112){
    const seed=(gx*17+gy*29)%23,roadY=gx<3300?610+(gx-1800)*.22:780-(gx-3300)*.04,forestPathY=800+(3300-gx)*3.2;
    if(seed<5||Math.abs(gy-roadY)<145||(gx>3020&&gx<3320&&Math.abs(gy-forestPathY)<145))continue;
    forestTrees.push({x:gx+(seed%31)-15,y:gy+((seed*7)%35)-17,size:.78+(seed%5)*.12});
  }
  const chapterOneClues=[{x:2810,y:2260,found:Boolean(savedWorld.chapterOneClues?.[0])},{x:3050,y:1730,found:Boolean(savedWorld.chapterOneClues?.[1])}];const forestMemories=[{x:2810,y:2380,found:Boolean(savedWorld.forestMemories?.[0])},{x:2860,y:1850,found:Boolean(savedWorld.forestMemories?.[1])},{x:3210,y:1570,found:Boolean(savedWorld.forestMemories?.[2])}],forestSeals=[{x:1640,y:1040,found:Boolean(savedWorld.forestSeals?.[0])},{x:2050,y:650,found:Boolean(savedWorld.forestSeals?.[1])},{x:2450,y:1190,found:Boolean(savedWorld.forestSeals?.[2])}],forestShrine={x:3220,y:1420},archiveDoor={x:1400,y:1600},forestBoss={x:2680,y:680};
  let chapterStage=Number(savedWorld.chapterStage??(window.rpgSave?.playerName?1:0)),storyMet=Boolean(savedWorld.storyMet||chapterStage>0),storyComplete=Boolean(savedWorld.storyComplete||chapterStage>=2),summonMet=Boolean(savedWorld.summonMet||chapterStage>=4),slimeMet=Boolean(savedWorld.slimeMet||chapterStage>=2),battleWon=Boolean(savedWorld.battleWon||chapterStage>=3),pendingClue=-1;
  if(chapterStage>=8.5&&!window.rpgSave.wonEncounters.includes('bellGuard'))chapterStage=8;
  if(chapterStage>=4&&!window.rpgSave.kaiJoined)window.rpgJoinKai?.();
  if(chapterStage===2.5)chapterStage=2;
  if(chapterStage===4.2){chapterStage=4.1;pendingClue=-1;}
  if(chapterStage===5.5)chapterStage=5;
  if(chapterStage===8.2)chapterStage=8;
  if(chapterStage===9.5)chapterStage=8.7;if(chapterStage===8.7&&window.rpgSave.wonEncounters.includes('bellGuard'))chapterStage=8.6;
  if(savedWorld.objective&&chapterStage>0)setObjective(savedWorld.objective);
  if(chapterStage>=3)worldFrame.querySelector('.world-location').textContent=mapId==='ruins'?'古代遺跡':mapId==='secret'?'遺跡の秘境':'灰に沈む村 — 灰の夜から300年';
  saveWorld();
  window.addEventListener('pagehide',saveWorld);
  setInterval(saveWorld,1500);
  let pendingBattleStory=null;
  window.addEventListener('rpg-battle-won', e => {
    const key=e.detail?.key||'gate'; battleWon=true;if(pendingWildMobId){defeatedWildMobs.set(pendingWildMobId,Date.now()+15000);pendingWildMobId=null}
    if(key==='secret'||key.startsWith('secret-')){const r=e.detail?.reward;if(r)pendingBattleStory=()=>showLootReward(r)}
    if(key==='gate'){chapterStage=3;setObjective('遺跡の出口から村へ出よう');pendingBattleStory=()=>playDialogue(chapterDialogues.afterFirstBattle,()=>{mapId='outside';player.x=returnPoint.x+120;player.y=returnPoint.y+60;traveler.x=1010;traveler.y=730;worldFrame.querySelector('.world-location').textContent='灰に沈む村';setObjective('ガルドに村の状況を聞こう');say('二人は崩れた石段を上り、灰色の空の下に広がる村へ出た。');saveWorld();});}
    else if(key==='road'){chapterStage=6;setObjective('老婆から古文書の場所を聞こう');say('鐘楼への道を取り戻した。村の老婆が、教会跡で待っている。');}
    else if(key==='ambush'){if(pendingClue>=0)clueSites[pendingClue].found=true;chapterStage=4.1;pendingClue=-1;if(clueSites.every(o=>o.found)){chapterStage=5;setObjective('鐘楼への道を塞ぐ魔物を倒そう');say('三つの手がかりを守る魔物を退けた。鐘楼への道が見えた。');}else setObjective('残りの手がかりを探そう（'+clueSites.filter(o=>!o.found).length+'つ）');}
    else if(key==='bellGuard'){chapterStage=8.6;setObjective('\u7070\u51a0\u306e\u68ee\u3067\u9418\u697c\u306e\u624b\u304c\u304b\u308a\u3092\u63a2\u305d\u3046');say('\u5b88\u308a\u306e\u9b54\u7269\u304c\u5012\u308c\u3001\u9418\u697c\u306e\u6249\u304c\u958b\u3044\u305f\u3002')}
    else if(key==='chapterBoss'){chapterStage=10;setObjective('第1章「灰に沈む村」完');pendingBattleStory=()=>playDialogue(chapterDialogues.ending,()=>{if(typeof save!=='undefined'){save.storyDone=true;saveGame();}});}
    else if(key==='chapter4Boss'){chapterStage=15;setObjective('\u7070\u51a0\u306e\u68ee\u306e\u8a18\u61b6\u3092\u78ba\u304b\u3081\u3088\u3046');pendingBattleStory=()=>playDialogue([['\u30ea\u30ea\u30a2','\u5c06\u306e\u8a00\u8449\u2026\u2026\u3042\u306a\u305f\u304c\u707d\u53b2\u3092\u8d77\u3053\u3057\u305f\u306a\u3093\u3066\u3001\u307e\u3060\u4fe1\u3058\u3089\u308c\u306a\u3044\u3002'],[window.rpgSave.playerName||'\u5263\u58eb','\u9ed2\u3044\u5263\u306f\u3001\u4ffa\u306e\u904e\u53bb\u3092\u77e5\u3063\u3066\u3044\u308b\u306e\u304b\u3002'],['\u30ca\u30ec\u30fc\u30b7\u30e7\u30f3','\u5263\u306e\u7d0b\u7ae0\u304c\u5149\u308a\u3001\u68ee\u306e\u5965\u3067\u9589\u3056\u3055\u308c\u305f\u6249\u304c\u958b\u3044\u305f\u3002\u8a18\u61b6\u306e\u5148\u306b\u306f\u3001\u307e\u3060\u8a9e\u3089\u308c\u3066\u3044\u306a\u3044\u771f\u5b9f\u304c\u7720\u3063\u3066\u3044\u308b\u3002']],()=>{chapterStage=16;setObjective('\u7b2c4\u7ae0\u30af\u30ea\u30a2\uff0d\u958b\u3044\u305f\u6249\u306e\u5148\u3078');saveWorld()})}
  });
  let encounterCooldownUntil = 0, encounterLaunching=false, mapTransitionLockUntil=0;
  window.addEventListener('rpg-battle-escaped',e=>{
    pendingWildMobId=null;const key=e.detail?.key;
    if(key==='gate'&&chapterStage===2.5){chapterStage=2;setObjective('\u77f3\u6249\u306e\u7070\u55b0\u3044\u3092\u5012\u305d\u3046')}
    else if(key==='ambush'&&chapterStage===4.2){chapterStage=4.1;pendingClue=-1;setObjective('\u6b8b\u308a\u306e\u624b\u304c\u304b\u308a\u3092\u63a2\u305d\u3046')}
    else if(key==='road'&&chapterStage===5.5){chapterStage=5;setObjective('\u756a\u5175\u306b\u6311\u3082\u3046')}
    else if(key==='bellGuard'&&chapterStage===8.2){chapterStage=8;setObjective('\u9418\u697c\u306e\u5b88\u308a\u3092\u5012\u305d\u3046')}
    else if(key==='chapterBoss'&&chapterStage===9.5){chapterStage=8.7;setObjective('\u9418\u697c\u306e\u5c06\u3092\u5012\u305d\u3046')}else if(key==='chapter4Boss'&&chapterStage===14.5){chapterStage=14;setObjective('\u7070\u51a0\u306e\u5c06\u306e\u3082\u3068\u3078\u9032\u3082\u3046')}
    say('\u9003\u3052\u51fa\u3057\u305f\u3002\u4f53\u52e2\u3092\u6574\u3048\u3066\u518d\u6311\u6226\u3067\u304d\u308b');
  });
  window.addEventListener('rpg-battle-close', () => {
    document.querySelector('#battle').classList.remove('battle-enter','battle-win','battle-exit');
    encounterOverlay.classList.remove('visible');
    held.clear(); resetJoystick();
    encounterCooldownUntil=Date.now()+15000;pendingWildMobId=null;
    draw();
    const continueStory=pendingBattleStory;pendingBattleStory=null;if(continueStory)continueStory();
  });
  window.addEventListener('rpg-summoned', () => { setObjective('村人の話を聞き、鐘楼への道を探そう'); });
  const keyMap = {ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
  window.addEventListener('keydown', e => {
    if (prologue.classList.contains('visible')) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); prologue.querySelector('button').click(); } return; }
    if (equipmentScreen.classList.contains('visible') && e.key === 'Escape') { equipmentScreen.classList.remove('visible'); return; }
    if (equipmentScreen.classList.contains('visible') && e.key === 'Escape') { equipmentScreen.classList.remove('visible'); return; }
    if (realmPicker.open) { if(e.key==='Escape'){realmPicker.close();pendingRealmEntry=false} return; }
    if (encounterOverlay.classList.contains('visible')) { if (e.key === 'Escape') { if(encounterOverlay.classList.contains('battle-open'))document.querySelector('#battleEscape').click();else encounterOverlay.classList.remove('visible'); } return; }
    if (keyMap[e.key]) { held.add(keyMap[e.key]); e.preventDefault(); }
    if (e.key === ' ' || e.key === 'e' || e.key === 'E' || e.key === 'Enter') { e.preventDefault(); interact(); }
  });
  window.addEventListener('keyup', e => { if (keyMap[e.key]) held.delete(keyMap[e.key]); });
  window.addEventListener('blur', () => held.clear());
  window.addEventListener('pointerup', e => { if(joystickState.pointer===e.pointerId) resetJoystick(); });
  document.querySelectorAll('[data-move]').forEach(button => {
    const dir = button.dataset.move;
    button.addEventListener('pointerdown', e => { e.preventDefault(); button.setPointerCapture(e.pointerId); held.add(dir); });
    for (const type of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(type, () => held.delete(dir));
  });
  fieldAction.textContent = '調べる';
  fieldAction.addEventListener('click', interact);
  const outsideWarpPoints=[{id:'village',x:2100,y:1110},{id:'ruins',x:2550,y:450},{id:'forest',x:3820,y:2210}];
  function beginBattle(key) { if(Date.now()<encounterCooldownUntil||encounterLaunching)return; encounterLaunching=true;saveWorld(); window.nextEncounterKey=key; say(key==='chapterBoss'?'\u7070\u9396\u306e\u5c06\u304c\u5927\u5263\u3092\u69cb\u3048\u305f\uff01':'\u9b54\u7269\u304c\u884c\u304f\u624b\u3092\u585e\u3044\u3060\uff01'); setTimeout(()=>{encounterLaunching=false;selectQuick('battle')},220); }
  function getNearbyInteraction(){const list=[],isForest=mapId==='outside'&&player.x>2750&&player.y>1100,add=(key,label,obj,range=100,active=true)=>{if(!active||!obj)return;const d=Math.hypot(player.x-obj.x,player.y-obj.y);if(d<range)list.push({key,label,d})};add('ruins-lilia','リリアと話す',traveler,115,mapId==='ruins'&&(chapterStage===1||chapterStage>1));add('ruins-exit','地上へ出る',exitPoint,130,mapId==='ruins');add('outside-return','遺跡へ入る',returnPoint,125,mapId==='outside'&&!isForest);add('secret-gate','秘境へ入る',secretGate,115,mapId==='ruins');add('relic-gate','\u523b\u5370\u306e\u8a66\u7df4\u3078\u5165\u308b',relicGate,115,mapId==='ruins'&&chapterStage>=3);add('enhance-gate','装備強化の秘境へ入る',enhanceGate,110,mapId==='ruins');add('breakthrough-gate','部位突破の秘境へ入る',breakthroughGate,110,mapId==='ruins');add('village-shop','種苗と旅の市',shopStall,105,mapId==='outside'&&player.x<2750);add('secret-return','遺跡へ戻る',secretReturn,115,mapId==='secret');add('secret-foe','魔物に挑む',secretFoe,58,mapId==='secret');add('growth-gate','成長の回廊へ入る',growthGate,115,mapId==='ruins');add('memory-altar','記憶の碑文を調べる',memoryAltar,100,mapId==='ruins'&&chapterStage===4.5);add('growth-return','遺跡へ戻る',growthReturn,115,mapId==='growth');add('growth-altar','経験核を使う',growthAltar,100,mapId==='growth');if(mapId==='growth')for(const mob of growthMobs)add('growth-foe','魔物に挑む',mob,58);if(mapId==='outside'){for(const w of outsideWarpPoints)add('warp-'+w.id,'ワープ石を調べる',w,82);add('rest','休息する',isForest?forestRest:villageRest,90);if(isForest){if(chapterStage===8.6)for(const o of chapterOneClues.filter(v=>!v.found))add('chapter-one-clue','森の遺物を調べる',o,110);if(chapterStage===11)for(const o of forestMemories.filter(v=>!v.found))add('forest-memory','記憶の残響を調べる',o,110);if(chapterStage===12)add('forest-shrine','古い祭壇を調べる',forestShrine,120);for(const mob of crownwoodMobs.filter(v=>(defeatedWildMobs.get(v.id)||0)<=Date.now()))add('wild-mob','魔物に挑む',crownwoodMobPosition(mob),70)}else{for(const h of villageHomes)add('village-home','村人の家に入る',{x:h.doorX,y:h.doorY},78);add('homestead-door','家に入る',homestead,82);add('gald','ガルドと話す',summoner,125,chapterStage===3&&!summonMet||chapterStage>3);add('survivor','生存者と話す',witness,115,chapterStage===4);add('elder','老婆と話す',elder,115,chapterStage===6);if(chapterStage===3.5)wardSites.forEach(o=>{if(!o.found)add('ward','灰封石を調べる',o,90)});if(chapterStage===4.1)clueSites.forEach(o=>{if(!o.found)add('clue','手がかりを調べる',o,90)});add('chest','古文書を調べる',chest,105,chapterStage<=7);add('road-guard','番兵に挑む',roadGuard,58,chapterStage===5);add('bell-guard','鐘楼の守りを倒す',bellGuard,58,chapterStage===8);add('boss','鐘楼へ進む',chapterBoss,58,chapterStage===8.7&&window.rpgSave.wonEncounters.includes('bellGuard'));add('farm',window.rpgSave.structures.farm?'畑を調べる':'畑を作る',farmPlot,78);add('workbench',window.rpgSave.structures.workbench?'作業台を使う':'作業台を作る',workbench,78);add('cookpot','料理を作る',cookpot,78);add('homestead','土地を調べる',homestead,82)}}if(mapId==='archive'){add('rest','休息する',archiveRest,90);add('archive-return','森の祭壇へ戻る',archiveDoor,120);if(chapterStage===13)forestSeals.forEach(o=>{if(!o.found)add('forest-seal','封印の欠片を調べる',o,110)});if(chapterStage===14)add('chapter4-boss','灰冠の将に挑む',forestBoss,75)}if(mapId==='house'){add('house-exit','\u5916\u3078\u51fa\u308b',homeInsideDoor,100);const h=villageHomes[currentHouseIndex];if(h&&!homeLootTaken.has(h.id))add('house-loot',h.loot.label+'\u3092\u53d7\u3051\u53d6\u308b',{x:1555,y:1375},100)};const storyNearby=list.some(v=>!v.key.startsWith('warp-')&&v.d<150);return list.filter(v=>!v.key.startsWith('warp-')||!storyNearby).sort((a,b)=>a.d-b.d)[0]||null}
  function interact() {
    const selected=getNearbyInteraction()?.key;
    if(selected?.startsWith('warp-')){const id=selected.slice(5);if(!discoveredWarps.has(id)){discoveredWarps.add(id);saveWorld();say('ワープ石を見つけた。マップから移動先に選べる')}else say('ワープ石が淡く光っている。マップから移動できる');return}
    const near=(obj,range=100)=>Math.hypot(player.x-obj.x,player.y-obj.y)<range;
    if(selected==='village-shop'&&mapId==='outside'&&near(shopStall,105)){serviceMode='shop';renderVillageService();}
    else if(selected==='ruins-lilia'&&mapId==='ruins'&&near(traveler,115)&&chapterStage===1){playDialogue(chapterDialogues.lilia,()=>{storyComplete=true;chapterStage=2;setObjective('遺跡の出口から村へ出よう');say('石扉の向こうに、地上へ続く出口がある。');});}
    else if(selected==='ruins-exit'&&mapId==='ruins'&&near(exitPoint,130)){mapId='outside';player.x=returnPoint.x+120;player.y=returnPoint.y+60;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector('.world-location').textContent='灰に沈む村';setObjective(chapterStage===2?'村の入口にいる灰喰いを倒そう':'村を探索しよう');say('遺跡を出て、灰に沈む村へたどり着いた。');saveWorld();}
    else if(selected==='rest'&&mapId==='outside'&&near(villageRest,90)){window.rpgRestParty?.();say('\u706b\u306b\u3042\u305f\u308a\u3001\u4f53\u529b\u3068\u9b54\u529b\u304c\u5168\u56de\u5fa9\u3057\u305f\u3002')}
    else if(selected==='rest'&&mapId==='outside'&&player.x>2750&&player.y>1100&&near(forestRest,90)){window.rpgRestParty?.();say('\u91ce\u55b6\u5730\u3067\u4f11\u3093\u3060\u3002\u4f53\u529b\u3068\u9b54\u529b\u304c\u5168\u56de\u5fa9\u3057\u305f\u3002')}
    else if(selected==='rest'&&mapId==='archive'&&near(archiveRest,90)){window.rpgRestParty?.();say('\u796d\u58c7\u306e\u706f\u706b\u3067\u4f11\u3093\u3060\u3002\u4f53\u529b\u3068\u9b54\u529b\u304c\u5168\u56de\u5fa9\u3057\u305f\u3002')}
            else if(selected==='chapter-one-clue'&&mapId==='outside'&&chapterStage===8.6){const o=chapterOneClues.filter(v=>!v.found&&near(v,110)).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];if(o){playDialogue([[window.rpgSave.playerName||'\u5263\u58eb','\u7070\u306e\u4e0b\u304b\u3089\u3001\u9418\u697c\u306e\u7d0b\u7ae0\u304c\u523b\u307e\u308c\u305f\u5c0f\u7247\u3092\u898b\u3064\u3051\u305f\u3002'],['\u30ea\u30ea\u30a2','\u68ee\u306e\u9057\u7269\u3060\u308f\u3002\u9418\u697c\u306e\u5c06\u306b\u95a2\u4fc2\u3059\u308b\u624b\u304c\u304b\u308a\u304b\u3082\u3002']],()=>{o.found=true;const left=chapterOneClues.filter(v=>!v.found).length;if(!left){chapterStage=8.7;setObjective('\u6751\u3078\u623b\u308a\u3001\u9418\u697c\u306e\u5c06\u306b\u6311\u3082\u3046');}else setObjective('\u68ee\u306e\u907a\u7269\u3092\u8abf\u3079\u308b\uff08\u6b8b\u308a'+left+'\u3064\uff09');saveWorld()})}}
    else if(selected==='gald'&&mapId==='outside'&&near(summoner,125)&&chapterStage===10){playDialogue([[window.rpgSave.playerName||'\u5263\u58eb','\u9418\u697c\u306e\u8a18\u9332\u306b\u3001\u68ee\u306e\u5965\u306e\u77f3\u7891\u3068\u540c\u3058\u5370\u304c\u3042\u3063\u305f\u3002'],['\u30ac\u30eb\u30c9','\u7070\u51a0\u306e\u68ee\u3078\u884c\u3051\u3002\u4e09\u3064\u306e\u8a18\u61b6\u3092\u96c6\u3081\u308c\u3070\u3001\u7070\u306e\u591c\u306e\u771f\u76f8\u306b\u8fd1\u3065\u3051\u308b\u3002'],['\u30ea\u30ea\u30a2','\u68ee\u306e\u9053\u306f\u6751\u306e\u6771\u9580\u304b\u3089\u7d9a\u3044\u3066\u308b\u3088\u3002\u79c1\u3082\u4e00\u7dd2\u306b\u884c\u304f\u3002']],()=>{chapterStage=11;setObjective('\u7070\u51a0\u306e\u68ee\u3067\u8a18\u61b6\u306e\u6b8b\u97ff\u30923\u3064\u63a2\u3059');saveWorld()});}
    else if(selected==='forest-memory'&&mapId==='outside'&&chapterStage===11){const o=forestMemories.filter(v=>!v.found&&near(v,110)).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];if(o){playDialogue([[window.rpgSave.playerName||'\u5263\u58eb','\u77f3\u7891\u306b\u89e6\u308c\u308b\u3068\u3001\u898b\u77e5\u3089\u306c\u5149\u666f\u304c\u3088\u307f\u304c\u3048\u3063\u305f\u3002'],['\u30ea\u30ea\u30a2','\u3053\u306e\u8a18\u61b6\u2026\u2026\u7070\u306e\u591c\u3088\u308a\u524d\u306e\u3082\u306e\u3060\u308f\u3002\u3042\u3068\u5c11\u3057\u63a2\u305d\u3046\u3002']],()=>{o.found=true;const left=forestMemories.filter(v=>!v.found).length;chapterStage=left?11:12;setObjective(left?'\u8a18\u61b6\u306e\u6b8b\u97ff\u3092\u63a2\u3059\uff08\u6b8b\u308a'+left+'\u3064\uff09':'\u68ee\u306e\u796d\u58c7\u3067\u4e09\u3064\u306e\u8a18\u61b6\u3092\u3064\u306a\u3050');saveWorld()})}}
    else if(selected==='forest-shrine'&&mapId==='outside'&&chapterStage===12&&near(forestShrine,120)){playDialogue([['\u30ea\u30ea\u30a2','\u796d\u58c7\u306e\u4e0b\u306b\u53e4\u3044\u8056\u5802\u304c\u3042\u308b\u3002\u6249\u3092\u958b\u3051\u308b\u306d\u3002'],['\u30ac\u30eb\u30c9','\u4e2d\u3067\u5c01\u5370\u306e\u6b20\u7247\u3092\u63a2\u305b\u3002\u4e09\u3064\u96c6\u3081\u308c\u3070\u3001\u5c06\u306e\u3082\u3068\u3078\u306e\u9053\u304c\u958b\u304f\u306f\u305a\u3060\u3002']],()=>{mapId='archive';player.x=1470;player.y=1600;chapterStage=13;setObjective('\u5730\u4e0b\u8056\u5802\u3067\u5c01\u5370\u306e\u6b20\u7247\u30923\u3064\u96c6\u3081\u308b');saveWorld()})}
    else if(selected==='archive-return'&&mapId==='archive'&&near(archiveDoor,120)){mapId='outside';player.x=forestShrine.x-65;player.y=forestShrine.y+70;saveWorld()}
    else if(selected==='forest-seal'&&mapId==='archive'&&chapterStage===13){const o=forestSeals.filter(v=>!v.found&&near(v,110)).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];if(o){playDialogue([[window.rpgSave.playerName||'\u5263\u58eb','\u6b20\u7247\u306b\u9ed2\u3044\u5263\u306e\u7d0b\u7ae0\u304c\u523b\u307e\u308c\u3066\u3044\u308b\u3002\u306a\u305c\u3001\u81ea\u5206\u306e\u5263\u3068\u540c\u3058\u306a\u3093\u3060\u2026\u2026']],()=>{o.found=true;const left=forestSeals.filter(v=>!v.found).length;chapterStage=left?13:14;setObjective(left?'\u5c01\u5370\u306e\u6b20\u7247\u3092\u96c6\u3081\u308b\uff08\u6b8b\u308a'+left+'\u3064\uff09':'\u7070\u51a0\u306e\u5c06\u306e\u3082\u3068\u3078\u9032\u3080');saveWorld()})}}
    else if(selected==='chapter4-boss'&&mapId==='archive'&&chapterStage===14&&near(forestBoss,75)&&Date.now()>=encounterCooldownUntil){chapterStage=14.5;playDialogue([['\u7070\u51a0\u306e\u5c06','\u4e09\u767e\u5e74\u524d\u3001\u304a\u524d\u306f\u3053\u306e\u5263\u3067\u4e16\u754c\u306b\u591c\u3092\u843d\u3068\u3057\u305f\u3002'],[window.rpgSave.playerName||'\u5263\u58eb','\u4ffa\u304c\u2026\u2026\uff1f'],['\u30ea\u30ea\u30a2','\u7b54\u3048\u3092\u805e\u304f\u306e\u306f\u3001\u3053\u3044\u3064\u3092\u5012\u3057\u3066\u304b\u3089\uff01']],()=>beginBattle('chapter4Boss'))}
    else if(selected==='wild-mob'&&mapId==='outside'&&Date.now()>=encounterCooldownUntil){const mob=crownwoodMobs.filter(m=>(defeatedWildMobs.get(m.id)||0)<=Date.now()).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];if(mob){pendingWildMobId=mob.id;beginBattle(mob.key)}}
    else if(selected==='outside-return'&&mapId==='outside'&&near(returnPoint,125)){mapId='ruins';player.x=750;player.y=565;mapTransitionLockUntil=Date.now()+1300;worldFrame.querySelector('.world-location').textContent='古代遺跡';say('冷たい石壁の奥へ戻った。');saveWorld();}
    else if(selected==='secret-gate'&&mapId==='ruins'&&near(secretGate,115)){pendingRealmEntry=true;held.clear();resetJoystick();realmPicker.showModal();}
    else if(selected==='relic-gate'&&mapId==='ruins'&&near(relicGate,115)&&chapterStage>=3){held.clear();resetJoystick();relicRealmPicker.showModal();}
    else if((selected==='enhance-gate'&&near(enhanceGate,110))||(selected==='breakthrough-gate'&&near(breakthroughGate,110))){held.clear();resetJoystick();gearMaterialPicker.showModal();}
    else if(selected==='growth-gate'&&mapId==='ruins'&&near(growthGate,115)){mapId='growth';player.x=1510;player.y=1370;mapTransitionLockUntil=Date.now()+1200;worldFrame.querySelector('.world-location').textContent='経験の回廊';setObjective('魔物から経験核を集めて祭壇で使おう');say('遺跡の脇道に、成長のための古い試練場が隠されていた。');saveWorld();}
    else if(selected==='growth-return'&&mapId==='growth'&&near(growthReturn,115)){mapId='ruins';player.x=growthGate.x;player.y=growthGate.y+100;mapTransitionLockUntil=Date.now()+1200;worldFrame.querySelector('.world-location').textContent='古代遺跡';saveWorld();}
    else if(selected==='growth-altar'&&mapId==='growth'&&near(growthAltar,100)){if(window.rpgUseGrowthCore?.())say('経験核を使い、経験値を得た。');else say('経験核を持っていない。回廊の魔物を倒そう。');}
    else if(selected==='memory-altar'&&mapId==='ruins'&&near(memoryAltar,100)&&chapterStage===4.5){playDialogue([['リリア','村で見つけた記録と、この遺跡の碑文……同じ印が刻まれている。'],[window.rpgSave.playerName||'名もなき剣士','碑文に触れると、黒い剣を掲げる自分の姿が一瞬だけ見えた。'],['リリア','あなたは、あの夜にここにいたの？　答えは鐘楼の記録にあるのかもしれない。'],['ナレーション','石板の奥から、鐘楼へ続く封印の道が開いた。'],[window.rpgSave.playerName||'名もなき剣士','確かめよう。灰の夜に何が起きたのか。']],()=>{memoryFound=true;chapterStage=5;setObjective('鐘楼への道を守る番兵に挑もう');saveWorld()});}
    else if(selected==='growth-foe'&&mapId==='growth'&&Date.now()>=encounterCooldownUntil){const mob=growthMobs.filter(m=>Math.hypot(player.x-m.x,player.y-m.y)<58).sort((a,b)=>Math.hypot(player.x-a.x,player.y-a.y)-Math.hypot(player.x-b.x,player.y-b.y))[0];if(mob)beginBattle(mob.key);}
    else if(selected==='secret-return'&&mapId==='secret'&&near(secretReturn,115)){mapId='ruins';mapTransitionLockUntil=Date.now()+1300;player.x=secretGate.x;player.y=secretGate.y+100;worldFrame.querySelector('.world-location').textContent='古代遺跡';say('遺跡の通路へ戻った。');saveWorld();}
    else if(selected==='secret-foe'&&mapId==='secret'&&Date.now()>=encounterCooldownUntil&&near(secretFoe,58)){beginBattle(secretRealmKind==='relic-enhance'?'relic-enhance':secretRealmKind==='relic'?'relic-'+window.selectedSecretSet:secretRealmKind==='enhance'?'enhance':secretRealmKind?.startsWith('break-')?secretRealmKind:'secret-'+window.selectedSecretSet);}
    else if(selected==='village-home'&&mapId==='outside'&&villageHomes.some(h=>Math.hypot(player.x-h.doorX,player.y-h.doorY)<78)){const h=villageHomes.filter(h=>Math.hypot(player.x-h.doorX,player.y-h.doorY)<78).sort((a,b)=>Math.hypot(player.x-a.doorX,player.y-a.doorY)-Math.hypot(player.x-b.doorX,player.y-b.doorY))[0];currentHouseReturn={x:h.doorX,y:h.doorY+65};currentHouseIndex=h.id;currentHouseTitle=h.name;mapId='house';player.x=homeInsideDoor.x;player.y=homeInsideDoor.y-75;mapTransitionLockUntil=Date.now()+1100;saveWorld();}
    else if(selected==='homestead-door'&&mapId==='outside'&&Math.hypot(player.x-homestead.x,player.y-homestead.y)<82){currentHouseReturn={x:homestead.x+150,y:homestead.y+90};currentHouseIndex=-1;currentHouseTitle='主人公の家';mapId='house';player.x=homeInsideDoor.x;player.y=homeInsideDoor.y-75;mapTransitionLockUntil=Date.now()+1100;saveWorld();}
    else if(selected==='house-loot'&&mapId==='house'&&currentHouseIndex>=0&&Math.hypot(player.x-1555,player.y-1375)<100){const h=villageHomes[currentHouseIndex];if(h&&!homeLootTaken.has(h.id)){homeLootTaken.add(h.id);if(h.loot.item==='crystals')window.rpgSave.crystals+=h.loot.qty;else window.rpgSave.inventory[h.loot.item]=(window.rpgSave.inventory[h.loot.item]||0)+h.loot.qty;window.rpgSaveGame?.();window.dispatchEvent(new Event('rpg-growth-updated'));saveWorld();say(h.resident+'\u306e\u7f6e\u304d\u571f\u7523: '+h.loot.label+'\u3092\u898b\u3064\u3051\u305f\u3002')}}
    else if(selected==='house-exit'&&mapId==='house'&&Math.hypot(player.x-homeInsideDoor.x,player.y-homeInsideDoor.y)<100){mapId='outside';player.x=currentHouseReturn.x;player.y=currentHouseReturn.y;mapTransitionLockUntil=Date.now()+1100;saveWorld();}
    else if(selected==='gald'&&near(summoner,125)&&chapterStage===3&&!summonMet){summonMet=true;playDialogue(chapterDialogues.gald,()=>{window.rpgJoinGald?.();chapterStage=3.5;setObjective('\u7070\u5c01\u77f3\u30923\u3064\u96c6\u3081\u3088\u3046');say('\u30ac\u30eb\u30c9\u306f\u3001\u9418\u697c\u306e\u5c01\u5370\u304c\u5f31\u307e\u3063\u3066\u3044\u308b\u3068\u8aac\u660e\u3057\u305f\u3002\u5c01\u77f3\u3092\u96c6\u3081\u308c\u3070\u3001\u4e2d\u306b\u5165\u308b\u9053\u304c\u958b\u304f\u306f\u305a\u3060\u3002');});}
    else if(selected==='gald'&&near(summoner,125)&&chapterStage===3.6){playDialogue([[window.rpgSave.playerName||'\u540d\u3082\u306a\u304d\u5263\u58eb','\u5c01\u77f3\u306f\u96c6\u3081\u305f\u3002\u9418\u697c\u3078\u5411\u304b\u3046\u9053\u306f\u958b\u3051\u3089\u308c\u308b\u304b\uff1f'],['\u30ac\u30eb\u30c9','\u3088\u3057\u3002\u3053\u308c\u306f\u53e4\u3044\u8a18\u9332\u306b\u51fa\u3066\u304f\u308b\u5370\u3060\u3002\u751f\u5b58\u8005\u306a\u3089\u3001\u706b\u707d\u306e\u591c\u306b\u898b\u305f\u3082\u306e\u3092\u8a71\u305b\u308b\u3060\u308d\u3046\u3002'],['\u30ea\u30ea\u30a2','\u5370\u306e\u5f62\u304c\u3001\u79c1\u304c\u76ee\u899a\u3081\u305f\u907a\u8de1\u306e\u58c1\u753b\u3068\u540c\u3058\u306a\u306e\u3002\u3042\u306e\u5c11\u5973\u306b\u8a71\u3092\u805e\u304d\u306b\u884c\u3053\u3046\u3002']],()=>{chapterStage=4;setObjective('\u751f\u5b58\u8005\u304b\u3089\u706b\u707d\u306e\u591c\u306e\u8a71\u3092\u805e\u3053\u3046');saveWorld()});}
    else if(selected==='ward'&&mapId==='outside'&&chapterStage===3.5&&wardSites.some(o=>!o.found&&near(o,90))){const i=wardSites.map((o,index)=>({o,index,d:Math.hypot(player.x-o.x,player.y-o.y)})).filter(v=>!v.o.found&&v.d<90).sort((a,b)=>a.d-b.d)[0]?.index??-1;if(i>=0){const lines=['\u7070\u306e\u5c01\u77f3\u306f\u3001\u7981\u65ad\u306e\u8853\u3092\u5c01\u3058\u308b\u305f\u3081\u306e\u3082\u306e\u3060\u3002','\u53e4\u3044\u6587\u7ae0\u306b\u3001\u9418\u697c\u306e\u9375\u304c\u4e09\u3064\u306e\u5c01\u77f3\u306b\u5206\u3051\u3089\u308c\u305f\u3068\u3042\u308b\u3002','\u5c01\u77f3\u306e\u88cf\u306b\u3001\u9ed2\u3044\u5263\u306e\u523b\u5370\u304c\u6b8b\u3063\u3066\u3044\u305f\u3002'][i];playDialogue([[window.rpgSave.playerName||'\u540d\u3082\u306a\u304d\u5263\u58eb',lines]],()=>{wardSites[i].found=true;saveWorld();const left=wardSites.filter(o=>!o.found).length;if(!left){chapterStage=3.6;setObjective('\u30ac\u30eb\u30c9\u306b\u5c01\u77f3\u3092\u5c4a\u3051\u3088\u3046');say('\u4e09\u3064\u306e\u5c01\u77f3\u3092\u96c6\u3081\u305f\u3002\u30ac\u30eb\u30c9\u306b\u6e21\u305d\u3046\u3002')}else setObjective('\u5c01\u77f3\u3092\u63a2\u305d\u3046\uff08'+left+'\u3064\uff09')})}}
    else if(selected==='survivor'&&near(witness,115)&&chapterStage===4){playDialogue(chapterDialogues.survivor,()=>{chapterStage=4.1;setObjective('村の周辺で鐘楼へ続く手がかりを3つ探そう');});}
    else if(selected==='clue'&&chapterStage===4.1&&Date.now()>=encounterCooldownUntil&&clueSites.some(o=>near(o,90))){const i=clueSites.map((o,index)=>({o,index,d:Math.hypot(player.x-o.x,player.y-o.y)})).filter(v=>v.d<90&&!v.o.found).sort((a,b)=>a.d-b.d)[0]?.index??-1;if(i>=0){playDialogue(chapterDialogues.traces[i],()=>{clueSites[i].found=true;saveWorld();if(clueSites.every(o=>o.found)){chapterStage=4.5;setObjective('\u907a\u8de1\u306b\u623b\u308a\u3001\u8a18\u61b6\u306e\u7891\u6587\u3092\u8abf\u3079\u3088\u3046');say('\u4e09\u3064\u306e\u624b\u639b\u304b\u308a\u304c\u305d\u308d\u3063\u305f\u3002\u907a\u8de1\u306e\u7891\u6587\u3068\u540c\u3058\u5370\u3060\u3002\u30ea\u30ea\u30a2\u3068\u907a\u8de1\u3078\u623b\u308d\u3046\u3002')}else{setObjective('\u6b8b\u308a\u306e\u624b\u639b\u304b\u308a\u3092\u63a2\u305d\u3046\uff08'+clueSites.filter(o=>!o.found).length+'\u3064\uff09');say('\u624b\u639b\u304b\u308a\u3092\u8a18\u9332\u3057\u305f\u3002\u3053\u306e\u8fd1\u304f\u306b\u9b54\u7269\u306e\u6c17\u914d\u306f\u306a\u3044\u3002')}})}else say('\u3053\u3053\u306f\u3082\u3046\u8abf\u3079\u305f\u3002')}
    else if(selected==='road-guard'&&near(roadGuard,58)&&chapterStage===5&&Date.now()>=encounterCooldownUntil){chapterStage=5.5;beginBattle('road');}
    else if(selected==='elder'&&near(elder,115)&&chapterStage===6){playDialogue(chapterDialogues.elder,()=>{chapterStage=7;setObjective('\u6559\u4f1a\u8de1\u306e\u5b9d\u7bb1\u304b\u3089\u53e4\u6587\u66f8\u3092\u898b\u3064\u3051\u3088\u3046');});}
    else if(selected==='chest'&&near(chest,105)&&chapterStage===7&&!chest.opened){chest.opened=true;if(typeof save!=='undefined'){save.crystals+=30;saveGame();}playDialogue(chapterDialogues.manuscript,()=>{chapterStage=8;setObjective('鐘楼の守りを破って、頂上を目指そう');});}
    else if(selected==='chest'&&near(chest,105)&&chapterStage<7)say('\u53e4\u3044\u5b9d\u7bb1\u3060\u3002\u4eca\u306f\u6751\u4eba\u3092\u52a9\u3051\u3001\u6559\u4f1a\u306e\u8a18\u9332\u3092\u63a2\u3059\u306e\u304c\u5148\u3060\u3002');
    else if(selected==='bell-guard'&&near(bellGuard,58)&&chapterStage===8&&Date.now()>=encounterCooldownUntil){chapterStage=8.2;playDialogue(chapterDialogues.bellGuard,()=>beginBattle('bellGuard'));}
    else if(selected==='boss'&&near(chapterBoss,58)&&chapterStage===8.7&&Date.now()>=encounterCooldownUntil){chapterStage=9.5;playDialogue(chapterDialogues.bossIntro,()=>beginBattle('chapterBoss'));}
    else if(selected==='ruins-lilia'&&near(traveler,115)&&chapterStage>1)say('\u30ea\u30ea\u30a2\u300c\u3053\u306e\u5263\u306b\u53cd\u5fdc\u3057\u3066\u3044\u308b\u9b54\u7269\u304c\u3044\u308b\u3002\u6c17\u3092\u3064\u3051\u3066\u300d');
    else if(selected==='gald'&&near(summoner,125)&&chapterStage>3)say('\u30ac\u30eb\u30c9\u300c\u9418\u697c\u3078\u306e\u9053\u3092\u53d6\u308a\u623b\u305b\u3002\u751f\u5b58\u8005\u304c\u5730\u4e0b\u306b\u3044\u308b\u300d');
    else if(selected==='slime'&&mapId==='ruins'&&near(slime,58)&&chapterStage===2&&Date.now()>=encounterCooldownUntil){slimeMet=true;chapterStage=2.5;beginBattle('gate');}
    else if(selected==='farm'&&mapId==='outside'&&Math.hypot(player.x-farmPlot.x,player.y-farmPlot.y)<62&&!window.rpgSave.structures.farm){if(window.rpgBuildStructure('farm')){serviceMode='farm';renderVillageService('畑を作りました。種は市で買えます。')}else say('畑には木材6、石材4が必要です。')}
    else if(selected==='workbench'&&mapId==='outside'&&Math.hypot(player.x-workbench.x,player.y-workbench.y)<62&&!window.rpgSave.structures.workbench){if(window.rpgBuildStructure('workbench')){serviceMode='workbench';renderVillageService('作業台を作りました。レシピを選べます。')}else say('作業台には木材8、石材6が必要です。')}
    else if(selected==='cookpot'&&mapId==='outside'&&Math.hypot(player.x-cookpot.x,player.y-cookpot.y)<78){serviceMode='cook';renderVillageService()}
    else if(selected==='homestead'&&mapId==='outside'&&Math.hypot(player.x-homestead.x,player.y-homestead.y)<140){say('ここがあなたの土地だ。作業台で装備を作り、畑で薬草を育てられる。');}
    else if(selected==='farm'&&mapId==='outside'&&Math.hypot(player.x-farmPlot.x,player.y-farmPlot.y)<78){serviceMode='farm';renderVillageService()}else if(selected==='workbench'&&mapId==='outside'&&Math.hypot(player.x-workbench.x,player.y-workbench.y)<78){serviceMode='workbench';renderVillageService()}
    else say('\u7070\u306b\u8986\u308f\u308c\u305f\u907a\u8de1\u3060\u3002\u8db3\u5143\u306b\u6c17\u3092\u3064\u3051\u3066\u9032\u3082\u3046\u3002');
  }
  let messageTimer;
  function say(text) {
    message.textContent=text;
    message.classList.add('visible');
    clearTimeout(messageTimer);
    messageTimer=setTimeout(()=>message.classList.remove('visible'),3600);
  }
  message.textContent = '\u53e4\u4ee3\u907a\u8de1\u3067\u76ee\u3092\u899a\u307e\u3057\u305f\u3002\u30ea\u30ea\u30a2\u306b\u8fd1\u3065\u3044\u3066\u8a71\u3092\u805e\u3053\u3046\u3002';
  function block(x,y,w,h,color) { ctx.fillStyle=color; ctx.fillRect(Math.round(x),Math.round(y),w,h); }
  function drawTree(x,y) {
    block(x-30,y+14,62,12,'#233c32');
    block(x-8,y-7,17,35,'#68452f');
    block(x-35,y-30,70,30,'#17493b');
    block(x-25,y-48,53,24,'#1c5943');
    block(x-14,y-63,32,20,'#276b4a');
    block(x-22,y-45,10,7,'#4e8a56');
    block(x+12,y-29,9,7,'#39774c');
  }
  function drawPerson(x,y,kind,dir,step,label) {
    const crops={traveler:{x:20,y:90,w:105,h:155},summoner:{x:365,y:90,w:105,h:155},elder:{x:1055,y:586,w:120,h:145},villager:{x:10,y:586,w:85,h:145},'villager-b':{x:270,y:586,w:85,h:145},merchant:{x:535,y:586,w:90,h:145},priest:{x:795,y:586,w:90,h:145},child:{x:1310,y:586,w:85,h:145},companion:{x:20,y:90,w:105,h:155},kai:{x:365,y:90,w:105,h:155}};const art=crops[kind]||crops.villager;
    if (characterArt) {
      const bob = step ? Math.sin(step) * 2 : 0;
      const w = ['traveler','companion','kai'].includes(kind) ? 63 : kind === 'elder' ? 76 : 58, h = ['traveler','companion','kai'].includes(kind) ? 94 : kind === 'elder' ? 104 : 88;
      ctx.drawImage(characterArt, art.x, art.y, art.w, art.h, x-w/2, y-h+bob, w, h);
      if (label) { ctx.font='14px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.fillText(label,x,y-h-5); }
      return;
    }
    const bob = step ? Math.sin(step) * 2 : 0;
    const colors = kind === 'traveler'
      ? {body:'#44434b',light:'#b8b4b0',head:'#dfcbb6',hair:'#302b34',boots:'#29272e'}
      : kind === 'summoner'
        ? {body:'#4d5147',light:'#9b986e',head:'#c8b39b',hair:'#49413a',boots:'#39342e'}
        : {body:'#5c9b4e',light:'#a1d36b',head:'#bfe98b',hair:'#538c42',boots:'#3c4936'};
    block(x-13,y-1+bob,26,20,colors.body);
    block(x-17,y-13+bob,34,11,colors.light);
    block(x-9,y-27+bob,18,14,colors.head);
    block(x-11,y-31+bob,22,7,colors.hair);
    block(x-10,y+18+bob,8,10,colors.boots);
    block(x+3,y+18+bob,8,10,colors.boots);
    block(x-5,y-23+bob,3,3,'#211d26');
    block(x+3,y-23+bob,3,3,'#211d26');
    if(label){ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(label,x,y-42)}
  }
  function drawSlime() {
    const x=slime.x,y=slime.y;
    if (characterArt) { ctx.drawImage(characterArt, 12, 858, 78, 82, x-31, y-58, 62, 66); return; }
    block(x-21,y+9,42,7,'#262b2b');
    block(x-19,y-5,38,16,'#677568');block(x-15,y-13,30,11,'#829080');
    block(x-8,y-18,16,8,'#a2aa91');block(x-4,y-9,4,8,'#d0c7a4');
    block(x-9,y-2,4,5,'#25282a');block(x+6,y-2,4,5,'#25282a');block(x-4,y+5,8,2,'#35312d');
  }
  function drawWanderingMonster(mob,pos){const custom=mob.key==='wildBellStag'?forestEnemyArt.bell:mob.key==='wildStarMoth'?forestEnemyArt.moth:null;if(custom?.complete&&custom.naturalWidth)ctx.drawImage(custom,pos.x-48,pos.y-92,96,104);else drawMonsterAt(pos);ctx.fillStyle='#f2e6c9';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText(mob.label,pos.x,pos.y-88);ctx.textAlign='start'}
  function drawMonsterAt(obj, boss=false) {
    if(characterArt){const r=boss?{x:560,y:830,w:132,h:145}:{x:275,y:830,w:100,h:125};ctx.drawImage(characterArt,r.x,r.y,r.w,r.h,obj.x-(boss?43:34),obj.y-(boss?105:80),boss?86:68,boss?105:80);}
    else drawSlime();
    ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillStyle='#f4e5cc';ctx.fillText(boss?'灰鎧の将':'鐘楼の番兵',obj.x,obj.y-(boss?110:86));
  }
  function drawHero() {
    const down = [{x:400,y:26,w:158,h:222},{x:580,y:26,w:158,h:222},{x:765,y:26,w:170,h:222}];
    const side = [{x:405,y:265,w:165,h:226},{x:580,y:265,w:165,h:226},{x:765,y:265,w:165,h:226},{x:940,y:265,w:145,h:226},{x:1080,y:265,w:165,h:226}];
    const up = [{x:400,y:495,w:160,h:208},{x:580,y:495,w:165,h:208},{x:765,y:495,w:165,h:208},{x:940,y:495,w:160,h:208}];
    const frames = player.dir === 'down' ? down : player.dir === 'up' ? up : side;
    const frame = frames[player.moving ? Math.floor(player.step / 3) % frames.length : 0];
    const bob = player.moving ? 0 : Math.sin(player.step) * 1.5;
    const width = 78, height = 108, x = player.x - width / 2, y = player.y - height + bob;
    if (spriteSheet.complete && spriteSheet.naturalWidth) {
      ctx.save();
      if (player.dir === 'right') { ctx.translate(player.x * 2, 0); ctx.scale(-1, 1); }
      ctx.drawImage(spriteSheet, frame.x, frame.y, frame.w, frame.h, x, y, width, height);
      ctx.restore();
    } else {
      block(player.x-14,player.y-35,28,25,'#33283e');
      block(player.x-17,player.y-17,34,15,'#703f59');
      block(player.x-11,player.y-49,22,20,'#e1c4bb');
      block(player.x-13,player.y-54,26,11,'#211c2c');
      block(player.x-12,player.y+1,9,12,'#37303e');
      block(player.x+3,player.y+1,9,12,'#37303e');
    }
  }
  function drawFieldActor() {
    const id=['hero','lilia','kai','gald'].includes(window.rpgSave.fieldCharacter)?window.rpgSave.fieldCharacter:'hero';
    if(id==='hero'){drawHero();return}
    if(!characterArt){drawPerson(player.x,player.y,id==='kai'?'kai':'companion',player.dir,player.step,'');return}
    const poses=id==='lilia'?{down:[18,90,112,150],side:[142,90,112,150],up:[238,90,82,150]}:{down:[365,90,105,150],side:[470,90,105,150],up:[570,90,88,150]};
    const pose=player.dir==='down'?poses.down:player.dir==='up'?poses.up:poses.side;
    const stride=player.moving?(Math.floor(player.step*3)%2?2:0):Math.sin(player.step)*.7;
    const w=62,h=88,x=player.x-w/2,y=player.y-h+stride;
    ctx.save();if(player.dir==='right'){ctx.translate(player.x*2,0);ctx.scale(-1,1)}
    ctx.imageSmoothingEnabled=false;ctx.drawImage(characterArt,pose[0],pose[1],pose[2],pose[3],x,y,w,h);ctx.restore();
  }
  function drawChest() {
    block(chest.x-23,chest.y+6,46,9,'#26372f');
    block(chest.x-20,chest.y-19,40,25,chest.opened?'#705d3c':'#9a612b');
    block(chest.x-22,chest.y-24,44,10,chest.opened?'#897048':'#cc913d');
    block(chest.x-4,chest.y-18,8,12,'#f3d16f');
    block(chest.x-14,chest.y-15,28,3,'#e8ae50');
    block(chest.x-18,chest.y-34,36,3,'#f3d16f');
  }
  function drawExit(o,label){block(o.x-46,o.y+12,92,13,'#252624');block(o.x-39,o.y-49,13,61,'#69665e');block(o.x+26,o.y-49,13,61,'#69665e');block(o.x-48,o.y-56,25,12,'#8b8576');block(o.x+22,o.y-56,26,12,'#8b8576');block(o.x-32,o.y-65,64,13,'#777166');block(o.x-24,o.y-58,48,8,'#918a78');block(o.x-23,o.y-43,46,54,'#181d20');block(o.x-18,o.y-39,36,48,'#252b2c');block(o.x-12,o.y-34,5,42,'#353b3a');block(o.x+6,o.y-34,5,42,'#353b3a');block(o.x-45,o.y+10,90,5,'#a59a7e');ctx.fillStyle='#ffe9b0';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(label,o.x,o.y-76);ctx.textAlign='start'}
  function drawHomestead(){const x=homestead.x,y=homestead.y;block(x-104,y+32,208,15,'#2c2a24');block(x-91,y-58,182,92,'#665947');block(x-106,y-67,212,22,'#352d28');block(x-83,y-90,166,27,'#4b3c31');block(x-17,y-5,34,40,'#252522');block(x-64,y-43,28,29,'#242a29');block(x+37,y-43,28,29,'#242a29');block(x-59,y-39,18,18,'#b2774e');block(x+42,y-39,18,18,'#b2774e');block(x-4,y-4,8,8,'#e3bd69');ctx.fillStyle='#f3e2b9';ctx.font='13px sans-serif';ctx.textAlign='center';ctx.fillText(save.playerName?save.playerName+'の家':'主人公の家',x,y-101);ctx.textAlign='start'}
  function drawFarm(){const x=farmPlot.x,y=farmPlot.y,crop=window.rpgSave.farmCrop,ready=Boolean(crop&&Date.now()>=Number(window.rpgSave.farmReadyAt||0)),cropColor={herb:'#84a64d',mushroom:'#c58a73',grain:'#d2ae54',root:'#c46b53'}[crop]||'#668749';block(x-86,y+22,172,12,'#34271e');block(x-80,y-12,160,38,'#60442b');block(x-75,y-8,150,27,'#49351f');for(let row=0;row<3;row++){block(x-68,y-3+row*9,136,3,'#765639');for(let i=0;i<5;i++){const px=x-54+i*26,py=y-4+row*9;if(crop){block(px-2,py-7,4,8,cropColor);block(px-8,py-11,8,4,cropColor);block(px+1,py-14,8,4,ready?'#b2c779':cropColor)}else block(px-2,py-1,4,2,'#9a8254')}}block(x-91,y-15,10,44,'#87613b');block(x+81,y-15,10,44,'#87613b');ctx.fillStyle='#f5e8c8';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(crop?(ready?'収穫できます':({herb:'薬草',mushroom:'灰茸',grain:'穀物',root:'根菜'}[crop]+'を育成中')):'種まき待ちの畑',x,y-27);ctx.textAlign='start'}  function drawWorkbench(){const x=workbench.x,y=workbench.y;block(x-45,y+5,90,9,'#30291f');block(x-39,y-25,78,30,'#795333');block(x-43,y-30,86,8,'#a37b4e');block(x-29,y-18,15,4,'#d1b56c');block(x+17,y-21,13,5,'#c8c2a7');ctx.fillStyle='#f3e4c1';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText('作業台',x,y-39);ctx.textAlign='start'}
  function drawConstruction(o,label,cost){const x=o.x,y=o.y;block(x-55,y+12,110,8,'#342f26');block(x-48,y-12,96,5,'#8b744f');block(x-48,y+2,96,5,'#8b744f');for(let i=0;i<4;i++)block(x-43+i*28,y-8,5,18,'#a48c61');ctx.fillStyle='#f4e6c4';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText(label+'を建てる',x,y-27);ctx.fillStyle='#d6c69f';ctx.fillText(cost,x,y+34);ctx.fillStyle='#d6c69f';ctx.fillText('所持 木'+(window.rpgSave.inventory.wood||0)+' 石'+(window.rpgSave.inventory.stone||0),x,y+49);ctx.textAlign='start'}
  function drawHouseInterior(){const palettes=['#66513d','#61505a','#514f3d','#4c514b','#65533f','#574c3a','#4a5148','#655047','#4d4c59','#4c5355'];const floor=palettes[(currentHouseIndex+10)%10];block(0,0,WORLD_W,WORLD_H,'#000');for(let y=300;y<2120;y+=88)for(let x=1200;x<1740;x+=92){block(x,y,88,84,floor);block(x+3,y+3,82,2,'#8d7652');block(x+3,y+5,2,75,'#514333')}block(1180,300,18,2200,'#2d2925');block(1740,300,18,2200,'#2d2925');block(1180,300,578,18,'#2d2925');block(1180,2100,578,18,'#2d2925');block(1320,1180,300,120,'#382b25');block(1340,1160,260,35,'#8d674b');ctx.fillStyle='#f0d8a6';ctx.font='16px sans-serif';ctx.fillText(currentHouseTitle,1300,1250);const h=villageHomes[currentHouseIndex];if(h){ctx.font='12px sans-serif';ctx.fillStyle='#e5cfaa';ctx.fillText(h.resident+'\u306e\u5bb6',1300,1275);ctx.fillStyle='#d2b875';ctx.fillText(homeLootTaken.has(h.id)?'\u7a7a\u306b\u306a\u3063\u305f\u7bb1':'\u8abf\u3079\u3089\u308c\u308b\u54c1\u304c\u3042\u308b',1300,1300)}}
  function drawHouseFurniture(){const x=1430,y=1430;block(x-65,y+20,130,12,'#30251e');block(x-58,y-20,116,42,currentHouseIndex%3===0?'#75523a':currentHouseIndex%3===1?'#4b5960':'#65543c');block(x-52,y-34,104,18,'#c0a078');if(currentHouseIndex%3===0){block(x+75,y-32,34,46,'#5e4935');block(x+79,y-39,27,9,'#aa8250');block(x+84,y-16,16,19,'#d2b880')}else if(currentHouseIndex%3===1){block(x-105,y-18,35,40,'#564336');block(x-110,y-27,46,9,'#af8d58');block(x+82,y-20,38,7,'#9c8052');for(let i=0;i<3;i++)block(x+86+i*10,y-36,6,16,'#715942')}else{block(x+80,y-20,40,40,'#494d3e');block(x+75,y-28,50,9,'#a88955');block(x-112,y-14,35,36,'#574536');block(x-116,y-22,43,9,'#9e784c')}const h=villageHomes[currentHouseIndex];if(h&&!homeLootTaken.has(h.id)){const qx=1555,qy=1375;block(qx-24,qy+12,48,8,'#211e1a');block(qx-20,qy-10,40,24,'#815836');block(qx-23,qy-15,46,7,'#d3ad6d');block(qx-4,qy-8,8,8,'#f3d57d');ctx.fillStyle='#fff0c0';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText(h.loot.label,qx,qy-24);ctx.textAlign='start'}}
  function drawMarketStall(){const x=shopStall.x,y=shopStall.y;block(x-58,y+18,116,10,'#30251e');block(x-49,y-24,98,38,'#775536');block(x-56,y-31,112,9,'#c59a54');block(x-52,y-65,104,34,'#6b3734');block(x-56,y-69,112,8,'#d5b273');for(let i=0;i<4;i++)block(x-38+i*24,y-12,13,13,['#83a04f','#9d7443','#8c9654','#bc8750'][i]);drawPerson(x,y-66,'merchant','down',0,'種苗商');ctx.fillStyle='#fff0c7';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('種苗と旅の市',x,y-86);ctx.textAlign='start'}function drawCookpot(){const x=cookpot.x,y=cookpot.y;block(x-22,y+9,44,7,'#302820');block(x-17,y-11,34,20,'#4d4540');block(x-14,y-17,28,8,'#95846a');block(x-3,y-8,6,6,'#d99b51');block(x-27,y-20,54,4,'#6b6255');ctx.fillStyle='#f0e3bd';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText('\u6599\u7406\u934b',x,y-28);ctx.textAlign='start'}
  function drawSecretRealm(){block(0,0,WORLD_W,WORLD_H,'#000');const a=Math.max(1200,Math.floor((player.x-W/2)/100)*100),b=Math.max(1080,Math.floor((player.y-H/2)/90)*90);for(let y=b;y<Math.min(1550,b+H+120);y+=90)for(let x=a;x<Math.min(1850,a+W+140);x+=100){block(x,y,94,84,'#292b2c');block(x+4,y+4,86,76,((x+y)/10)%3===0?'#343533':'#303233');block(x+7,y+12,80,3,'#454444');if((x+y)%5===0)block(x+66,y+58,18,5,'#61483b')}for(let x=1200;x<1850;x+=70){block(x,1080,68,22,'#4e4b43');block(x,1528,68,22,'#4e4b43')}for(let y=1090;y<1530;y+=70){block(1200,y,22,68,'#4e4b43');block(1828,y,22,68,'#4e4b43')}for(const p of [[1460,1190],[1630,1310],[1380,1330],[1690,1170]]){block(p[0]-22,p[1]+9,44,8,'#201f20');block(p[0]-18,p[1]-22,36,34,'#47413a');block(p[0]-12,p[1]-30,24,12,'#55463d');block(p[0]-4,p[1]-22,8,13,'#a56841')}ctx.fillStyle='#dfb47c';ctx.font='14px sans-serif';ctx.fillText('忘却の秘境',player.x-80,player.y-245)}
  function drawRestSpot(o,label){const x=o.x,y=o.y;ctx.save();ctx.globalAlpha=.26;ctx.fillStyle='#f8c969';ctx.beginPath();ctx.arc(x,y-10,54,0,Math.PI*2);ctx.fill();ctx.restore();block(x-34,y+18,68,8,'#29251f');block(x-23,y+7,46,10,'#a98754');block(x-16,y-1,8,8,'#db9c4f');block(x+9,y-1,8,8,'#db9c4f');block(x-4,y-17,8,19,'#f3cf72');block(x-1,y-26,3,9,'#fff1b3');ctx.fillStyle='#fff1ce';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(label,x,y-40);ctx.font='10px sans-serif';ctx.fillStyle='#e7d8b4';ctx.fillText('HP / MP',x,y+39);ctx.textAlign='start'}
  function drawGrowthMarker(o,label){const x=o.x,y=o.y;block(x-20,y+16,40,7,'#1e2521');block(x-15,y-11,30,28,'#554b36');block(x-9,y-20,18,11,'#947448');block(x-3,y-8,6,15,'#f2d27b');ctx.fillStyle='#f5e5b9';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText(label,x,y-29);ctx.textAlign='start'}
  function drawGrowthRealm(){ctx.fillStyle='#000';ctx.fillRect(0,0,WORLD_W,WORLD_H);ctx.fillStyle='#29241e';ctx.fillRect(1200,1080,650,470);for(let y=1092;y<1520;y+=64)for(let x=1212;x<1830;x+=68){block(x,y,61,57,'#39342d');block(x+3,y+3,55,3,'#52483a');if((x+y)%4===0)block(x+40,y+38,9,5,'#84633c')}block(1200,1080,650,20,'#514638');block(1200,1530,650,20,'#514638');block(1200,1080,20,470,'#514638');block(1830,1080,20,470,'#514638');for(const p of [[1330,1190],[1725,1200],[1310,1480],[1770,1470]]){block(p[0]-25,p[1]+15,50,8,'#1c201f');block(p[0]-18,p[1]-24,36,36,'#605039');block(p[0]-11,p[1]-36,22,12,'#947447');block(p[0]-3,p[1]-22,6,18,'#e8c774')}ctx.fillStyle='#e6cf9f';ctx.font='14px sans-serif';ctx.fillText('\u7d4c\u9a13\u306e\u56de\u5eca',player.x-58,player.y-245)}
  function drawSecretMonster(o){if(characterArt){ctx.drawImage(characterArt,550,830,140,145,o.x-53,o.y-112,106,112);ctx.drawImage(characterArt,1070,830,100,130,o.x+22,o.y-88,73,88)}else drawMonsterAt(o,true);ctx.fillStyle='#efd9a0';ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText(o.label||'\u79d8\u5883\u306e\u9b54\u7269',o.x,o.y-120);ctx.textAlign='start'}
  function drawInn() {
    const x=village.x,y=village.y;
    block(x-82,y+27,166,13,'#292b2b');block(x-70,y+20,140,11,'#5c5549');
    block(x-62,y-48,124,72,'#777064');block(x-62,y-48,124,8,'#393534');
    for(let px=x-51;px<x+57;px+=28){block(px,y-39,4,62,'#4c4540');block(px+5,y-5,17,4,'#91836c')}
    block(x-74,y-65,148,28,'#302b2a');block(x-61,y-80,121,19,'#51403a');
    block(x-69,y-64,28,16,'#272729');block(x+34,y-61,29,18,'#292729');block(x-16,y-31,33,57,'#262526');
    block(x-11,y-23,22,50,'#433630');block(x+7,y-6,3,3,'#9b6945');
    block(x-48,y-32,20,20,'#343434');block(x+28,y-30,20,20,'#343434');
    block(x-44,y-28,13,12,'#7d827b');block(x+32,y-26,13,12,'#74766d');
    block(x-5,y-76,10,25,'#5c5144');block(x+5,y-70,28,5,'#706050');
    block(x-88,y-23,24,8,'#75634e');block(x-82,y-15,8,20,'#514436');
    // A single ember still burns under the broken eaves.
    block(x-3,y-17,7,8,'#c16a3c');block(x-1,y-15,3,5,'#e4b46b');
  }
  function drawPillar(x,y) {
    block(x-34,y+24,68,12,'#242729');block(x-27,y-24,54,52,'#373a3b');
    block(x-31,y-28,62,12,'#66645d');block(x-23,y-19,46,9,'#77736a');
    block(x-18,y-12,36,28,'#4c4c48');block(x-11,y-9,6,22,'#5e5c54');
    block(x+9,y-14,6,29,'#383a3a');block(x-25,y+16,49,7,'#343536');
    block(x-31,y-31,12,5,'#898274');block(x+18,y-29,10,4,'#817b6e');
  }
  function drawForestTree(t){
    const {x,y,size}=t,b=(ox,oy,w,h,c)=>block(Math.round(x+ox*size),Math.round(y+oy*size),Math.max(2,Math.round(w*size)),Math.max(2,Math.round(h*size)),c);
    b(-30,14,61,12,'#26382c');b(-7,-7,15,33,'#65482f');b(-33,-35,67,33,'#27492f');
    b(-27,-48,54,25,'#315b35');b(-17,-61,35,22,'#3b693d');
    b(-20,-45,13,8,'#527e42');b(9,-31,12,9,'#527a3c');b(-6,-59,8,7,'#648849');
    b(20,-18,8,5,'#d1a04c');
  }
  function drawAncientRuin(camX=0,camY=0) {
    block(0,0,WORLD_W,WORLD_H,'#000');
    for(let y=Math.max(250,Math.floor(camY/TILE)*TILE);y<Math.min(1300,camY+H+TILE);y+=TILE)for(let x=Math.max(0,Math.floor(camX/TILE)*TILE);x<Math.min(1800,camX+W+TILE);x+=TILE){
      const k=(x/50*7+y/50*11)%9;
      block(x,y,49,49,k<3?'#41413e':k<6?'#3b3c3a':'#454440');
      block(x+2,y+2,45,2,'#50504b');block(x+2,y+4,2,40,'#484843');
      if(k===0)block(x+34,y+27,8,3,'#343638');
    }
    // Perimeter masonry makes the ruin a readable enclosed dungeon instead of an endless floor.
    for(let x=0;x<1800;x+=90){block(x,250,88,24,'#68645b');block(x,1270,88,24,'#68645b');block(x+5,254,5,17,'#888176');block(x+5,1274,5,17,'#888176')}
    for(let y=270;y<1270;y+=82){block(0,y,24,80,'#68645b');block(1776,y,24,80,'#68645b');block(3,y+7,17,5,'#888176');block(1780,y+7,17,5,'#888176')}
    // The sealed stairway and cracked gate mark the only route into the ruin.
    block(470,236,330,72,'#171a1c');block(490,222,290,26,'#585650');
    for(let y=246;y<320;y+=18){block(520,y,230,8,'#777165');block(530,y+8,210,7,'#454440')}
    block(577,312,116,21,'#242629');block(589,300,92,14,'#8b806d');
    // Broken columns, fallen blocks and ash drifts are authored as separate landmarks.
    trees.forEach(t=>drawPillar(t.x,t.y));
    [[210,515,74,28],[405,845,92,32],[925,790,88,26],[1020,420,56,22],[695,935,80,27],[1510,580,88,31]].forEach(([x,y,w,h])=>{
      block(x,y,w,h,'#2a2c2d');block(x+8,y-5,w-21,h-4,'#57544e');block(x+18,y-9,w-39,6,'#777064');block(x+w-15,y+8,12,7,'#393a39');
    });
    [[190,405],[390,690],[560,480],[850,720],[1080,390],[1240,860],[1460,530],[1620,980]].forEach(([x,y],i)=>{
      block(x,y,8,3,i%3===0?'#bd6943':'#71685a');if(i%3===0)block(x+2,y-4,3,4,'#e1a45e');
    });
    [[90,520],[240,640],[360,470],[470,970],[880,470],[1010,690],[1360,510],[1540,790]].forEach(([x,y],i)=>{
      block(x,y,23,8,'#4b4942');block(x+4,y-5,11,5,'#666056');if(i%2===0)block(x+14,y+4,8,5,'#383938');
    });
  }
  function drawAshVillage(camX=0,camY=0) {
    block(0,0,WORLD_W,WORLD_H,'#000');block(40,290,WORLD_W-80,WORLD_H-330,'#708252');
    // Tile colors shift from burned village earth into green forest and wet lowlands.
    const x0=Math.max(40,Math.floor(camX/42)*42),x1=Math.min(WORLD_W-40,camX+W+84);
    const y0=Math.max(290,Math.floor(camY/38)*38),y1=Math.min(WORLD_H-40,camY+H+76);
    for(let y=y0;y<y1;y+=38)for(let x=x0;x<x1;x+=42){
      const n=(x*17+y*31)%19;
      const palette=y>1950||x>3500?['#779b77','#6d916e','#83a27b','#638765']:x>2750?['#80a953','#739d49','#91b95e','#658b43']:['#94ad63','#9eb96b','#88a957','#a7b86d'];
      if(n<15)block(x+(n*3)%23,y+(n*5)%19,12+n,4,palette[n%palette.length]);
      if(n===1||n===7||n===15){block(x+5,y+20,3,7,x>2750?'#3d653d':'#596f3e');block(x+8,y+16,3,10,x>2750?'#477341':'#6c8347');block(x+12,y+21,3,6,x>2750?'#385d39':'#596f3e');}
      if(n===3||n===12){block(x+26,y+7,3,3,'#f0d873');block(x+22,y+10,3,3,'#cb7480');block(x+25,y+13,8,2,'#526f40');}
      if(n===5||n===16){block(x+28,y+23,9,5,'#8b896b');block(x+30,y+21,5,3,'#b4a986');}
      if(n===8||n===13){block(x+8,y+17,4,3,'#a45b38');if(n===8)block(x+9,y+13,2,4,'#d18b4e');}
      if(n===10||n===14)block(x+20,y+5,13,4,x>2750?'#344731':'#272a28');
      if(n===4||n===12){block(x+8,y+25,3,3,x>2750?'#a6ad62':'#8d8052');block(x+11,y+22,2,3,'#d5c276');}
      if(x>4300&&n===6){block(x+4,y+8,20,7,'#6a6652');block(x+8,y+5,12,4,'#91886a');}
      if(x>2750&&n===16){block(x+17,y+18,4,5,'#d4c06a');block(x+15,y+22,8,2,'#556d3d');}
      if((y>1950||x>3500)&&n===7){block(x+31,y+9,3,18,'#6f7d53');block(x+27,y+8,10,3,'#819060');}
    }
    // Packed earth road runs through the settlement to the shelter.
    const road=[{x:0,y:610},{x:340,y:615},{x:690,y:590},{x:980,y:620},{x:1260,y:580},{x:1560,y:625},{x:2050,y:600},{x:2420,y:650},{x:2800,y:630},{x:3100,y:690},{x:3300,y:730},{x:3500,y:760},{x:3800,y:710},{x:4200,y:720},{x:4650,y:790},{x:5100,y:690},{x:5600,y:750}];
    for(const [color,width] of [['#665b3e',78],['#aa8a51',62],['#c2a466',46]]){
      ctx.beginPath();ctx.moveTo(road[0].x,road[0].y);road.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
    }
    [[110,420,104,65],[420,445,132,74],[800,360,110,68],[1380,420,124,80],[1480,810,94,66],[1960,405,138,78],[2290,780,124,74],[2540,395,118,68],[3010,470,116,68],[3750,970,130,74]].forEach(([x,y,w,h],i)=>{
      const wall=i%3===0?'#c0a27a':i%3===1?'#aa8f6b':'#b9a17e',roof=i%2?'#59473a':'#66503b';
      block(x-9,y+h-7,w+18,13,'#4d4939');block(x+2,y+15,w-4,h-17,wall);
      block(x-8,y+8,w+16,10,'#362f29');block(x-2,y,w+4,8,roof);
      for(let px=x+3;px<x+w-2;px+=18){block(px,y+4,12,3,i%2?'#806347':'#8d6948');block(px,y+24,3,h-30,'#8d775b');}
      block(x+Math.floor(w*.43),y+34,20,h-34,'#342b26');block(x+Math.floor(w*.43)+14,y+52,3,3,'#e6c776');
      block(x+12,y+25,19,15,'#51473a');block(x+15,y+28,13,9,'#9bc2a0');block(x+17,y+28,2,9,'#e2d2a4');
      block(x+w-30,y+25,19,15,'#51473a');block(x+w-27,y+28,13,9,'#93b49c');block(x+w-22,y+28,2,9,'#e2d2a4');
      if(i%2===0){block(x+w-25,y-7,13,15,'#705641');block(x+w-22,y-13,8,8,'#827052');}
    });
    [[150,333],[360,820],[620,410],[920,900],[1290,500],[1540,710],[1720,360]].forEach(([x,y],i)=>{
      block(x,y,17,5,'#a45e3e');if(i%2===0)block(x+7,y-5,4,5,'#d18b4e');
    });
    // Charred trees have broken trunks and bare branches, unlike the ruin columns.
    [[190,365],[350,845],[650,390],[920,890],[1270,455],[1580,735],[1710,345],[760,970],[1850,980],[2160,360],[2500,1040],[2690,450]].forEach(([x,y],i)=>{
      block(x-15,y+16,34,8,'#292925');block(x-5,y-23,12,43,'#342d27');
      block(x-15,y-15,12,5,'#44372d');block(x+5,y-8,15,5,'#44372d');
      block(x-19,y-20,8,4,'#39332b');if(i%2===0)block(x+8,y-17,8,4,'#3b332c');
    });
    // A dry well, abandoned cart and ash-covered fields give the outskirts landmarks.
    [[1880,720],[2360,930]].forEach(([x,y])=>{block(x-40,y+10,82,12,'#292a26');block(x-32,y-18,65,30,'#665744');block(x-25,y-12,51,20,'#262b28');block(x-35,y-24,72,7,'#927957');});
    [[2050,1120],[2110,1120],[2170,1120],[2230,1120],[2290,1120]].forEach(([x,y],i)=>{block(x,y,11,37,i%2?'#756139':'#93804b');block(x+3,y-5,5,8,'#c4a75d');});
    // Graveyard stones and a weather-beaten shrine mark the southern woodland path.
    [[2140,1940],[2190,1910],[2250,1960],[2310,1925],[2370,1970],[2440,1930]].forEach(([x,y],i)=>{block(x-13,y+10,27,7,'#343a37');block(x-9,y-13,18,24,i%2?'#898a7b':'#737d70');block(x-4,y-19,8,7,'#a0a18d');block(x-2,y-8,4,12,'#525b50');});
    block(2860,1240,105,20,'#3d3c32');block(2870,1165,82,78,'#655847');block(2862,1153,98,24,'#332e29');block(2897,1190,28,52,'#262624');block(2889,1184,45,8,'#c2a25b');
    block(3860,505,94,14,'#292a27');block(3870,425,74,83,'#55594f');block(3862,413,90,18,'#8a826b');block(3895,450,24,58,'#292b28');
    // Farther east, a broken watch post and a tiny streamside camp make the extended route readable.
    block(4740,1490,260,24,'#343a31');block(4756,1422,18,78,'#625747');block(4964,1422,18,78,'#625747');block(4750,1410,238,18,'#807052');block(4782,1370,72,44,'#4a4033');block(4792,1378,52,36,'#202523');block(4854,1370,74,44,'#574738');block(4864,1378,54,36,'#222523');block(4768,1495,13,50,'#302d28');block(4960,1495,13,50,'#302d28');
    block(5090,1850,160,14,'#34392f');block(5100,1820,142,31,'#4a5140');block(5124,1804,12,23,'#7d8a5b');block(5138,1795,14,24,'#9c9b60');block(5170,1807,10,22,'#748651');block(5190,1820,27,5,'#d8be66');
  }
  function drawRiverAndBridge(){
    ctx.beginPath();ctx.moveTo(3475,250);ctx.lineTo(3425,520);ctx.lineTo(3445,770);ctx.lineTo(3380,1050);ctx.lineTo(3410,1370);ctx.lineTo(3330,1690);ctx.lineTo(3360,1980);ctx.lineTo(3260,2280);ctx.lineTo(3300,2650);ctx.strokeStyle='#344039';ctx.lineWidth=176;ctx.lineJoin='round';ctx.stroke();
    ctx.beginPath();ctx.moveTo(3475,250);ctx.lineTo(3425,520);ctx.lineTo(3445,770);ctx.lineTo(3380,1050);ctx.lineTo(3410,1370);ctx.lineTo(3330,1690);ctx.lineTo(3360,1980);ctx.lineTo(3260,2280);ctx.lineTo(3300,2650);ctx.strokeStyle='#318f89';ctx.lineWidth=132;ctx.lineJoin='round';ctx.stroke();
    for(let i=0;i<16;i++){const x=3330+(i*67)%200,y=340+i*145;block(x,y,18,3,'#75b8a1');block(x+5,y+4,7,2,'#b4c185');}
    // Timber bridge crosses the river where the east road continues.
    block(3330,688,205,96,'#30291f');block(3340,695,185,80,'#795434');
    for(let x=3348;x<3520;x+=22){block(x,698,5,73,'#4f3928');block(x+6,701,3,67,'#a37a4d');}
    block(3324,684,12,103,'#483526');block(3526,684,12,103,'#483526');block(3320,679,220,9,'#b18b58');block(3320,782,220,9,'#4b3828');block(3260,1642,205,92,'#30291f');block(3270,1649,185,76,'#795434');for(let bx=3278;bx<3450;bx+=22){block(bx,1652,5,68,'#4f3928');block(bx+6,1655,3,62,'#a37a4d')}block(3254,1638,12,100,'#483526');block(3460,1638,12,100,'#483526');block(3250,1633,220,9,'#b18b58');block(3250,1730,220,9,'#4b3828');
  }
  function drawMarshPools(){
    [[3700,410,170,86],[3860,1250,205,112],[3670,2050,185,96],[4500,2150,240,125]].forEach(([x,y,w,h],i)=>{
      block(x-8,y+8,w+16,h-12,'#394a42');block(x,y,w,h,'#387b75');block(x+12,y+8,w-24,h-18,'#45968a');
      block(x+24,y+17,34,4,'#8ab69b');block(x+79,y+31,23,4,'#76af9e');block(x+w-43,y+h-23,29,4,'#8ab69b');
      for(let r=0;r<5;r++){const rx=x-15+((r*53+i*29)%(w+30));const ry=y-13+((r*31+i*17)%(h+26));block(rx,ry,4,16,'#727f50');block(rx-5,ry-2,13,4,'#9b9b5c');}
    });
    // A half-sunken skiff rests in the eastern reeds.
    block(3950,1540,112,20,'#403125');block(3970,1524,74,18,'#825934');block(3982,1517,50,8,'#b28653');block(4000,1488,5,36,'#644933');
  }
  function drawForestTrail(){
    // A packed-earth trail leaves the bridge and bends into the forest clearings.
    const trail=[[3310,755],[3290,900],[3250,1040],[3200,1185],[3150,1330],[3100,1480],[3060,1630],[3020,1780]];
    for(const [color,width] of [['#4a4938',86],['#7e704e',66],['#a18a5a',48]]){ctx.beginPath();ctx.moveTo(trail[0][0],trail[0][1]);trail.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke()}
    trail.slice(1,-1).forEach(([x,y],i)=>{block(x-23,y-10,10,4,i%2?'#c3a467':'#6e5b3c');block(x+16,y+9,8,4,'#665538')});
    // Fallen trunks, stones, pale mushrooms and flower patches make small clearings readable.
    [[2920,1040],[3140,1320],[2780,1690],[3500,1110],[3720,1540],[3960,2040]].forEach(([x,y],i)=>{block(x-28,y+8,65,11,'#27382c');block(x-22,y,52,8,i%2?'#70513a':'#614831');block(x-17,y-4,11,4,'#897052');});
    [[3060,400],[3190,1090],[3660,1250],[3800,1800],[2860,2150],[3930,2380]].forEach(([x,y],i)=>{block(x,y,7,5,'#e1d49a');block(x+6,y+3,4,4,'#ac6974');block(x-5,y+6,18,3,i%2?'#667b4d':'#74844c');});
    // A small campsite sits beside the south trail.
    block(2670,1780,72,10,'#38332b');block(2681,1748,10,34,'#79523a');block(2721,1748,10,34,'#79523a');block(2678,1741,65,12,'#6d4935');block(2691,1760,31,15,'#d18443');block(2701,1753,12,12,'#f3be64');
  }
  function drawAshArchive(camX,camY){block(0,0,WORLD_W,WORLD_H,'#000');block(1260,430,1680,1480,'#252421');const x0=Math.max(1280,Math.floor(camX/50)*50),x1=Math.min(2900,camX+W+50),y0=Math.max(450,Math.floor(camY/50)*50),y1=Math.min(1900,camY+H+50);for(let y=y0;y<y1;y+=50)for(let x=x0;x<x1;x+=50){const n=(x*11+y*7)%13;block(x,y,48,48,n<4?'#393630':n<8?'#302f2b':'#34322d');block(x+((x+y)%28),y+((x*3)%30),5,3,n===2?'#716752':'#48463e')}block(1245,430,22,1480,'#151613');block(2918,430,22,1480,'#151613');block(1260,410,1680,24,'#151613');block(1260,1890,1680,24,'#151613');for(const p of [[1690,820],[2240,930],[2550,1450],[1890,1450]]){block(p[0]-65,p[1]-12,130,24,'#181916');block(p[0]-54,p[1]-5,108,10,'#554c3a');block(p[0]-6,p[1]-34,12,48,'#85704b');block(p[0]-15,p[1]-40,30,8,'#b49359')}ctx.fillStyle='#c7b98e';ctx.font='16px sans-serif';ctx.fillText('\u5fd8\u5374\u306e\u5730\u4e0b\u8056\u5802',player.x-82,player.y-245)}
  function drawCrownwood(camX,camY){block(0,0,WORLD_W,WORLD_H,'#000');block(1880,1280,1660,1370,'#29382c');const x0=Math.max(1880,Math.floor(camX/48)*48),x1=Math.min(3540,camX+W+70),y0=Math.max(1280,Math.floor(camY/42)*42),y1=Math.min(2650,camY+H+70);for(let y=y0;y<y1;y+=42)for(let x=x0;x<x1;x+=48){const n=(x*13+y*19)%17;block(x,y,46,40,n<5?'#344732':n<10?'#3a4c34':'#30412f');if(n===2||n===8){block(x+8,y+13,8,3,'#899154');block(x+12,y+17,3,5,'#d0b96d')}if(n===11)block(x+31,y+24,8,4,'#606c45')}ctx.beginPath();ctx.moveTo(2005,2480);ctx.lineTo(2240,2350);ctx.lineTo(2390,2215);ctx.lineTo(2530,2100);ctx.lineTo(2730,1970);ctx.lineTo(2860,1850);ctx.lineTo(3050,1730);ctx.lineTo(3210,1570);ctx.lineTo(3370,1460);ctx.lineWidth=100;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#222d24';ctx.stroke();ctx.beginPath();ctx.moveTo(2005,2480);ctx.lineTo(2240,2350);ctx.lineTo(2390,2215);ctx.lineTo(2530,2100);ctx.lineTo(2730,1970);ctx.lineTo(2860,1850);ctx.lineTo(3050,1730);ctx.lineTo(3210,1570);ctx.lineTo(3370,1460);ctx.lineWidth=70;ctx.strokeStyle='#756343';ctx.stroke();block(2700,2110,210,115,'#1f3d3b');block(2710,2117,188,99,'#35756a');block(2725,2134,42,4,'#92b49b');block(3180,1390,120,15,'#292c25');block(3190,1320,100,75,'#554a38');block(3174,1308,132,18,'#81704d');block(3225,1345,28,50,'#252820');for(const t of crownwoodTrees)drawForestTree(t);ctx.fillStyle='#dccb91';ctx.font='14px sans-serif';ctx.fillText('灰冠の森',player.x-45,player.y-245)}

   function draw() {
    const camX=Math.max(0,Math.min(WORLD_W-W,player.x-W/2)),camY=Math.max(0,Math.min(WORLD_H-H,player.y-H/2));
     ctx.setTransform(renderScale,0,0,renderScale,0,0);
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
    ctx.save();ctx.translate(-camX,-camY);
    const mapBounds=mapId==='ruins'?{x:0,y:250,w:1800,h:1050}:(mapId==='secret'||mapId==='growth')?{x:1200,y:1080,w:650,h:470}:mapId==='house'?{x:1180,y:300,w:578,h:1818}:mapId==='crownwood'?{x:1880,y:1280,w:1660,h:1370}:mapId==='archive'?{x:1240,y:390,w:1720,h:1560}:{x:40,y:290,w:WORLD_W-80,h:WORLD_H-330};ctx.beginPath();ctx.rect(mapBounds.x,mapBounds.y,mapBounds.w,mapBounds.h);ctx.clip();
    if(mapId==='ruins')drawAncientRuin(camX,camY);else if(mapId==='secret')drawSecretRealm();else if(mapId==='growth')drawGrowthRealm();else if(mapId==='house')drawHouseInterior();else if(mapId==='crownwood')drawCrownwood(camX,camY);else if(mapId==='archive')drawAshArchive(camX,camY);else{drawAshVillage(camX,camY);drawMarshPools();drawRiverAndBridge();drawForestTrail();}
    if(mapId==='outside'){ctx.beginPath();ctx.moveTo(1190,600);ctx.lineTo(1450,660);ctx.lineTo(1740,735);ctx.lineTo(2020,840);ctx.lineTo(2280,1000);ctx.lineTo(2500,1190);ctx.lineTo(2700,1420);ctx.lineTo(2920,1560);ctx.lineTo(3150,1710);ctx.lineTo(3520,1660);ctx.lineTo(3900,1530);ctx.lineTo(4250,1390);ctx.lineTo(4650,1260);ctx.lineTo(5100,1110);ctx.lineTo(5600,1040);ctx.lineWidth=84;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#3d382b';ctx.stroke();ctx.beginPath();ctx.moveTo(1190,600);ctx.lineTo(1450,660);ctx.lineTo(1740,735);ctx.lineTo(2020,840);ctx.lineTo(2280,1000);ctx.lineTo(2500,1190);ctx.lineTo(2700,1420);ctx.lineTo(2920,1560);ctx.lineTo(3150,1710);ctx.lineTo(3520,1660);ctx.lineTo(3900,1530);ctx.lineTo(4250,1390);ctx.lineTo(4650,1260);ctx.lineTo(5100,1110);ctx.lineTo(5600,1040);ctx.lineWidth=58;ctx.strokeStyle='#89734b';ctx.stroke();ctx.beginPath();ctx.moveTo(635,320);ctx.lineTo(700,395);ctx.lineTo(835,470);ctx.lineTo(970,525);ctx.lineTo(1070,555);ctx.lineTo(1190,600);ctx.strokeStyle='#292c29';ctx.lineWidth=82;ctx.lineCap='square';ctx.lineJoin='round';ctx.stroke();ctx.beginPath();ctx.moveTo(635,320);ctx.lineTo(700,395);ctx.lineTo(835,470);ctx.lineTo(970,525);ctx.lineTo(1070,555);ctx.lineTo(1190,600);ctx.strokeStyle='#806d48';ctx.lineWidth=52;ctx.lineCap='square';ctx.lineJoin='round';ctx.stroke();if(battleWon)drawInn();}
    const objects=[
      ...(mapId==='ruins'?[...(!window.rpgSave.liliaJoined?[{y:traveler.y,draw:()=>drawPerson(traveler.x,traveler.y,'traveler','down',0,'\u30ea\u30ea\u30a2')}]:[]),{y:chest.y,draw:drawChest},{y:exitPoint.y,draw:()=>drawExit(exitPoint,'\u5730\u4e0a\u3078')},{y:secretGate.y,draw:()=>drawExit(secretGate,'\u79d8\u5883')},{y:relicGate.y,draw:()=>drawExit(relicGate,'\u523b\u5370\u306e\u8a66\u7df4')},{y:enhanceGate.y,draw:()=>drawExit(enhanceGate,'装備強化')},{y:breakthroughGate.y,draw:()=>drawExit(breakthroughGate,'部位突破')},{y:growthGate.y,draw:()=>drawExit(growthGate,'\u6210\u9577\u306e\u56de\u5eca')},...(chapterStage===4.5?[{y:memoryAltar.y,draw:()=>drawGrowthMarker(memoryAltar,'\u8a18\u61b6')}]:[])]:[]),
      ...(mapId==='archive'?[{y:archiveRest.y,draw:()=>drawGrowthMarker(archiveRest,'\u4f11\u606f')},{y:archiveDoor.y,draw:()=>drawExit(archiveDoor,'\u796d\u58c7\u3078\u623b\u308b')}]:[]),
      ...(mapId==='outside'?[...outsideWarpPoints.map(w=>({y:w.y,draw:()=>drawGrowthMarker(w,'\u30ef\u30fc\u30d7')})),{y:villageRest.y,draw:()=>drawRestSpot(villageRest,'\u6751\u306e\u56de\u5fa9\u6240')} ,{y:forestRest.y,draw:()=>drawRestSpot(forestRest,'\u68ee\u306e\u91ce\u55b6\u5730')},{y:farmPlot.y,draw:()=>window.rpgSave.structures.farm?drawFarm():drawConstruction(farmPlot,'\u7551','\u67286 \u77f34')},{y:workbench.y,draw:()=>window.rpgSave.structures.workbench?drawWorkbench():drawConstruction(workbench,'\u4f5c\u696d\u53f0','\u67288 \u77f36')},{y:cookpot.y,draw:drawCookpot},{y:shopStall.y,draw:drawMarketStall},{y:returnPoint.y,draw:()=>drawExit(returnPoint,'\u907a\u8de1')},{y:chest.y,draw:drawChest}]:[]),
      ...(mapId==='house'?[{y:homeInsideDoor.y,draw:()=>drawExit(homeInsideDoor,'外へ')},{y:homeInsideDoor.y-220,draw:drawHouseFurniture}]:[]),
      ...(mapId==='secret'?[{y:secretFoe.y,draw:()=>drawSecretMonster(secretFoe)},{y:secretReturn.y,draw:()=>drawExit(secretReturn,'帰還')}]:[]),
      ...(mapId==='growth'?[{y:growthReturn.y,draw:()=>drawExit(growthReturn,'\u907a\u8de1\u3078\u623b\u308b')},{y:growthAltar.y,draw:()=>drawGrowthMarker(growthAltar,'\u7d4c\u9a13\u6838\u3092\u4f7f\u3046')},...growthMobs.map(o=>({y:o.y,draw:()=>drawSecretMonster(o)}))]:[]),
      ...(mapId==='crownwood'?[{y:forestRest.y,draw:()=>drawGrowthMarker(forestRest,'\u4f11\u606f')}]:[]),
      ...(mapId==='outside'&&battleWon?[{y:summoner.y,draw:()=>drawPerson(summoner.x,summoner.y,'summoner','down',0,'\u30ac\u30eb\u30c9')},{y:witness.y,draw:()=>drawPerson(witness.x,witness.y,'merchant','down',0,'\u30ce\u30a2')},{y:elder.y,draw:()=>drawPerson(elder.x,elder.y,'elder','down',0,'\u30ed\u30fc\u30ba')},{y:1260,draw:()=>drawPerson(1150,1260,'villager-b','down',0,'\u30bb\u30ca')},{y:690,draw:()=>drawPerson(1650,690,'child','down',0,'\u30c8\u30ef')},{y:760,draw:()=>drawPerson(1830,760,'priest','down',0,'\u30ec\u30f3')}]:[]),
      ...(mapId==='outside'&&chapterStage>=5&&chapterStage<8?[{y:roadGuard.y,draw:()=>drawMonsterAt(roadGuard)}]:[]),
      ...(mapId==='outside'&&chapterStage>=8&&chapterStage<8.2?[{y:bellGuard.y,draw:()=>drawMonsterAt(bellGuard)}]:[]),
      ...(mapId==='outside'&&chapterStage>=8.7&&chapterStage<10&&window.rpgSave.wonEncounters.includes('bellGuard')?[{y:chapterBoss.y,draw:()=>drawMonsterAt(chapterBoss,true)}]:[]),
      ...(mapId==='outside'?clueSites.filter(o=>chapterStage===4.1&&!o.found).map(o=>({y:o.y+4,draw:()=>{block(o.x-8,o.y-8,16,16,'#c89457');block(o.x-3,o.y-3,6,6,'#f2d8a2')}})):[]),
      ...(mapId==='outside'&&chapterStage===3.5?wardSites.filter(o=>!o.found).map(o=>({y:o.y+4,draw:()=>drawGrowthMarker(o,'\u7070\u5c01\u77f3')})):[]),
      ...(mapId==='outside'?[...[...forestTrees,...crownwoodTrees].filter(t=>t.x>2750).map(t=>({y:t.y,draw:()=>drawForestTree(t)})),...crownwoodMobs.filter(m=>(defeatedWildMobs.get(m.id)||0)<=Date.now()).map(m=>({y:m.y,draw:()=>drawWanderingMonster(m,m)})),...(chapterStage===12?[{y:forestShrine.y,draw:()=>drawGrowthMarker(forestShrine,'\u68ee\u306e\u796d\u58c7')}]:[]),...forestMemories.filter(o=>chapterStage===11&&!o.found).map(o=>({y:o.y,draw:()=>drawGrowthMarker(o,'\u8a18\u61b6')})),...chapterOneClues.filter(o=>chapterStage===8.6&&!o.found).map(o=>({y:o.y,draw:()=>drawGrowthMarker(o,'\u624b\u304c\u304b\u308a')}))]:[]),
      ...(mapId==='ruins'&&chapterStage<=2?[{y:slime.y,draw:drawSlime}]:[]),
      {y:player.y,draw:drawFieldActor},
    ];
    objects.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
    const questTarget=getQuestTarget();
    if(questTarget){
      const pulse=5+Math.sin(performance.now()/170)*2;
      ctx.fillStyle='#f5d87a';ctx.beginPath();ctx.arc(questTarget.x,questTarget.y-92,pulse+7,0,Math.PI*2);ctx.fill();
      block(questTarget.x-2,questTarget.y-88,4,36,'#f5d87a');
      ctx.fillStyle='#fff2b1';ctx.beginPath();ctx.moveTo(questTarget.x,questTarget.y-107);ctx.lineTo(questTarget.x+8,questTarget.y-96);ctx.lineTo(questTarget.x,questTarget.y-86);ctx.lineTo(questTarget.x-8,questTarget.y-96);ctx.closePath();ctx.fill();
      ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#1b211d';ctx.strokeText('目的地',questTarget.x,questTarget.y-116);ctx.fillStyle='#fff2b1';ctx.fillText('目的地',questTarget.x,questTarget.y-116);ctx.textAlign='start';
    }
    const nearby=[chest,...wardSites.filter(o=>chapterStage===3.5&&!o.found),memoryAltar,traveler,summoner,witness,elder,roadGuard,bellGuard,chapterBoss,slime,...clueSites.filter(o=>!o.found)].find(o=>Math.hypot(player.x-o.x,player.y-o.y)<110);
    if(nearby){block(player.x-4,player.y-112,8,5,'#f4d483');block(player.x-10,player.y-107,20,4,'#f4d483')}
    ctx.restore();drawMinimap(camX,camY);
  }
  function getStoryQuestTarget(){
    if(mapId==='outside'&&chapterStage===8.6)return chapterOneClues.find(o=>!o.found)||forestRest;if(mapId==='outside'&&chapterStage===8.7)return chapterBoss;if(mapId==='outside'&&chapterStage===11)return forestMemories.find(o=>!o.found)||forestShrine;if(mapId==='outside'&&chapterStage===12)return forestShrine;if(mapId==='crownwood'&&chapterStage===8.6)return chapterOneClues.find(o=>!o.found)||crownwoodReturn;if(mapId==='crownwood'&&chapterStage===8.7)return crownwoodReturn;if(mapId==='crownwood'&&chapterStage===11)return forestMemories.find(o=>!o.found)||forestShrine;if(mapId==='crownwood'&&chapterStage===12)return forestShrine;if(mapId==='archive'&&chapterStage===13)return forestSeals.find(o=>!o.found)||forestBoss;if(mapId==='archive'&&(chapterStage===14||chapterStage===14.5))return forestBoss;
    if(chapterStage<=1)return traveler;
    if(chapterStage===2||chapterStage===2.5)return slime;
    if(chapterStage===3||chapterStage===3.6)return summoner;if(chapterStage===3.5)return wardSites.find(o=>!o.found)||summoner;if(chapterStage===4||chapterStage===4.1)return chapterStage===4?witness:clueSites.find(o=>!o.found)||witness;if(chapterStage===4.5)return memoryAltar;
    if(chapterStage===4.1)return clueSites.find(o=>!o.found)||witness;
    if(chapterStage===4.2)return clueSites[pendingClue]||roadGuard;
    if(chapterStage===5||chapterStage===5.5)return roadGuard;
    if(chapterStage===6)return elder;
    if(chapterStage===7)return chest;
    if(chapterStage===8||chapterStage===8.2)return bellGuard;
    if((chapterStage===8.7||chapterStage===9.5)&&window.rpgSave.wonEncounters.includes('bellGuard'))return chapterBoss;
    return null;
  }
  function mapStoryGuide(){if(chapterStage===8.6)return '\u7070\u51a0\u306e\u68ee\u3067\u9418\u697c\u306e\u624b\u304c\u304b\u308a\u3092\u63a2\u305d\u3046';if(chapterStage===8.7)return '\u6751\u3078\u623b\u308a\u3001\u9418\u697c\u306e\u5c06\u306b\u6311\u3082\u3046';if(chapterStage===11)return '\u7070\u51a0\u306e\u68ee\u3067\u8a18\u61b6\u306e\u6b8b\u97ff\u3092\u63a2\u305d\u3046';if(chapterStage===12)return '\u68ee\u306e\u796d\u58c7\u3092\u8abf\u3079\u3088\u3046';if(chapterStage===13)return '\u68ee\u306e\u5c01\u5370\u306e\u6b20\u7247\u3092\u96c6\u3081\u3088\u3046';if(chapterStage===14||chapterStage===14.5)return '\u7070\u51a0\u306e\u5c06\u306e\u3082\u3068\u3078\u9032\u3082\u3046';if(chapterStage===15)return '\u8a18\u61b6\u306e\u771f\u5b9f\u3092\u78ba\u304b\u3081\u3088\u3046';if(chapterStage===3)return '\u30ac\u30eb\u30c9\u306b\u8a71\u3057\u304b\u3051\u3088\u3046';if(chapterStage===3.5)return '\u7070\u5c01\u77f3\u30923\u3064\u96c6\u3081\u3088\u3046';if(chapterStage===3.6)return '\u30ac\u30eb\u30c9\u306b\u5c01\u5370\u77f3\u3092\u5c4a\u3051\u3088\u3046';if(chapterStage===4)return '\u751f\u5b58\u8005\u304b\u3089\u8a71\u3092\u805e\u3053\u3046';if(chapterStage===4.1)return '\u6751\u306e\u624b\u639b\u304b\u308a\u3092\u8abf\u3079\u3088\u3046';if(chapterStage===4.5)return '\u907a\u8de1\u3067\u8a18\u61b6\u306e\u6b8b\u97ff\u3092\u8abf\u3079\u3088\u3046';if(chapterStage===5||chapterStage===5.5)return '\u756a\u5175\u306b\u6311\u3082\u3046';if(chapterStage===6)return '\u8001\u5a46\u306b\u8a71\u3057\u304b\u3051\u3088\u3046';if(chapterStage===7)return '\u6559\u4f1a\u8de1\u306e\u53e4\u6587\u66f8\u3092\u8abf\u3079\u3088\u3046';if(chapterStage===8||chapterStage===8.2)return '\u9418\u697c\u306e\u5b88\u308a\u3092\u5012\u305d\u3046';if(chapterStage===8.5||chapterStage===9.5)return '\u9418\u697c\u306e\u5c06\u3078\u5411\u304b\u304a\u3046';return storyObjective||'\u6751\u3092\u63a2\u7d22\u3057\u3088\u3046'}
  function getQuestTarget(){if(mapId==='growth')return growthAltar;if(mapId==='secret')return secretFoe;
    if(mapId==='house')return homeInsideDoor;if(mapId==='secret')return secretReturn;if(mapId==='growth')return growthAltar;if(mapId==='archive')return chapterStage>=13?getStoryQuestTarget():archiveDoor;if(mapId==='crownwood')return chapterStage>=11||chapterStage===8.6||chapterStage===8.7?getStoryQuestTarget():crownwoodReturn
    const target=getStoryQuestTarget();
    if(mapId==='outside'&&chapterStage<=2.5)return returnPoint;
    if(mapId==='ruins'&&chapterStage>=3&&chapterStage!==7&&chapterStage!==4.5)return exitPoint;if(mapId==='outside'&&chapterStage===4.5)return returnPoint;
    return target;
  }
  function drawMinimap(camX,camY){
    const m=miniCtx; m.clearRect(0,0,minimap.width,minimap.height);m.fillStyle='#171d1b';m.fillRect(0,0,minimap.width,minimap.height);
    const label=mapId==='outside'&&player.x>2750&&player.y>1100?'\u68ee':mapId==='growth'?'\u6210\u9577':mapId==='ruins'?'\u907a\u8de1':mapId==='secret'?'\u79d8\u5883':mapId==='house'?'\u5bb6':mapId==='crownwood'?'\u68ee':mapId==='archive'?'\u8056\u5802':'\u6751';
    m.fillStyle='#14201c';m.fillRect(3,3,42,13);m.fillStyle='#f1e4bf';m.font='bold 9px sans-serif';m.fillText(label,8,13);
    if(mapId!=='outside'&&!mapOverlay.classList.contains('visible')){const area={x:6,y:20,w:minimap.width-12,h:minimap.height-26},sx=area.w/900,sy=area.h/590,tx=area.x+area.w/2-player.x*sx,ty=area.y+area.h/2-player.y*sy,px=x=>tx+x*sx,py=y=>ty+y*sy;let bounds=mapId==='ruins'?{x:0,y:250,w:1800,h:1050}:(mapId==='secret'||mapId==='growth')?{x:1200,y:1080,w:650,h:470}:mapId==='archive'?{x:1260,y:430,w:1680,h:1480}:{x:1220,y:340,w:500,h:1760};m.save();m.beginPath();m.rect(area.x,area.y,area.w,area.h);m.clip();m.fillStyle=mapId==='house'?'#6b5945':'#41413e';m.fillRect(px(bounds.x),py(bounds.y),bounds.w*sx,bounds.h*sy);m.strokeStyle='#8a8579';m.lineWidth=4;m.strokeRect(px(bounds.x),py(bounds.y),bounds.w*sx,bounds.h*sy);for(let x=bounds.x;x<bounds.x+bounds.w;x+=120){m.strokeStyle='#514f49';m.lineWidth=1;m.beginPath();m.moveTo(px(x),py(bounds.y));m.lineTo(px(x),py(bounds.y+bounds.h));m.stroke()}for(let y=bounds.y;y<bounds.y+bounds.h;y+=120){m.strokeStyle='#514f49';m.lineWidth=1;m.beginPath();m.moveTo(px(bounds.x),py(y));m.lineTo(px(bounds.x+bounds.w),py(y));m.stroke()}const target=getQuestTarget();if(target){m.fillStyle='#ffe273';m.beginPath();m.arc(px(target.x),py(target.y),5,0,Math.PI*2);m.fill()}m.fillStyle='#fff';m.beginPath();m.arc(px(player.x),py(player.y),4,0,Math.PI*2);m.fill();m.restore();return}
    if(mapId!=='outside'){
      let bounds=mapId==='ruins'?{x:0,y:250,w:1800,h:1050}:(mapId==='secret'||mapId==='growth')?{x:1200,y:1080,w:650,h:470}:mapId==='crownwood'?{x:1880,y:1280,w:1660,h:1370}:mapId==='archive'?{x:1260,y:430,w:1680,h:1480}:{x:1220,y:340,w:500,h:1760};
      const area={x:6,y:20,w:minimap.width-12,h:minimap.height-26},scale=Math.min(area.w/bounds.w,area.h/bounds.h)*mapZoom,dw=bounds.w*scale,dh=bounds.h*scale,ox=mapZoom===1?area.x+(area.w-dw)/2:area.x+area.w/2-(player.x-bounds.x)*scale,oy=mapZoom===1?area.y+(area.h-dh)/2:area.y+area.h/2-(player.y-bounds.y)*scale;
      m.fillStyle=mapId==='secret'?'#292b2c':mapId==='growth'?'#34322d':mapId==='crownwood'?'#334532':mapId==='archive'?'#34322d':mapId==='house'?'#6b5945':'#41413e';m.fillRect(ox,oy,dw,dh);
      if(mapId==='ruins'){
        m.strokeStyle='#8a8579';m.lineWidth=3;m.strokeRect(ox+1,oy+1,dw-2,dh-2);
        for(let i=1;i<10;i++){m.strokeStyle='#514f49';m.lineWidth=1;m.beginPath();m.moveTo(ox,oy+dh*i/10);m.lineTo(ox+dw,oy+dh*i/10);m.stroke()}
        for(const p of [[210,515],[405,845],[925,790],[1020,420],[695,935],[1510,580]]){m.fillStyle='#706b61';m.fillRect(ox+(p[0]-bounds.x)*scale,oy+(p[1]-bounds.y)*scale,5,4)}
      }else if(mapId==='secret'){m.strokeStyle='#534c42';m.lineWidth=2;m.strokeRect(ox+1,oy+1,dw-2,dh-2)}else if(mapId==='crownwood'){m.strokeStyle='#657548';m.lineWidth=2;m.strokeRect(ox+1,oy+1,dw-2,dh-2);m.strokeStyle='#95815a';m.lineWidth=4;m.beginPath();m.moveTo(ox+dw*.08,oy+dh*.88);m.lineTo(ox+dw*.25,oy+dh*.74);m.lineTo(ox+dw*.4,oy+dh*.6);m.lineTo(ox+dw*.55,oy+dh*.48);m.lineTo(ox+dw*.7,oy+dh*.31);m.lineTo(ox+dw*.9,oy+dh*.14);m.stroke();for(const t of crownwoodTrees){m.fillStyle='#1b291f';m.fillRect(ox+(t.x-bounds.x)*scale,oy+(t.y-bounds.y)*scale,4,4)}}
      else{m.strokeStyle='#352c26';m.lineWidth=4;m.strokeRect(ox,oy,dw,dh);m.fillStyle='#a17b4f';m.fillRect(ox+dw*.48,oy+dh*.7,dw*.08,dh*.08)}
      const quest=getQuestTarget(),point=(o,color,r)=>{if(!o)return;const px=ox+(o.x-bounds.x)*scale,py=oy+(o.y-bounds.y)*scale;if(px<ox||px>ox+dw||py<oy||py>oy+dh)return;m.fillStyle=color;m.beginPath();m.arc(px,py,r,0,Math.PI*2);m.fill()};
      point(quest,'#ffe273',3.5);point(player,'#fff',2.5);return;
    }
    const full=mapOverlay.classList.contains('visible'),area={x:6,y:20,w:minimap.width-12,h:minimap.height-26};
    const sx=full?area.w/WORLD_W*mapZoom:area.w/900,sy=full?area.h/(WORLD_H-250)*mapZoom:area.h/590;
    const tx=full?(mapZoom===1?area.x:area.x+area.w/2-player.x*sx):area.x+area.w/2-player.x*sx;
    const ty=full?(mapZoom===1?area.y-250*sy:area.y+area.h/2-player.y*sy):area.y+area.h/2-player.y*sy;
    const px=x=>tx+x*sx,py=y=>ty+y*sy;
    m.save();m.beginPath();m.rect(area.x,area.y,area.w,area.h);m.clip();
    m.fillStyle='#4c5041';m.fillRect(px(0),py(250),WORLD_W*sx,(WORLD_H-250)*sy);m.fillStyle='#484239';m.fillRect(px(0),py(250),900*sx,(WORLD_H-250)*sy);m.fillStyle='#506640';m.fillRect(px(2750),py(250),750*sx,(WORLD_H-250)*sy);m.fillStyle='#45685f';m.fillRect(px(3500),py(250),850*sx,(WORLD_H-250)*sy);m.fillStyle='#68714f';m.fillRect(px(4350),py(250),1250*sx,(WORLD_H-250)*sy);
    m.beginPath();[[3475,250],[3425,520],[3445,770],[3380,1050],[3410,1370],[3330,1690],[3360,1980],[3260,2280],[3300,2650]].forEach(([x,y],i)=>i?m.lineTo(px(x),py(y)):m.moveTo(px(x),py(y)));m.strokeStyle='#318f89';m.lineWidth=full?5*mapZoom:8;m.stroke();
    m.beginPath();[[635,320],[700,395],[835,470],[970,525],[1190,600],[1500,600],[2050,600],[2420,650],[2800,630],[3100,690],[3300,730],[3500,760],[3800,710],[4200,720],[4650,1260],[5100,1110],[5600,1040],[3300,800],[3250,980],[3170,1200],[3090,1440],[3050,1680],[2950,1900]].forEach(([x,y],i)=>i?m.lineTo(px(x),py(y)):m.moveTo(px(x),py(y)));m.strokeStyle='#a88a53';m.lineWidth=full?4*mapZoom:8;m.stroke();
    if(full){m.fillStyle='#a88958';[[110,420],[420,445],[800,360],[1380,420],[1480,810],[1960,405],[2290,780],[2540,395],[3010,470],[3750,970]].forEach(([x,y])=>m.fillRect(px(x),py(y),5*mapZoom,4*mapZoom));}
    for(const mob of crownwoodMobs)if((defeatedWildMobs.get(mob.id)||0)<=Date.now()){m.fillStyle='#d88261';m.fillRect(px(mob.x)-3,py(mob.y)-3,7,7)}
    const target=getQuestTarget();if(target){const qx=px(target.x),qy=py(target.y);m.fillStyle='#ffe273';m.beginPath();m.arc(qx,qy,full?4*mapZoom:6,0,Math.PI*2);m.fill();if(full){m.strokeStyle='#ffe273';m.lineWidth=mapZoom;m.beginPath();m.arc(qx,qy,7*mapZoom,0,Math.PI*2);m.stroke()}}
    m.fillStyle='#fff';m.beginPath();m.arc(px(player.x),py(player.y),full?3*mapZoom:4,0,Math.PI*2);m.fill();m.restore();
  }
  let last=0,moveVelX=0,moveVelY=0;
  function loop(now){
    const dt=Math.min((now-last)/16.67,2);last=now;
    let inputX=realmPicker.open?0:joystickState.x,inputY=realmPicker.open?0:joystickState.y;if(held.has('up'))inputY--;if(held.has('down'))inputY++;if(held.has('left'))inputX--;if(held.has('right'))inputX++;const inputMag=Math.hypot(inputX,inputY);if(inputMag>1){inputX/=inputMag;inputY/=inputMag}moveVelX+=(inputX-moveVelX)*Math.min(1,.34*dt);moveVelY+=(inputY-moveVelY)*Math.min(1,.34*dt);const dx=moveVelX,dy=moveVelY;
    player.moving=Math.hypot(dx,dy)>.07;
    if(player.moving){
      const nx=player.x+dx*4.0*dt,ny=player.y+dy*4.0*dt;
      const isBlocked=(x,y)=>(mapId==='house'&&(x<1220||x>1720||y<340||y>2070))||(mapId==='ruins'&&(x<36||x>1764||y<286||y>1244))||((mapId==='secret'||mapId==='growth')&&(x<1236||x>1814||y<1116||y>1514))||(mapId==='outside'&&(x<45||x>WORLD_W-45||y<285||y>WORLD_H-45))||(mapId==='outside'&&villageHomes.some(h=>x>h.x-10&&x<h.x+h.w+10&&y>h.y-10&&y<h.doorY+8&&(y<h.doorY-12||Math.abs(x-h.doorX)>26)))||(mapId==='outside'&&Math.hypot(x-shopStall.x,y-shopStall.y)<36)||(mapId==='outside'&&[[farmPlot,32],[workbench,27],[cookpot,22]].some(([o,r])=>Math.hypot(x-o.x,y-o.y)<r))||(mapId==='outside'&&trees.some(t=>Math.hypot(x-t.x,y-t.y)<31))||(mapId==='outside'&&[...forestTrees,...crownwoodTrees].some(t=>Math.hypot(x-t.x,y-t.y)<(24*t.size+5)))||(mapId==='archive'&&(x<1272||x>2928||y<442||y>1898))||(mapId==='archive'&&[[1690,820],[2240,930],[2550,1450],[1890,1450]].some(([ox,oy])=>Math.abs(x-ox)<50&&Math.abs(y-oy)<20))||(mapId==='crownwood'&&(x<1900||x>3520||y<1300||y>2640))||(mapId==='crownwood'&&crownwoodTrees.some(t=>Math.hypot(x-t.x,y-t.y)<24*t.size)) ;
      if(!isBlocked(nx,player.y)) player.x=Math.max(35,Math.min(WORLD_W-35,nx));
      if(!isBlocked(player.x,ny)) player.y=Math.max(250,Math.min(WORLD_H-30,ny));
      player.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
      player.step+=.2*dt;
    }else player.step+=.035*dt;
    if(!encounterOverlay.classList.contains('visible')){
      const place=mapId==='archive'?'\u5fd8\u5374\u306e\u5730\u4e0b\u8056\u5802':mapId==='growth'?'\u7d4c\u9a13\u306e\u56de\u5eca':(mapId==='crownwood'||(mapId==='outside'&&player.x>2750&&player.y>1100))?'\u7070\u51a0\u306e\u68ee':mapId==='ruins'?'\u53e4\u4ee3\u907a\u8de1':mapId==='secret'?(secretRealmKind==='relic-enhance'?'\u8a18\u61b6\u7c89\u306e\u8a66\u7df4':secretRealmKind==='enhance'?'\u935b\u932c\u5751\u9053':secretRealmKind?.startsWith('break-')?'\u90e8\u4f4d\u7a81\u7834\u8a66\u7df4':secretRealmKind==='relic'?'\u523b\u5370\u306e\u8a66\u7df4':'\u907a\u8de1\u306e\u79d8\u5883'):mapId==='house'?'\u4e3b\u4eba\u516c\u306e\u5bb6':player.x<1800?'\u7070\u306b\u6c88\u3080\u6751':player.x<3500?'\u7070\u51a0\u306e\u68ee':'\u6c88\u307f\u5ddd\u306e\u8fba\u5883';;
      const placeLabel=worldFrame.querySelector('.world-location');if(placeLabel.dataset.place!==place){placeLabel.dataset.place=place;placeLabel.textContent=place;}const guide=mapId==='archive'?(chapterStage===13?'\u5c01\u5370\u306e\u6b20\u7247\u3092\u96c6\u3081\u3088\u3046':'\u7070\u51a0\u306e\u5c06\u306b\u6311\u3082\u3046'):mapId==='growth'?'\u7d4c\u9a13\u6838\u3092\u96c6\u3081\u3066\u796d\u58c7\u3067\u4f7f\u304a\u3046':mapId==='crownwood'?'\u68ee\u306e\u51fa\u53e3\u304b\u3089\u6751\u3078\u623b\u308d\u3046':mapId==='outside'&&chapterStage<=2.5?'\u907a\u8de1\u306e\u5165\u53e3\u3078\u5411\u304b\u304a\u3046':mapId==='outside'?mapStoryGuide():mapId==='ruins'&&chapterStage===4.5?'\u8a18\u61b6\u306e\u7891\u6587\u3092\u8abf\u3079\u3088\u3046':mapId==='ruins'&&chapterStage<=1?'\u30ea\u30ea\u30a2\u306e\u8a71\u3092\u805e\u3053\u3046':mapId==='ruins'&&chapterStage<=2.5?'\u7070\u55b0\u3044\u3092\u5012\u305d\u3046':mapId==='ruins'?'\u907a\u8de1\u306e\u51fa\u53e3\u304b\u3089\u5730\u4e0a\u3078\u51fa\u3088\u3046':mapId==='secret'?(secretRealmKind==='relic-enhance'?'\u8a18\u61b6\u306e\u7c89\u3092\u96c6\u3081\u3088\u3046':secretRealmKind==='enhance'?'\u88c5\u5099\u5f37\u5316\u306e\u937c\u932c\u7247\u3092\u96c6\u3081\u3088\u3046':secretRealmKind?.startsWith('break-')?'\u90e8\u4f4d\u306e\u7a81\u7834\u7d20\u6750\u3092\u96c6\u3081\u3088\u3046':secretRealmKind==='relic'?'\u523b\u5370\u306e\u8a66\u7df4\u306e\u9b54\u7269\u3092\u5012\u305d\u3046':'\u9078\u3093\u3060\u88c5\u5099\u30bb\u30c3\u30c8\u306e\u9b54\u7269\u3092\u5012\u305d\u3046'):mapId==='house'?'\u7384\u95a2\u304b\u3089\u5916\u3078\u51fa\u3088\u3046':storyObjective;if(guide)objective.querySelector('strong').textContent=guide;
      const close=(obj,r=98)=>Math.hypot(player.x-obj.x,player.y-obj.y)<r;
      const villageDoor=mapId==='outside'?villageHomes.filter(h=>close({x:h.doorX,y:h.doorY},76)).sort((a,b)=>Math.hypot(player.x-a.doorX,player.y-a.doorY)-Math.hypot(player.x-b.doorX,player.y-b.doorY))[0]:null;
      const target=getNearbyInteraction()?.label||'';
      fieldAction.textContent=mapId==='crownwood'?'\u6751\u3078\u623b\u308b':target||'\u8abf\u3079\u308b';
      if(mapId==='ruins'&&Date.now()>=encounterCooldownUntil&&chapterStage===2&&close(slime,58)){chapterStage=2.5;beginBattle('gate')}
      else if(mapId==='secret'&&Date.now()>=encounterCooldownUntil&&close(secretFoe,58))beginBattle(secretRealmKind==='relic-enhance'?'relic-enhance':secretRealmKind==='relic'?'relic-'+window.selectedSecretSet:secretRealmKind==='enhance'?'enhance':secretRealmKind?.startsWith('break-')?secretRealmKind:'secret-'+window.selectedSecretSet);
      else if(mapId==='growth'&&Date.now()>=encounterCooldownUntil){const mob=growthMobs.find(m=>close(m,58));if(mob)beginBattle(mob.key)}
      else if(mapId==='outside'&&Date.now()>=encounterCooldownUntil&&player.x>2750&&player.y>1100){const mob=crownwoodMobs.find(m=>(defeatedWildMobs.get(m.id)||0)<=Date.now()&&Math.hypot(player.x-m.x,player.y-m.y)<58);if(mob){pendingWildMobId=mob.id;beginBattle(mob.key)} }
       else if(mapId==='outside'&&Date.now()>=encounterCooldownUntil&&chapterStage===5&&close(roadGuard,58)){chapterStage=5.5;beginBattle('road')}
      else if(mapId==='outside'&&Date.now()>=encounterCooldownUntil&&chapterStage===8&&close(bellGuard,58)){chapterStage=8.2;playDialogue(chapterDialogues.bellGuard,()=>beginBattle('bellGuard'))}
      else if(mapId==='outside'&&Date.now()>=encounterCooldownUntil&&chapterStage===8.7&&close(chapterBoss,58)){chapterStage=9.5;playDialogue(chapterDialogues.bossIntro,()=>beginBattle('chapterBoss'))}
    }else fieldAction.textContent='';
    draw();requestAnimationFrame(loop);
  }
  draw();
  requestAnimationFrame(loop);
})();
