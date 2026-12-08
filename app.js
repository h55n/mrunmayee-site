const D = window.PORTFOLIO_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const logoTile = (domain, mark, bg = '#2a2a30', fg = '#fff') => `<span class="org" style="background:${bg};color:${fg}" aria-hidden="true"><b>${esc(mark || '')}</b>${domain ? `<img src="${domain.startsWith('assets/') ? domain : `https://www.google.com/s2/favicons?domain=${domain}&sz=64`}" alt="" loading="lazy" onerror="this.remove()" />` : ''}</span>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ───────────── sound (soft synthesized UI sounds, no audio files; ported from hassan-portfolio-final) ───────────── */
const Snd = (() => {
  let ctx, noiseBuf, on = store.get('sound', 'on') === 'on', lastHover = 0;
  const ac = () => {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  const noise = c => {
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    return noiseBuf;
  };
  function click(kind = 'key') {
    if (!on) return; if (kind === 'tab') return pop(.75);
    const c = ac(); if (!c) return; const t = c.currentTime, det = .94 + Math.random() * .12, vol = kind === 'card' ? .7 : 1;
    const tick = c.createBufferSource(); tick.buffer = noise(c);
    const band = c.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = (kind === 'card' ? 1500 : 2000) * det; band.Q.value = .9;
    const tg = c.createGain(); tg.gain.setValueAtTime(.0001, t); tg.gain.exponentialRampToValueAtTime(.045 * vol, t + .002); tg.gain.exponentialRampToValueAtTime(.0001, t + .03);
    tick.connect(band).connect(tg).connect(c.destination); tick.start(t, Math.random(), .05);
    const th = c.createOscillator(); th.type = 'sine'; const f = (kind === 'card' ? 130 : 170) * det;
    th.frequency.setValueAtTime(f, t); th.frequency.exponentialRampToValueAtTime(f * .5, t + .07);
    const hg = c.createGain(); hg.gain.setValueAtTime(.0001, t); hg.gain.exponentialRampToValueAtTime(.06 * vol, t + .004); hg.gain.exponentialRampToValueAtTime(.0001, t + .09);
    th.connect(hg).connect(c.destination); th.start(t); th.stop(t + .1);
  }
  function wave(ms = 1300) {
    if (!on) return; const c = ac(); if (!c) return; const t = c.currentTime, d = ms / 1000;
    const n = c.createBufferSource(); n.buffer = noise(c); n.loop = true;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .7;
    f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(1800, t + d * .55); f.frequency.exponentialRampToValueAtTime(380, t + d);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + d * .5); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    n.connect(f).connect(g).connect(c.destination); n.start(t); n.stop(t + d + .05);
  }
  function hover() {
    const now = performance.now(); if (!on || now - lastHover < 60) return; lastHover = now;
    const c = ac(); if (!c) return; const t = c.currentTime, o = c.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(1500 + Math.random() * 300, t); o.frequency.exponentialRampToValueAtTime(1100, t + .03);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.011, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .04);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + .05);
  }
  function pop(strength = 1, pitch = 1) {
    if (!on) return; const c = ac(); if (!c) return; const t = c.currentTime, o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(330 * pitch, t); o.frequency.exponentialRampToValueAtTime(820 * pitch, t + .06);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07 * strength, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + .12);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + .14);
  }
  return {
    get on() { return on; },
    set(v) { on = v; store.set('sound', v ? 'on' : 'off'); },
    unlock() { ac(); },
    click, wave, hover, pop,
    card() { click('card'); },
    sun() { wave(1300); }, moon() { wave(1300); },
    on_() { pop(.8, 1); setTimeout(() => pop(.7, 1.35), 70); },
    open() { pop(.8, 1); setTimeout(() => pop(.7, 1.35), 70); },
    close() { pop(.7, 1.3); setTimeout(() => pop(.6, .9), 70); },
    key() { click('key'); }, move() { hover(); }, select() { pop(.8, 1.15); }, copy() { pop(.9, 1.2); }

  };
})();
document.addEventListener('pointerdown', () => Snd.unlock(), { once: true });
document.addEventListener('pointerover', e => { const t = e.target.closest('[data-snd],a,button,.card,.mini,.chip'); if (t && !t.contains(e.relatedTarget)) Snd.hover(); });
document.addEventListener('click', e => { const t = e.target.closest('a,button,.card,.mini'); if (t && !t.closest('#themeBtn,#soundBtn')) t.closest('.card,.mini') ? Snd.card() : Snd.click(); });

/* open source numbers: baked snapshot first, replaced by live GitHub data when /api/github answers */
const osSum = rows => rows.reduce((a, r) => ({ merged: a.merged + r.merged, open: a.open + r.open, closed: a.closed + r.closed }), { merged: 0, open: 0, closed: 0 });
const OS = (() => { const s = osSum(D.opensource.repos); return { ...s, total: s.merged + s.open + s.closed }; })();
const tok = s => esc(s).replace(/\{os\.(\w+)\}/g, (m, k) => `<span data-os="${k}">${OS[k] ?? 0}</span>`);
const setOS = () => $$('[data-os]').forEach(el => { el.textContent = OS[el.dataset.os] ?? el.textContent; });

/* ───────────── basics ───────────── */
$('#year').textContent = new Date().getFullYear();
$('#modKey').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';
const av = $('#avatar'); av.onerror = () => av.remove();
$('#avatarBtn').addEventListener('click', () => Snd.pop());
function tick() {
  try { $('#localTime').textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date()) + ' · Pune'; } catch {}
}
tick(); setInterval(tick, 30000);
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); }

/* ───────────── render ───────────── */
$('#expList').innerHTML = D.experience.map((x, i) => `
  <div class="exp-item ${i === 0 ? 'open' : ''}">
    <button class="exp-row" type="button" aria-expanded="${i === 0}">
      ${logoTile(x.domain, x.mark, x.bg, x.fg)}
      <span class="exp-title"><strong>${esc(x.org)}</strong><span>${esc(x.role)}</span></span>
      <span class="exp-meta"><span class="mono dim">${esc(x.when)}</span><svg class="chev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
    </button>
    <div class="exp-panel"><div><ul>${x.bullets.map(b => `<li>${tok(b)}</li>`).join('')}</ul>${x.href ? `<a class="u" href="${x.href}" target="_blank" rel="noreferrer">${esc(x.href.replace(/^https?:\/\//, '').replace(/\/$/, '').slice(0, 40))} ↗</a>` : ''}</div></div>
  </div>`).join('');
$$('.exp-row').forEach(btn => btn.addEventListener('click', () => {
  const item = btn.closest('.exp-item'), open = !item.classList.contains('open');
  item.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); open ? Snd.pop(.6, 1.1) : Snd.pop(.5, .85);
}));

const ICON = {
  globe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>',
  gh: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>'
};
const initial = t => esc(t[0]);

$('#featuredGrid').innerHTML = D.featured.map((p, i) => `
  <article class="card reveal" id="p-${p.id}" data-kind="${esc(p.kind)}" style="--d:${(i % 2) * 90}ms;--hue:${p.hue}">
    ${(() => {
      const href = p.live || p.repo, cta = p.live ? 'Visit site' : 'View code';
      const win = p.preview
        ? `<div class="win-bar"><i></i><i></i><i></i><span>${esc(p.live.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span></div><img class="pv" src="${p.preview}" width="900" height="439" alt="${esc(p.title)}, the deployed site" loading="lazy" decoding="async" />`
        : `<div class="steps"><div class="win-bar"><i></i><i></i><i></i><span>how it works</span></div><ol>${(p.steps || []).map((s, i) => `<li><b>${i + 1}</b><span><strong>${esc(s.t)}</strong><small>${esc(s.d)}</small></span></li>`).join('')}</ol></div>`;
      const inner = `${p.badge ? `<span class="ribbon">${esc(p.badge)}</span>` : ''}<span class="shot-bg" aria-hidden="true"></span><div class="shot-win">${win}</div><span class="shot-cta" aria-hidden="true">${cta} <i>↗</i></span>`;
      return href ? `<a class="shot" href="${href}" target="_blank" rel="noreferrer" aria-label="${cta}: ${esc(p.title)}">${inner}</a>` : `<div class="shot">${inner}</div>`;
    })()}
    <div class="c-top"><h3>${esc(p.title)}</h3><span class="status ${/building/i.test(p.status) ? 'amber' : /prize|winner/i.test(p.status) ? 'win' : /live/i.test(p.status) ? '' : 'off'}">${esc(p.status)}</span></div>
    <div class="c-sub">${esc(p.sub)}</div>
    <p class="desc">${esc(p.blurb)}</p>
    <div class="c-foot">
      <div class="tags">${p.stack.slice(0, 3).map(t => `<button class="tag" type="button" data-search="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <div class="links">${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer" aria-label="${esc(p.title)} live site">${ICON.globe}</a>` : ''}${p.repo ? `<a href="${p.repo}" target="_blank" rel="noreferrer" aria-label="${esc(p.title)} on GitHub">${ICON.gh}</a>` : ''}</div>
    </div>
  </article>`).join('');
$('#moreProjects').innerHTML = D.moreProjects.map((p, i) => `
  <a class="mini reveal" style="--d:${(i % 2) * 90}ms" href="${p.live || p.link}" target="_blank" rel="noreferrer">
    <div class="m-top"><h3>${esc(p.title)}</h3><span class="arrow">↗</span></div>
    <p>${esc(p.text)}</p>
    <div class="m-foot"><span class="tag">${esc(p.tag)}</span><span class="tag">${esc(p.lang)}</span></div>
  </a>`).join('');

bindMore($('#moreProjects'), matchMedia('(max-width:720px)').matches ? 3 : 6, 'experiments');
const isDark = () => root.dataset.theme === 'dark';
const TECH = (() => { const seen = new Set(); return D.tech.flatMap(g => g.ids.map(t => ({ ...t, g: g.label }))).filter(t => !seen.has(t.n) && seen.add(t.n)); })();
const iconUrl = t => `https://cdn.simpleicons.org/${t.i}/${t.c === 'auto' ? (isDark() ? 'ffffff' : '111111') : t.c}`;
const refreshIcons = () => $$('#techStack img').forEach(img => { img.style.display = ''; img.src = iconUrl(TECH.find(t => t.n === img.dataset.n)); });

/* tabs: sliding pill indicator */
function makeTabs(el, items, onChange) {
  el.innerHTML = items.map((t, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-id="${esc(t.id)}">${esc(t.label)}</button>`).join('') + '<span class="tab-pill" aria-hidden="true"></span>';
  const pill = $('.tab-pill', el), btns = $$('button', el);
  const move = () => { const b = btns.find(x => x.getAttribute('aria-selected') === 'true'); if (b) { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft}px)`; } };
  btns.forEach(b => b.addEventListener('click', () => { btns.forEach(x => x.setAttribute('aria-selected', String(x === b))); move(); el.scrollTo({ left: Math.max(0, b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2), behavior: reduced ? 'auto' : 'smooth' }); Snd.pop(.6, 1.2); onChange(b.dataset.id); }));
  requestAnimationFrame(move); document.fonts && document.fonts.ready.then(move); addEventListener('resize', move); addEventListener('resize', () => { const t = $('#techStack'); if (t) t.style.minHeight = ''; });
  return move;
}

/* collapse long lists behind a "show all" button to keep the page short */
function bindMore(list, limit, noun) {
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'more-btn'; list.after(btn);
  const upd = () => {
    const kids = [...list.children], open = list.classList.contains('open');
    kids.forEach((li, i) => li.classList.toggle('xtra', !open && i >= limit));
    btn.hidden = kids.length <= limit;
    btn.innerHTML = open ? 'Show less <span>↑</span>' : `Show all ${kids.length} ${noun} <span>↓</span>`;
  };
  btn.addEventListener('click', () => { list.classList.toggle('open'); upd(); Snd.pop(.6, 1.1); });
  list.update = upd; upd(); return upd;
}
function renderTech(id) {
  const box = $('#techStack'); box.style.minHeight = Math.max(parseInt(box.style.minHeight || 0), box.offsetHeight) + 'px';
  const list = id === 'all' ? TECH : TECH.filter(t => t.g === id);
  $('#techStack').innerHTML = list.map((t, i) => `<span class="chip pop" style="--d:${i * 28}ms">${t.i ? `<img data-n="${esc(t.n)}" src="${iconUrl(t)}" alt="" width="14" height="14" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : '<i class="dot"></i>'}${esc(t.n)}</span>`).join('');
}
makeTabs($('#techTabs'), [{ id: 'all', label: 'All' }, ...D.tech.map(g => ({ id: g.label, label: g.label }))], renderTech);
renderTech('all');

$$('.pv').forEach(img => img.addEventListener('error', () => { const w = img.closest('.shot-win'); w && (w.innerHTML = '<div class="steps"><div class="win-bar"><i></i><i></i><i></i><span>preview unavailable</span></div></div>'); }));
const OSDOM = { 'BerriAI/litellm': 'litellm.ai', 'konveyor/tackle2-ui': 'konveyor.io', 'kestra-io': 'kestra.io', 'sympy/sympy': 'sympy.org', 'sugarlabs/musicblocks': 'musicblocks.sugarlabs.org', 'Netflix/metaflow': 'metaflow.org', 'jupyterlab/jupyterlab': 'jupyter.org', 'marimo · wagtail · ALwrity': 'marimo.io' };
function renderOS(rows) {
  const list = $('#osList');
  list.innerHTML = rows.map((r, i) => `
  <li class="reveal visible" style="--d:${(i % 4) * 50}ms"><a class="os-row" href="${r.url}" target="_blank" rel="noreferrer">
    ${logoTile(OSDOM[r.name] || 'github.com', r.name[0].toUpperCase(), '#26262c')}
    <div class="os-main"><div class="os-name">${esc(r.name)}${r.what ? `<span class="dim"> · ${esc(r.what)}</span>` : ''}</div><p>${esc(r.detail)}</p></div>
    <div class="os-chips">${r.merged ? `<span class="st merged">${r.merged} merged</span>` : ''}${r.open ? `<span class="st open">${r.open} open</span>` : ''}${r.closed ? `<span class="st closed">${r.closed} closed</span>` : ''}</div>
  </a></li>`).join('');
  list.update && list.update();
}
renderOS(D.opensource.repos);
bindMore($('#osList'), 4, 'projects');

/* live GitHub numbers: one cached request shared by the open source list and the heatmap */
const ghData = (async () => {
  try { const c = JSON.parse(store.get('gh-cache', 'null')); if (c && Date.now() - c.t < 3600e3) return c.d; } catch {}
  try {
    const r = await fetch('/api/github'); if (!r.ok) throw 0;
    const d = await r.json(); if (!d.totals) throw 0;
    store.set('gh-cache', JSON.stringify({ t: Date.now(), d })); return d;
  } catch { return null; }
})();
ghData.then(d => {
  if (!d) return;
  const live = new Map(d.repos.map(r => [r.repo.toLowerCase(), r]));
  const used = new Set();
  const rows = D.opensource.repos.map(base => {
    const hit = (base.keys || []).map(k => live.get(k.toLowerCase())).filter(Boolean);
    hit.forEach(h => used.add(h.repo.toLowerCase()));
    return hit.length ? { ...base, ...osSum(hit) } : { ...base, merged: 0, open: 0, closed: 0 };
  });
  d.repos.filter(r => !used.has(r.repo.toLowerCase())).forEach(r => rows.push({ name: r.repo, what: '', detail: r.latest ? r.latest.title : 'Open source contribution', merged: r.merged, open: r.open, closed: r.closed, url: r.latest ? r.latest.url : `https://github.com/${r.repo}/pulls?q=author%3AMrun25` }));
  rows.sort((a, b) => b.merged - a.merged || b.open - a.open || b.closed - a.closed);
  Object.assign(OS, d.totals); setOS(); renderOS(rows.filter(r => r.merged + r.open + r.closed > 0));
  const el = $('#osUpdated'); if (el) { const mins = Math.max(0, Math.round((Date.now() - new Date(d.updated)) / 60000)); el.textContent = `Synced from GitHub ${mins < 60 ? 'just now' : Math.round(mins / 60) + 'h ago'}.`; }
  const all = $('#repoAll'); if (all && d.publicRepos) all.textContent = `All ${d.publicRepos} repositories`;
});

const HK = [{ id: 'all', label: 'All' }, { id: 'win', label: 'Wins' }, { id: 'final', label: 'Finals' }, { id: 'built', label: 'Built' }];
function renderHacks(id) {
  const list = id === 'all' ? D.hackathons : D.hackathons.filter(x => x.kind === id);
  $('#hackList').innerHTML = list.map((x, i) => {
    const body = `${logoTile(x.domain, x.mark || x.name[0], x.bg || '#26262c')}<div class="rw-main"><strong>${esc(x.name)}</strong><span>${esc(x.project)}</span></div><span class="res ${x.kind}">${esc(x.result)}</span><span class="rw-date mono">${esc(x.date)}</span>`;
    return `<li class="pop" style="--d:${i * 45}ms">${x.url ? `<a class="rw" href="${x.url}" target="_blank" rel="noreferrer">${body}</a>` : `<div class="rw">${body}</div>`}</li>`;
  }).join('');
}
const hackList = $('#hackList'); makeTabs($('#hackTabs'), HK, id => { renderHacks(id); hackList.update(); }); renderHacks('all'); bindMore(hackList, 4, 'hackathons');
$('#certList').innerHTML = D.certs.map(c => `<li class="reveal"><div class="rw">${logoTile(c.domain, c.title[0])}<div class="rw-main"><strong>${esc(c.title)}</strong><span>${esc(c.sub)}</span></div></div></li>`).join('');

$('#nowLine').innerHTML = `<span class="now-tag"><i class="dot"></i>Now</span><span class="now-items">${D.now.map(n => `<span>${esc(n)}</span>`).join('')}</span>`;

/* greeting in three languages, by local time of day */
(() => {
  const G = { morning: ['good morning', 'शुभ सकाळ', 'सुप्रभात'], afternoon: ['good afternoon', 'शुभ दुपार', 'नमस्कार'], evening: ['good evening', 'शुभ संध्याकाळ', 'शुभ संध्या'], night: ['good night', 'शुभ रात्री', 'शुभ रात्रि'] };
  const h = new Date().getHours(), k = h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'afternoon' : h >= 17 && h < 21 ? 'evening' : 'night';
  $('#greet').innerHTML = G[k].map((t, i) => `<span lang="${['en', 'mr', 'hi'][i]}">${t}</span>`).join('<i>,</i> ');
})();

/* social links */
(() => {
  const I = {
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56z"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>'
  };
  const P = D.person, list = [
    { k: 'github', n: 'GitHub', u: P.github }, { k: 'linkedin', n: 'LinkedIn', u: P.linkedin },
    ...(P.x ? [{ k: 'x', n: 'X', u: P.x }] : []), { k: 'mail', n: 'Email', u: 'mailto:' + P.email }
  ];
  $('#socials').innerHTML = list.map(s => `<li><a href="${s.u}" ${s.k === 'mail' ? '' : 'target="_blank" rel="noreferrer"'} data-snd aria-label="${s.n}">${I[s.k]}<span>${s.n}</span></a></li>`).join('');
})();

/* mobile menu */
(() => {
  const btn = $('#menuBtn'), nav = $('#mobileNav'), hd = $('.topbar');
  const set = o => { hd.classList.toggle('menu-open', o); btn.setAttribute('aria-expanded', String(o)); o ? Snd.open() : Snd.close(); };
  btn.addEventListener('click', () => set(!hd.classList.contains('menu-open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) hd.classList.remove('menu-open'), btn.setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { hd.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); } });
})();

/* contact form */
(() => {
  const form = $('#contactForm'), st = $('#cStatus'), send = $('#cSend');
  const bad = (el, on) => el.closest('.field').classList.toggle('bad', on);
  $$('input,textarea', form).forEach(el => el.addEventListener('input', () => bad(el, false)));
  form.addEventListener('submit', async e => {
    e.preventDefault(); const f = new FormData(form); if (f.get('_honey')) return;
    const name = String(f.get('name')).trim(), email = String(f.get('email')).trim(), message = String(f.get('message')).trim();
    const ok = { name: name.length > 1, email: /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email), message: message.length > 9 };
    for (const k in ok) bad(form.elements[k], !ok[k]);
    if (!(ok.name && ok.email && ok.message)) { st.className = 'form-status err'; st.textContent = 'Please fill in your name, a valid email and a short message.'; return; }
    send.disabled = true; st.className = 'form-status'; st.textContent = 'Sending…';
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + D.person.email, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email, message, _subject: 'Portfolio message from ' + name, _template: 'table', _captcha: 'false' }) });
      const j = await r.json();
      if (!r.ok || String(j.success) !== 'true') throw new Error('fail');
      st.className = 'form-status ok'; st.textContent = 'Thanks, your message is on its way. I will reply soon.'; form.reset(); Snd.select();
    } catch {
      st.className = 'form-status err';
      st.innerHTML = `Couldn't send from here. <a class="u" href="mailto:${D.person.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(message + '\n\n' + name)}">Open it in your email app</a> instead.`;
    } finally { send.disabled = false; }
  });
})();

/* reveal + count up */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('visible'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
}), { threshold: .12, rootMargin: '0px 0px -40px' });
$$('.reveal').forEach(el => io.observe(el));
function countUp(el) {
  const to = +el.dataset.count, dec = +el.dataset.dec, suf = el.dataset.suf; el.dataset.final = to;
  if (reduced) { el.textContent = to.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1100;
  (function f(n) { const k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
}

/* progress + spotlight */
const bar = $('#progress');
addEventListener('scroll', () => { const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }, { passive: true });
document.addEventListener('pointermove', e => { const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); });

/* ───────────── theme + sound toggles ───────────── */
let themeBusy = false;
function setTheme(t, x, y) {
  const apply = () => { const m = document.querySelector('meta[name=theme-color]'); m && (m.content = t === 'dark' ? '#0c0c0d' : '#fbfaf8'); root.dataset.theme = t; root.style.colorScheme = t; store.set('theme', t); refreshIcons(); $('#themeBtn').setAttribute('aria-checked', String(t === 'dark')); };
  if (!document.startViewTransition || reduced) { apply(); return; }
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), feather = 180, DUR = 1300, EASE = 'cubic-bezier(.45,.05,.25,1)';
  root.style.setProperty('--wx', x + 'px'); root.style.setProperty('--wy', y + 'px'); root.style.setProperty('--wf', feather + 'px');
  themeBusy = true; root.classList.add('theme-switching');
  const tr = document.startViewTransition(apply);
  tr.ready.then(() => {
    root.animate(window.CSSPropertyRule ? { '--wr': ['0px', (r + feather) + 'px'] } : { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: DUR, easing: EASE, pseudoElement: '::view-transition-new(root)' });
  }).catch(() => {});
  tr.finished.finally(() => { themeBusy = false; root.classList.remove('theme-switching'); });
}
function toggleTheme(x, y) {
  if (themeBusy) return;
  const next = isDark() ? 'light' : 'dark';
  setTheme(next, x ?? innerWidth - 100, y ?? 30);
  Snd.wave(1300);
}
$('#themeBtn').setAttribute('aria-checked', String(isDark()));
$('#themeBtn').addEventListener('click', e => { const b = e.currentTarget; b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); const r = b.getBoundingClientRect(); toggleTheme(r.left + r.width / 2, r.top + r.height / 2); });
function toggleSound() {
  const next = !Snd.on; if (next) { Snd.set(true); Snd.on_(); } else { Snd.click(); Snd.set(false); }
  $('#soundBtn').setAttribute('aria-pressed', String(next)); toast(next ? 'Sound on' : 'Sound off');
}
$('#soundBtn').setAttribute('aria-pressed', String(Snd.on));
$('#soundBtn').addEventListener('click', toggleSound);

async function copyEmail() {
  try { await navigator.clipboard.writeText(D.person.email); } catch { }
  Snd.copy(); toast('Email copied');
}
$('#copyEmail').addEventListener('click', copyEmail);

/* ───────────── ghost cursor on project cards ───────────── */
(() => {
  const el = document.createElement('div'); el.className = 'ghost'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1.5 1.2 14 6.6l-5 1.7-1.9 5.2z" fill="currentColor" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg><span></span>';
  document.body.appendChild(el);
  let gx = 0, gy = 0, px = 0, py = 0, on = false, raf = 0;
  const loop = () => { gx += (px - gx) * .12; gy += (py - gy) * .12; el.style.transform = `translate(${gx + 14}px,${gy + 12}px)`; raf = requestAnimationFrame(loop); };
  document.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; if (!on) { gx = px; gy = py; } else if (!e.target.closest('.card')) { on = false; el.classList.remove('show'); cancelAnimationFrame(raf); } });
  addEventListener('scroll', () => { if (on) { on = false; el.classList.remove('show'); cancelAnimationFrame(raf); } }, { passive: true });
  document.addEventListener('pointerover', e => {
    const c = e.target.closest('.card'); if (!c || c.contains(e.relatedTarget) || matchMedia('(pointer:coarse)').matches) return;
    on = true; el.style.setProperty('--hue', c.style.getPropertyValue('--hue')); el.querySelector('span').textContent = c.dataset.kind; el.classList.add('show'); cancelAnimationFrame(raf); loop();
  });
  document.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (!c || c.contains(e.relatedTarget)) return; on = false; el.classList.remove('show'); cancelAnimationFrame(raf); });
})();

/* ───────────── resume viewer: opens on screen and downloads ───────────── */
const viewer = (() => {
  const el = $('#viewer'), frame = $('#vFrame'), fb = $('#vFallback'), src = D.person.resume;
  const canPreview = navigator.pdfViewerEnabled !== false && !(matchMedia('(pointer:coarse)').matches && innerWidth < 900);
  let isOpen = false, lastFocus = null;
  fb.hidden = canPreview; frame.hidden = !canPreview;
  function download() { const a = document.createElement('a'); a.href = src; a.download = 'Mrunmayee_Daware_Resume.pdf'; document.body.appendChild(a); a.click(); a.remove(); }
  function open() {
    if (isOpen) return; isOpen = true; lastFocus = document.activeElement;
    if (canPreview && !frame.src) frame.src = src + '#toolbar=0&navpanes=0&view=FitH';
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    Snd.open(); setTimeout(() => $('#vClose').focus(), 50); setTimeout(download, 450);
  }
  function close() { if (!isOpen) return; isOpen = false; el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; Snd.close(); lastFocus && lastFocus.focus && lastFocus.focus(); }
  document.addEventListener('click', e => { const l = e.target.closest('[data-resume]'); if (l) { e.preventDefault(); open(); } if (e.target.closest('[data-vclose]')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  return { open, close };
})();

/* ───────────── command palette ───────────── */
const palette = (() => {
  const el = $('#palette'), input = $('#pInput'), list = $('#pList'), count = $('#pCount');
  const go = id => () => { const t = document.getElementById(id); t && t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); };
  const open = url => () => window.open(url, '_blank', 'noopener');
  const items = [
    ...[['experience', 'Experience', 'Nimmee, Crowdera, open source, education'], ['projects', 'Projects', 'Selected work'], ['stack', 'Tech stack', 'Languages, frameworks, infra'], ['github', 'GitHub contributions', 'Live activity heatmap'], ['opensource', 'Open source', 'Upstream pull requests'], ['hackathons', 'Hackathons', 'Wins, finals and builds'], ['highlights', 'Highlights', 'LinkedIn posts'], ['certs', 'Certifications', 'Google and Microsoft'], ['contact', 'Contact', 'Send me a message']]
      .map(([id, t, s]) => ({ g: 'Sections', t, s, ic: '§', tags: id, run: go(id) })),
    ...D.featured.map(p => ({ g: 'Projects', t: p.title, s: p.sub, ic: '◆', tags: p.stack.join(' ') + ' ' + p.blurb, tg: p.stack[0], run: () => { go('p-' + p.id)(); setTimeout(() => { const c = $('#p-' + p.id); c.classList.remove('pulse'); void c.offsetWidth; c.classList.add('pulse'); }, 450); } })),
    ...D.opensource.repos.map(r => ({ g: 'Open source', t: r.name, s: r.detail, ic: '⑂', tags: 'open source pull request pr contribution ' + r.what, tg: [r.merged && r.merged + ' merged', r.open && r.open + ' open'].filter(Boolean).join(' · '), run: open(r.url) })),
    ...D.hackathons.map(a => ({ g: 'Hackathons', t: a.name, s: a.project, ic: '★', tags: 'hackathon award ' + a.kind + ' ' + a.result, tg: a.result, run: go('hackathons') })),
    ...D.moreProjects.map(p => ({ g: 'More projects', t: p.title, s: p.text, ic: '◇', tags: p.tag + ' ' + p.lang, tg: p.tag, run: open(p.live || p.link) })),
    ...TECH.map(t => ({ g: 'Tech', t: t.n, s: 'Used in: ' + (D.featured.filter(p => p.stack.some(x => x.toLowerCase() === t.n.toLowerCase())).map(p => p.title).join(', ') || 'various projects'), ic: '#', tags: 'tech stack skill', run: go('stack') })),
    { g: 'Actions', t: 'Toggle theme', s: 'Switch between light and dark', ic: '◐', tags: 'light dark mode sun moon', run: () => toggleTheme() },
    { g: 'Actions', t: 'Toggle sound', s: 'Mute or unmute effects', ic: '♪', tags: 'audio mute volume', run: toggleSound },
    { g: 'Actions', t: 'Copy email', s: D.person.email, ic: '@', tags: 'contact mail', run: copyEmail },
    { g: 'Links', t: 'Resume (PDF)', s: 'Open the resume', ic: '↗', tags: 'cv', run: () => viewer.open() },
    { g: 'Links', t: 'GitHub', s: '@Mrun25', ic: '↗', tags: 'code repos', run: open(D.person.github) },
    { g: 'Links', t: 'X (Twitter)', s: '@Mrunmayee_25', ic: '↗', tags: 'twitter social', run: open('https://x.com/Mrunmayee_25') },
    { g: 'Links', t: 'LinkedIn', s: 'Mrunmayee Daware', ic: '↗', tags: 'social', run: open(D.person.linkedin) }
  ];
  let shown = [], sel = 0, isOpen = false;
  function render() {
    const q = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    shown = items.filter(i => { const h = (i.t + ' ' + i.s + ' ' + i.tags + ' ' + i.g).toLowerCase(); return q.every(w => h.includes(w)); });
    if (!q.length) shown = shown.filter(i => i.g !== 'Tech');
    shown = shown.slice(0, 30); sel = Math.min(sel, Math.max(0, shown.length - 1));
    let g = '', out = '';
    shown.forEach((i, n) => {
      if (i.g !== g) { g = i.g; out += `<li class="p-group" role="presentation">${esc(g)}</li>`; }
      out += `<li class="p-item ${n === sel ? 'sel' : ''}" role="option" data-n="${n}"><span class="ic">${i.ic}</span><span class="tx"><b>${esc(i.t)}</b><small>${esc(i.s)}</small></span>${i.tg ? `<span class="tg">${esc(i.tg)}</span>` : ''}</li>`;
    });
    list.innerHTML = out || '<li class="p-empty">Nothing matches. Try “python”, “agent” or “theme”.</li>';
    count.textContent = shown.length ? `${shown.length} result${shown.length > 1 ? 's' : ''}` : '';
  }
  function mark() { $$('.p-item', list).forEach(n => n.classList.toggle('sel', +n.dataset.n === sel)); const s = $('.p-item.sel', list); s && s.scrollIntoView({ block: 'nearest' }); }
  function show(q = '') { if (isOpen) return; isOpen = true; el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); input.value = q; sel = 0; render(); input.focus(); Snd.open(); }
  function hide() { if (!isOpen) return; isOpen = false; el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); Snd.close(); }
  function run(n) { const i = shown[n]; if (!i) return; Snd.select(); hide(); setTimeout(i.run, 120); }
  input.addEventListener('input', () => { sel = 0; Snd.key(); render(); });
  list.addEventListener('click', e => { const n = e.target.closest('.p-item'); if (n) run(+n.dataset.n); });
  list.addEventListener('pointermove', e => { const n = e.target.closest('.p-item'); if (n && +n.dataset.n !== sel) { sel = +n.dataset.n; mark(); } });
  $$('[data-close]', el).forEach(b => b.addEventListener('click', hide));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); mark(); Snd.move(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); mark(); Snd.move(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen ? hide() : show(); }
    else if (e.key === 'Escape') hide();
    else if (e.key === '/' && !isOpen && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); show(); }
  });
  $('#searchBtn').addEventListener('click', () => show());
  document.addEventListener('click', e => { const b = e.target.closest('[data-search]'); if (b) show(b.dataset.search); });
  return { show, hide };
})();

/* ───────────── GitHub heatmap ───────────── */
function drawHeat(days, total) {
  const grid = $('#heatGrid'), months = $('#heatMonths');
  const first = new Date(days[0].date + 'T00:00:00'), pad = first.getDay();
  const cells = Array(pad).fill(null).concat(days);
  grid.innerHTML = cells.map(d => d ? `<span class="day" data-l="${d.level}" title="${d.date}: ${d.count} contribution${d.count === 1 ? '' : 's'}"></span>` : '<span></span>').join('');
  const cols = Math.ceil(cells.length / 7); let lastM = -1, html = '';
  for (let c = 0; c < cols; c++) {
    const d = cells[c * 7 + (c === 0 ? pad : 0)] || cells.slice(c * 7).find(Boolean);
    const m = d ? new Date(d.date + 'T00:00:00').getMonth() : lastM;
    const label = m !== lastM && (c === 0 ? cols > 4 : true) ? new Date(2000, m, 1).toLocaleString('en', { month: 'short' }) : '';
    if (label) lastM = m; html += `<span>${label}</span>`;
  }
  months.innerHTML = html;
  $('#heatSummary').innerHTML = `${total} contributions in the last year on <a class="u" href="${D.person.github}" target="_blank" rel="noreferrer">GitHub</a>.`;
}
function emptyHeat(msg) {
  const days = []; const d = new Date(); d.setDate(d.getDate() - 364);
  for (let i = 0; i < 365; i++) { days.push({ date: d.toISOString().slice(0, 10), count: 0, level: 0 }); d.setDate(d.getDate() + 1); }
  drawHeat(days, 0); $('#heatSummary').innerHTML = msg;
}
emptyHeat('Loading activity…');
(async () => {
  const u = D.person.githubUser;
  try {
    const live = await ghData;
    if (live && live.contributions && live.contributions.length) {
      const days = live.contributions.map(([date, count, level]) => ({ date, count, level }));
      drawHeat(days, days.reduce((s, x) => s + x.count, 0));
      const hh = document.querySelector('.heat'); requestAnimationFrame(() => { hh.scrollLeft = hh.scrollWidth; setTimeout(() => { hh.scrollLeft = hh.scrollWidth; }, 400); });
      return;
    }
  } catch {}
  try {
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${u}?y=last`);
    if (!r.ok) throw 0; const j = await r.json(); const days = j.contributions || [];
    if (!days.length) throw 0;
    drawHeat(days.map(d => ({ date: d.date, count: d.count || 0, level: d.level ?? 0 })), days.reduce((s, d) => s + (d.count || 0), 0));
    const h = document.querySelector('.heat'); requestAnimationFrame(() => { h.scrollLeft = h.scrollWidth; setTimeout(() => { h.scrollLeft = h.scrollWidth; }, 400); });
  } catch { emptyHeat(`Couldn't load live activity. See it on <a class="u" href="${D.person.github}" target="_blank" rel="noreferrer">GitHub</a>.`); }
})();

/* ───────────── visitor tag ───────────── */
(async () => {
  const el = $('#visitor'); if (!el) return;
  const ord = n => { const r = n % 100; if (r >= 11 && r <= 13) return n + 'th'; return n + ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'); };
  const show = n => { $('span', el).innerHTML = `<strong>${ord(n)}</strong> visitor`; el.hidden = false; };
  try {
    const saved = +store.get('visitor-n', 0); if (saved > 0) return show(saved);
    const bot = navigator.webdriver || /bot|crawl|spider|headless/i.test(navigator.userAgent); if (bot) return;
    const key = /^(localhost|127\.)/.test(location.hostname) ? 'dev' : 'visits';
    const r = await fetch(`https://abacus.jasoncameron.dev/hit/mrunmayee-portfolio/${key}`); const v = (await r.json()).value;
    if (v > 0) { store.set('visitor-n', v); show(v); }
  } catch { /* optional */ }
})();

/* ───────────── LinkedIn highlights: a rotating ring of cards ───────────── */
(() => {
  const stage = $('#ringStage'), ring = $('#ring'); if (!stage) return;
  const real = (D.highlights || []).filter(h => h.text || h.image);
  const items = real.length ? real : [{ ph: 1 }, { ph: 2 }, { ph: 3 }];
  const n = items.length;
  stage.innerHTML = items.map((it, i) => it.ph ? `
    <article class="rc ph" data-i="${i}"><div class="rc-main ph-body"><i></i><i></i><i></i><i class="s"></i><p>Add a post in <code>data.js</code> under <code>highlights</code></p></div></article>` : `
    <article class="rc" data-i="${i}" aria-label="Highlight ${i + 1} of ${n}">
      <a class="rc-link" href="${esc(it.url)}" target="_blank" rel="noreferrer" draggable="false" data-snd>
        ${it.image ? `<span class="rc-img"><img src="${esc(it.image)}" alt="" loading="lazy" decoding="async" draggable="false" /></span>` : ''}
        <span class="rc-main">
          <span class="rc-meta"><i class="rc-in">in</i><b>${esc(it.author)}</b><span>${esc(it.date)}</span></span>
          <span class="rc-text${it.image ? '' : ' long'}">${esc(it.text)}</span>
        </span>
        <span class="rc-foot">Read on LinkedIn <i>↗</i></span>
      </a>
    </article>`).join('');
  const cards = $$('.rc', stage);
  $('#ringDots').innerHTML = items.map(() => '<i></i>').join('');
  const dots = $$('#ringDots i');
  let c = 0, target = 0, drag = null, raf = 0, auto = 0, hover = false, suppress = false;
  const wrap = (d) => { if (n < 2) return d; d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; };
  function layout() {
    const w = cards[0].offsetWidth, pitch = w + (innerWidth < 720 ? 12 : 16);
    cards.forEach((el, i) => {
      const d = wrap(i - c), a = Math.abs(d), near = Math.min(a, 1);
      el.style.visibility = a < 2.2 ? 'visible' : 'hidden';
      el.style.transform = `translate3d(${d * pitch}px,0,0) scale(${1 - near * .05})`;
      el.style.opacity = String(Math.max(0, 1 - near * .55));
      el.style.zIndex = String(100 - Math.round(a * 10));
      el.classList.toggle('on', a < .5);
      
    });
    const cur = ((Math.round(c) % n) + n) % n; dots.forEach((d, i) => d.classList.toggle('on', i === cur));
  }
  function tick() { c += (target - c) * .14; if (Math.abs(target - c) < .001) { c = target; layout(); raf = 0; return; } layout(); raf = requestAnimationFrame(tick); }
  const go = (t, sound) => { target = t; if (!raf) raf = requestAnimationFrame(tick); sound && Snd.pop(.5, 1.1); };
  const step = k => go(Math.round(target) + k, true);
  $('#ringNext').addEventListener('click', () => { step(1); restart(); }); $('#ringPrev').addEventListener('click', () => { step(-1); restart(); });
  ring.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { step(1); restart(); } if (e.key === 'ArrowLeft') { step(-1); restart(); } });
  cards.forEach((el, i) => el.addEventListener('click', e => { const d = wrap(i - Math.round(c)); if (Math.abs(d) > 0 && !suppress) { e.preventDefault(); go(Math.round(c) + d, true); restart(); } }, true));
  // drag / swipe
  ring.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { x: e.clientX, c0: target, moved: false, id: e.pointerId }; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; if (drag.moved) { const w = cards[0].offsetWidth + (innerWidth < 720 ? 12 : 16); c = target = drag.c0 - dx / w; layout(); ring.classList.add('dragging'); } });
  addEventListener('pointerup', () => { if (!drag) return; const was = drag.moved; drag = null; ring.classList.remove('dragging'); if (was) { suppress = true; setTimeout(() => { suppress = false; }, 60); go(Math.round(target), true); restart(); } });
  ring.addEventListener('pointerenter', () => { hover = true; }); ring.addEventListener('pointerleave', () => { hover = false; });
  function restart() { clearInterval(auto); if (reduced || n < 2) return; auto = setInterval(() => { if (!hover && !drag && !document.hidden && ring.getBoundingClientRect().top < innerHeight && ring.getBoundingClientRect().bottom > 0) step(1); }, 5200); }
  ring.addEventListener('click', e => { if (suppress) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('resize', layout);
  document.fonts && document.fonts.ready.then(layout);
  layout(); restart();
})();
