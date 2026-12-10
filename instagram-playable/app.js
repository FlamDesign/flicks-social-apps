/* GM configurator as an Instagram playable ad, in the three placements Meta runs playable ads on Instagram:
   Feed, Stories and Reels. Each shows the lead-in video with Meta's "Tap to try" prompt and the Install now CTA;
   a tap opens the full-screen playable (the configurator), whose CTA installs GM's app for the chosen vehicle.
   The configurator's data, WebGL renderer and clips are shared with ../gm/ (the Facebook version). */
(function () {
  const $ = (id) => document.getElementById(id);
  const G = window.GM;
  const carById = (id) => G.cars.find((c) => c.id === id);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const storeUrl = (carId) => { const a = G.appFor(carId); return isAndroid ? a.android : a.ios; };

  /* ---------- organic content (invented accounts; photos from Unsplash, clips from Mixkit) ---------- */
  const U = (id, w = 1080) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
  const AV = (n) => `https://i.pravatar.cc/150?img=${n}`;
  const MX = (id) => `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`;
  const VERIFIED = '<svg class="vf" viewBox="0 0 40 40"><path fill="#0095f6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/></svg>';
  const IC = {
    heart: '<svg class="ic" viewBox="0 0 24 24"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z"/></svg>',
    comment: '<svg class="ic" viewBox="0 0 24 24"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"/></svg>',
    share: '<svg class="ic" viewBox="0 0 24 24" style="width:22px;height:22px"><line x1="22" x2="9.218" y1="3" y2="10.083"/><polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"/></svg>',
    save: '<svg class="ic" viewBox="0 0 24 24"><polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21"/></svg>',
    more: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="width:20px;height:20px"><circle cx="12" cy="12" r="1.5"/><circle cx="6" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></svg>',
    chev: '<svg class="ic" viewBox="0 0 24 24"><polyline points="9 6 15 12 9 18"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M1.5 7.3c-.8 0-1.5.7-1.5 1.5v4.7c0 .8.7 1.5 1.5 1.5h3l6.2 4.3V3l-6.2 4.3Zm18.4-1.2 2.9-2.9a.9.9 0 0 0-1.3-1.3l-2.9 2.9-2.9-2.9a.9.9 0 0 0-1.3 1.3l2.9 2.9-2.9 2.9a.9.9 0 1 0 1.3 1.3l2.9-2.9 2.9 2.9a.9.9 0 0 0 1.3-1.3Z" transform="translate(0 3)"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M9 11.2V4.5a1.5 1.5 0 0 1 3 0v5.2l.6-.1a1.5 1.5 0 0 1 1.7 1l.1.3.5-.1a1.5 1.5 0 0 1 1.8 1.1l.6-.1a1.5 1.5 0 0 1 1.7 1.3l.4 3.2a6 6 0 0 1-1.4 4.6l-.6.7a3 3 0 0 1-2.3 1.1h-3.6a3 3 0 0 1-2.4-1.2L4.6 16a1.5 1.5 0 0 1 2.3-1.9L9 16.2Z"/></svg>',
  };
  const fmt = (n) => n >= 1e6 ? (n/1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e4 ? (n/1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'K' : n.toLocaleString('en-US');

  const FRIENDS = [
    { u: 'sam_wilde', av: AV(33), img: U('photo-1506744038136-46273834b3fb'), t: '2h' },
    { u: 'priya.k', av: AV(45), img: U('photo-1494790108377-be9c29b29330'), t: '4h' },
    { u: 'dan.travels', av: AV(53), img: U('photo-1533105079780-92b9be482077'), t: '5h' },
    { u: 'leo.fit', av: AV(59), img: U('photo-1534438327276-14e5300c3a48'), t: '6h' },
    { u: 'nora', av: AV(25), img: U('photo-1514525253161-7a46d19cd819'), t: '9h' },
    { u: 'jules.outdoors', av: AV(32), img: U('photo-1501785888041-af3ef285b470'), t: '11h' },
  ];
  // Sponsored stories play between people's stories, as on Instagram: here after the first one.
  const STORY_SEQ = [FRIENDS[0], { ad: true }, ...FRIENDS.slice(1)];
  const AD_STORY = 1;

  const POSTS = [
    { ad: true },
    { u: 'dan.travels', av: AV(53), loc: 'Malibu, CA', photos: [U('photo-1533105079780-92b9be482077'), U('photo-1507525428034-b723cf961d3e')], cap: "couldn't have asked for a better beach weekend ☀️ already planning the next road trip", likes: 482, comments: 37, t: '2 hours ago', by: 'priya.k' },
    { u: 'the.daily.grind', av: U('photo-1554118811-1e0d58224f24', 150), loc: 'The Daily Grind Cafe · Brooklyn, NY', video: MX(1737), poster: U('photo-1554118811-1e0d58224f24'), cap: 'brunch is served 🥞 new seasonal menu drops this weekend', likes: 2310, comments: 96, t: '4 hours ago', by: 'mia_eats' },
    { u: 'maya.okafor', av: '../gm/media/feed_maya_av.jpg', loc: 'Lake Tahoe', photos: ['../gm/media/feed_maya.jpg'], cap: 'Finally did the drive up to the lake before the first snow. Worth every switchback.', likes: 214, comments: 31, t: '6 hours ago', by: 'sam_wilde' },
    { u: 'leo.fit', av: AV(59), loc: 'Iron Temple Gym · Austin, TX', photos: [U('photo-1534438327276-14e5300c3a48')], cap: "leg day doesn't skip itself 🦵 6am crew where you at", likes: 1022, comments: 58, t: '7 hours ago', by: 'sam_wilde' },
    { u: 'priya.k', av: AV(45), photos: [U('photo-1494790108377-be9c29b29330'), U('photo-1438761681033-6461ffad8d80'), U('photo-1534528741775-53994a69daeb')], cap: 'photo dump from the weekend 📸', likes: 356, comments: 22, t: '10 hours ago', by: 'alex.morgan' },
  ];
  const REELS = [
    { ad: true },
    { u: 'wanderlust.films', av: AV(5), video: MX(15169), cap: 'this place is unreal 🌊', likes: 210400, comments: 1840, audio: 'Original audio' },
    { u: 'biscuit.the.corgi', av: U('photo-1543466835-00a7907e9de1', 150), video: MX(1476), cap: 'zoomies at 7am are a lifestyle 🐶💨', likes: 30244, comments: 640, audio: 'biscuit.the.corgi · Original audio' },
  ];
  const AD = { likes: 18400, comments: 512, caption: 'Three icons. Every colour, every build, every road. Make yours right here.' };

  /* ---------- video playback: only what is on screen and not covered plays ---------- */
  const seen = new Map();   // video -> visible ratio
  let overlay = 0;          // >0 while a story or the playable covers the app
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)); syncVideos(); }, { threshold: [0, 0.5, 0.75] });
  function watch(v) { v.muted = true; v.playsInline = true; v.loop = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); io.observe(v); }
  function syncVideos() {
    for (const [v, r] of seen) {
      const inStory = !!v.closest('#story');
      const on = inStory ? overlay === 1 && !$('story').hidden : overlay === 0 && r >= 0.5;
      if (on && v.paused) v.play().catch(() => {}); else if (!on && !v.paused) v.pause();
    }
  }

  /* ---------- lead-in videos: each follows the film's beats for its caption and its CTA ---------- */
  let beats = [];
  fetch('../gm/media/hook.json').then((r) => r.json()).then((j) => { beats = j; }).catch((e) => console.warn('[ig-playable] no beat schedule', e));
  // a change counts once the film's sweep (0.72 s) is half way across, so the caption and a tap match what is on screen
  const beatAt = (t) => { let b = beats[0]; for (const x of beats) if (x.t <= t - 0.36) b = x; return b || { car: 'sierra', env: 'lake', mod: 'stock', col: '', label: 'Sierra 1500' }; };
  const leads = [];   // { video, kicker, ctas: [a] }
  function follow(L) {
    const b = beatAt(L.video.currentTime);
    if (b.label !== L.label) { L.label = b.label; if (L.kicker) L.kicker.textContent = b.label; }
    if (b.car !== L.car) { L.car = b.car; L.ctas.forEach((a) => { a.href = storeUrl(b.car); }); }
  }
  (function tick() { leads.forEach(follow); requestAnimationFrame(tick); })();
  function leadIn({ src, poster, tall }) {
    const wrap = document.createElement('div'); wrap.className = 'lead'; wrap.setAttribute('role', 'button'); wrap.setAttribute('aria-label', 'Tap to try');
    wrap.innerHTML = `<video src="${src}" ${poster ? `poster="${poster}"` : ''} preload="auto" muted loop playsinline></video>
      <div class="lead-copy"${tall ? ` style="top:${tall}px"` : ''}><b>Configure your car.</b><small>Sierra 1500</small></div>
      <span class="try">${IC.hand}Tap to try</span>`;
    const v = wrap.querySelector('video'); watch(v);
    const L = { video: v, kicker: wrap.querySelector('small'), ctas: [], label: '', car: '' }; leads.push(L);
    v.addEventListener('timeupdate', () => follow(L));   // also when animation frames are paused
    wrap.addEventListener('click', () => openPlayable(beatAt(v.currentTime), v));
    return { el: wrap, L };
  }
  function ctaBar(L, cls = '') {
    const a = document.createElement('a'); a.className = 'cta-bar ' + cls; a.target = '_blank'; a.rel = 'noopener'; a.href = storeUrl('sierra');
    a.innerHTML = `<span>Install now</span>${IC.chev}`; L.ctas.push(a); return a;
  }

  /* ---------- feed ---------- */
  function actions(el, comments) {
    const row = document.createElement('div'); row.className = 'acts';
    row.innerHTML = `<div class="acts-l"><button aria-label="Like" class="lk">${IC.heart}</button><button aria-label="Comment">${IC.comment}<span>${fmt(comments)}</span></button><button aria-label="Share">${IC.share}</button></div><button class="save" aria-label="Save">${IC.save}</button>`;
    const lk = row.querySelector('.lk');
    lk.onclick = () => { const s = lk.querySelector('svg'); s.classList.toggle('liked'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); el.dataset.liked = s.classList.contains('liked') ? 1 : 0; el.dispatchEvent(new Event('like')); };
    row.querySelector('.save').onclick = (e) => { const s = e.currentTarget.querySelector('svg'); s.style.fill = s.style.fill ? '' : 'currentColor'; };
    return row;
  }
  function caption(el, { user, text, likes, comments, time, by }) {
    const c = document.createElement('div'); c.className = 'cap';
    const likeLine = () => by ? `Liked by <b>${by}</b> and ${fmt(likes - 1 + (+el.dataset.liked || 0))} others` : `${fmt(likes + (+el.dataset.liked || 0))} likes`;
    c.innerHTML = `<b class="ll">${likeLine()}</b><div><b>${user}</b> ${text}</div>${comments ? `<div class="m">View all ${fmt(comments)} comments</div>` : ''}<div class="t">${time}</div>`;
    el.addEventListener('like', () => { c.querySelector('.ll').innerHTML = likeLine(); });
    return c;
  }
  function feedAd() {
    const el = document.createElement('article'); el.className = 'post'; el.dataset.place = 'feed';
    el.innerHTML = `<div class="post-h"><span class="av av-32 av-gm"></span><div class="who"><b>generalmotors${VERIFIED}</b><small>Sponsored</small></div><button class="dots3" aria-label="More">${IC.more}</button></div>`;
    const media = document.createElement('div'); media.className = 'media';
    const { el: lead, L } = leadIn({ src: '../gm/media/hook.mp4', poster: '../gm/media/hook_poster.jpg' });
    media.appendChild(lead); el.appendChild(media);
    el.appendChild(ctaBar(L));
    el.appendChild(actions(el, AD.comments));
    el.appendChild(caption(el, { user: 'generalmotors', text: AD.caption, likes: AD.likes, comments: AD.comments, time: 'Sponsored' }));
    return el;
  }
  function organicPost(p) {
    const el = document.createElement('article'); el.className = 'post';
    el.innerHTML = `<div class="post-h"><span class="av-ring"><span class="av" style="background-image:url('${p.av}')"></span></span><div class="who"><b>${p.u}</b>${p.loc ? `<small>${p.loc}</small>` : ''}</div><button class="dots3" aria-label="More">${IC.more}</button></div>`;
    const media = document.createElement('div'); media.className = 'media';
    if (p.video) {
      media.innerHTML = `<video src="${p.video}" poster="${p.poster}" preload="metadata"></video><span class="mute">${IC.mute}</span>`;
      watch(media.querySelector('video'));
    } else {
      media.innerHTML = `<div class="carousel">${p.photos.map((s) => `<img src="${s}" alt="" loading="lazy">`).join('')}</div>${p.photos.length > 1 ? `<span class="count">1/${p.photos.length}</span>` : ''}`;
      const car = media.querySelector('.carousel'), cnt = media.querySelector('.count');
      if (cnt) car.addEventListener('scroll', () => { cnt.textContent = `${Math.round(car.scrollLeft / car.clientWidth) + 1}/${p.photos.length}`; });
    }
    el.appendChild(media);
    el.appendChild(actions(el, p.comments));
    el.appendChild(caption(el, { user: p.u, text: p.cap, likes: p.likes, comments: p.comments, time: p.t, by: p.by }));
    return el;
  }
  POSTS.forEach((p) => $('feedList').appendChild(p.ad ? feedAd() : organicPost(p)));

  /* ---------- stories tray + viewer ---------- */
  $('tray').innerHTML = `<div class="bub mine"><span class="ring"><i style="background-image:url('${AV(12)}')"></i><span class="plus">+</span></span><span>Your story</span></div>` +
    FRIENDS.map((f, i) => `<button class="bub" data-story="${STORY_SEQ.indexOf(f)}"><span class="ring"><i style="background-image:url('${f.av}')"></i></span><span>${f.u}</span></button>`).join('');
  $('tray').querySelectorAll('[data-story]').forEach((b) => b.onclick = () => openStory(+b.dataset.story));
  let storyAt = -1, storyTimer = 0, storyT0 = 0, storyLead = null;
  const STORY_MS = 5000;
  function renderStory() {
    const s = STORY_SEQ[storyAt];
    $('storyBars').innerHTML = '<span><i></i></span>';
    const media = $('storyMedia'); media.innerHTML = ''; $('storyFoot').innerHTML = '';
    dropStoryLead();
    document.querySelector('.story-tap')?.remove();
    if (s.ad) {
      storyLead = leadIn({ src: 'media/hook_916.mp4', tall: 70 });
      media.appendChild(storyLead.el);
      $('storyAv').className = 'av av-32 av-gm'; $('storyAv').style.backgroundImage = '';
      $('storyName').innerHTML = `generalmotors${VERIFIED}`; $('storySub').textContent = 'Sponsored';
      const pill = ctaBar(storyLead.L, 'pill'); pill.className = 'pill'; pill.innerHTML = 'Install now';
      $('storyFoot').appendChild(pill);
      const tap = document.createElement('div'); tap.className = 'story-tap'; tap.onclick = () => storyLead.el.click(); $('story').appendChild(tap);
      storyLead.L.video.currentTime = 0;
    } else {
      media.innerHTML = `<img src="${s.img}" alt="">`;
      $('storyAv').className = 'av av-32'; $('storyAv').style.backgroundImage = `url('${s.av}')`;
      $('storyName').innerHTML = `${s.u}<em>${s.t}</em>`; $('storySub').textContent = '';
      $('storyFoot').innerHTML = `<span class="msg">Send message</span>${IC.heart}${IC.share}`;
    }
    storyT0 = performance.now();
    syncVideos();
  }
  let clockLast = performance.now();
  (function storyClock(now) {
    now = now || performance.now();
    if (storyAt >= 0 && !$('story').hidden && overlay === 1) {
      const s = STORY_SEQ[storyAt], bar = $('storyBars').querySelector('i');
      if (s.ad) { const v = storyLead?.L.video; if (bar && v && v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; }
      else { const p = (now - storyT0) / STORY_MS; if (bar) bar.style.width = Math.min(100, p * 100) + '%'; if (p >= 1) stepStory(1); }
    } else storyT0 += now - clockLast;   // paused (playable open on top): the story timer waits
    clockLast = now;
    requestAnimationFrame(storyClock);
  })();
  function dropStoryLead() { if (!storyLead) return; const k = leads.indexOf(storyLead.L); if (k >= 0) leads.splice(k, 1); seen.delete(storyLead.L.video); io.unobserve(storyLead.L.video); storyLead.L.video.pause(); storyLead = null; }
  function openStory(i) { storyAt = i; $('story').hidden = false; overlay = 1; pushNav('story'); renderStory(); window.__placeXf && window.__placeXf(); }
  function stepStory(d) { const n = storyAt + d; if (n < 0) { storyT0 = performance.now(); return; } if (n >= STORY_SEQ.length) return closeStory(); storyAt = n; renderStory(); }
  function closeStory(fromPop) { if ($('story').hidden) return; if (!fromPop && history.state?.ig === 'story') return history.back(); $('story').hidden = true; storyAt = -1; overlay = 0; dropStoryLead(); $('storyMedia').innerHTML = ''; document.querySelector('.story-tap')?.remove(); syncVideos(); window.__placeXf && window.__placeXf(); }
  $('storyPrev').onclick = () => stepStory(-1);
  $('storyNext').onclick = () => stepStory(1);
  $('storyX').onclick = () => closeStory();
  // pull down to close, as on Instagram
  (function () { let y0 = null; const s = $('story');
    s.addEventListener('pointerdown', (e) => { y0 = e.clientY; });
    s.addEventListener('pointerup', (e) => { if (y0 !== null && e.clientY - y0 > 110) closeStory(); y0 = null; });
  })();

  /* ---------- reels ---------- */
  function reelItem(r) {
    const el = document.createElement('div'); el.className = 'reel';
    let L = null;
    if (r.ad) {
      el.dataset.place = 'reels';
      const li = leadIn({ src: 'media/hook_916.mp4', tall: 56 }); L = li.L; el.appendChild(li.el);
    } else { const v = document.createElement('video'); v.src = r.video; v.preload = 'metadata'; watch(v); el.appendChild(v); }
    const likes = r.ad ? AD.likes : r.likes, comments = r.ad ? AD.comments : r.comments;
    el.insertAdjacentHTML('beforeend', `<div class="shade"></div>
      <div class="rail"><button class="lk" aria-label="Like">${IC.heart}<span>${fmt(likes)}</span></button><button aria-label="Comment">${IC.comment}<span>${fmt(comments)}</span></button><button aria-label="Share">${IC.share.replace('style="width:22px;height:22px"', '')}<span>${fmt(Math.round(likes / 40))}</span></button><button aria-label="More">${IC.more.replace('style="width:20px;height:20px"', '')}</button>
        <span class="sq" style="${r.ad ? "background:#fff url('../gm/media/logo_gm.svg') center/70% no-repeat" : `background-image:url('${r.av}')`}"></span></div>
      <div class="rcap"><div class="u"><span class="av av-32 ${r.ad ? 'av-gm' : ''}" style="${r.ad ? '' : `background-image:url('${r.av}')`}"></span><span style="display:flex;align-items:center;gap:4px">${r.ad ? 'generalmotors' + VERIFIED : r.u}</span><button class="follow">Follow</button></div>
        <div class="c">${r.ad ? AD.caption : r.cap}</div>${r.ad ? '<div class="s">Sponsored</div>' : `<div class="a">♫ ${r.audio}</div>`}</div>`);
    if (r.ad) el.querySelector('.rcap').appendChild(ctaBar(L));
    const lk = el.querySelector('.lk'); lk.onclick = (e) => { e.stopPropagation(); const s = lk.querySelector('svg'); s.classList.toggle('liked'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); lk.querySelector('span').textContent = fmt(likes + (s.classList.contains('liked') ? 1 : 0)); };
    return el;
  }
  REELS.forEach((r) => $('reelsList').appendChild(reelItem(r)));

  /* ---------- tabs + back button ---------- */
  let tab = 'home';
  function setTab(t) {
    tab = t;
    document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.dataset.tab !== t; });
    document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.go === t));
    $('tabs').classList.toggle('dark', t === 'reels');
    window.__placeXf && window.__placeXf();
    requestAnimationFrame(syncVideos);
  }
  document.querySelectorAll('#tabs button').forEach((b) => b.onclick = () => { if (b.dataset.go === tab) { const s = $(tab); s.scrollTo({ top: 0, behavior: 'smooth' }); $('reelsList').scrollTo({ top: 0 }); } else setTab(b.dataset.go); });
  function pushNav(kind) { history.pushState({ ig: kind }, ''); }
  history.replaceState({ ig: 'root' }, '');
  addEventListener('popstate', () => {
    if (!$('pl').hidden || !$('plLoad').hidden) closePlayable(true);
    else if (!$('story').hidden) closeStory(true);
  });

  /* ---------- the playable: GM configurator (downloads, renderer and controls as in ../gm/app.js) ---------- */
  const blobs = {}, inflight = {}, progress = {};
  function fetchAtlas(carId) {
    const url = G.atlas(carId);
    if (blobs[carId]) return Promise.resolve(blobs[carId]);
    return inflight[carId] = inflight[carId] || (async () => {
      try {
        const r = await fetch(url); if (!r.ok) throw new Error(r.status);
        const total = +r.headers.get('content-length') || 0, rd = r.body.getReader(), parts = []; let got = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; progress[carId] = total ? got / total : 0.5; }
        progress[carId] = 1;
        return (blobs[carId] = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' })));
      } catch (e) { console.warn('[ig-playable] download failed, streaming instead:', url, e); progress[carId] = 1; return (blobs[carId] = url); }
    })();
  }
  const masks = {}, maskInflight = {};
  function fetchMask(carId) {
    if (masks[carId] !== undefined) return Promise.resolve(masks[carId]);
    return maskInflight[carId] = maskInflight[carId] || fetch(G.mask(carId)).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then((b) => (masks[carId] = URL.createObjectURL(b)))
      .catch((e) => { console.warn('[ig-playable] no silhouette for', carId, e); return (masks[carId] = null); });
  }
  async function fetchAll(first) {
    const order = [first, ...G.cars.map((c) => c.id).filter((c) => c !== first)];
    for (const c of order) { const u = await fetchAtlas(c); const m = await fetchMask(c); if (cfg) { cfg.preload(u); if (m) cfg.preload(m); } }
  }
  window.__gmProgress = () => ({ ...progress });
  window.__gmEngine = () => cfg;
  fetchAll('sierra');   // all three vehicles download while the lead-in plays

  let cfg = null;
  const st = { car: 'sierra', color: 0, mod: 'stock', env: 'lake' };
  function ensureCfg() {
    if (!cfg) { cfg = new PaintPlayer($('cfgCanvas'), { focusY: 0.46, grid: G.grid || [6, 2] }); Object.values(blobs).forEach((u) => cfg.preload(u)); Object.values(masks).forEach((u) => u && cfg.preload(u)); }
    return cfg;
  }
  async function apply(animate = true, mode = 'car') {
    const car = carById(st.car), c = car.colors[st.color], src = await fetchAtlas(st.car), mask = await fetchMask(st.car);
    ensureCfg().show(src, G.cell(st.car, st.env, st.mod), c.hex, { spec: c.spec ?? 1, animate, mode, mask });
    $('colName').textContent = c.name;
  }
  function renderCars() {
    $('cars').innerHTML = '';
    G.cars.forEach((c) => {
      const b = document.createElement('button'); b.className = 'car' + (c.id === st.car ? ' on' : ''); b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', c.id === st.car); b.setAttribute('aria-label', c.name); b.style.backgroundImage = `url(${c.thumb})`;
      b.onclick = () => { if (st.car === c.id) return; st.car = c.id; st.color = 0; st.mod = 'stock'; renderAll(); apply(); };
      $('cars').appendChild(b);
    });
    const car = carById(st.car), app = G.appFor(st.car);
    $('carName').textContent = `${car.year} ${car.name}`;
    $('appName').textContent = app.name;
    $('appIc').style.backgroundImage = `url(${car.logo})`;
    $('install').href = storeUrl(st.car);
  }
  function renderColors() {
    const car = carById(st.car); $('swatches').innerHTML = '';
    car.colors.forEach((c, i) => {
      const b = document.createElement('button'); b.className = 'dot' + (i === st.color ? ' on' : '');
      b.style.background = c.spec !== undefined && c.spec < 1 ? c.hex : `radial-gradient(circle at 35% 30%, #ffffff55, transparent 45%), ${c.hex}`;
      b.setAttribute('aria-label', c.name); b.title = c.name;
      b.onclick = () => { if (st.color === i) return; st.color = i; renderColors(); apply(); };
      $('swatches').appendChild(b);
    });
  }
  function renderMods() {
    const car = carById(st.car); $('mods').innerHTML = '';
    car.mods.forEach((m) => {
      const b = document.createElement('button'); b.className = 'chip' + (m.id === st.mod ? ' on' : ''); b.textContent = m.name;
      b.onclick = () => { if (st.mod === m.id) return; st.mod = m.id; renderMods(); apply(); };
      $('mods').appendChild(b);
    });
  }
  function renderEnvs() {
    $('envs').innerHTML = '';
    G.envs.forEach((e) => {
      const b = document.createElement('button'); b.className = 'env env-' + e.id + (e.id === st.env ? ' on' : '');
      b.style.backgroundImage = `url(${e.thumb})`; b.setAttribute('aria-label', e.name); b.title = e.name;
      b.onclick = () => { if (st.env === e.id) return; st.env = e.id; renderEnvs(); apply(true, 'road'); };
      $('envs').appendChild(b);
    });
  }
  function renderAll() { renderCars(); renderColors(); renderMods(); renderEnvs(); }

  let openSeq = 0, prevOverlay = 0;
  async function openPlayable(b, fromVideo) {
    const seq = ++openSeq;
    const car = carById(b.car) ? b.car : 'sierra';
    st.car = car; st.env = b.env || 'lake'; st.mod = carById(car).mods.some((m) => m.id === b.mod) ? b.mod : 'stock';
    st.color = Math.max(0, carById(car).colors.findIndex((c) => c.hex.toLowerCase() === (b.col || '').toLowerCase()));
    prevOverlay = overlay; overlay = 2; syncVideos(); pushNav('playable');
    $('xf').hidden = true; $('xfScrim').hidden = true; $('xf').setAttribute('aria-expanded', false);
    $('plLoad').hidden = false;
    const bar = $('plBar'); let shown = 0; bar.style.width = '0%';
    const prog = setInterval(() => { shown = Math.max(shown, Math.min(96, (progress[st.car] || 0) * 96)); bar.style.width = shown + '%'; $('plPct').textContent = `Loading, ${Math.round(shown)}% complete`; }, 80);
    renderAll(); $('pl').hidden = false; $('pl').classList.add('behind');
    try {
      ensureCfg(); await fetchAtlas(st.car); await apply(false);
      await new Promise((r) => { const v = cfg.preload(blobs[st.car]); if (v.readyState >= 3) r(); else v.addEventListener('canplay', r, { once: true }); });
    } catch (e) { console.error('[ig-playable] configurator failed to start', e); }
    clearInterval(prog);
    if (seq !== openSeq || $('plLoad').hidden) return;   // closed while loading
    bar.style.width = '100%'; $('plPct').textContent = 'Loading, 100% complete';
    setTimeout(() => { if (seq !== openSeq) return; $('plLoad').hidden = true; $('pl').classList.remove('behind'); cfg.play(); }, 200);
  }
  function closePlayable(fromPop) {
    if ($('pl').hidden && $('plLoad').hidden) return;
    if (!fromPop && history.state?.ig === 'playable') return history.back();
    openSeq++; $('pl').hidden = true; $('plLoad').hidden = true; if (cfg) cfg.pause(); $('xf').hidden = false;
    overlay = prevOverlay; syncVideos();
  }
  $('plX').onclick = () => closePlayable(); $('plLoadX').onclick = () => closePlayable();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!$('pl').hidden || !$('plLoad').hidden) closePlayable(); else closeStory(); } });

  /* ---------- Explore Flicks: floating, draggable ---------- */
  (function () {
    const btn = $('xf'), scrim = $('xfScrim'), menu = $('xfMenu'), app = $('app');
    const desk = matchMedia('(min-width: 768px)');
    let pos = null, drag = null, moved = false;
    const box = () => desk.matches ? { left: 0, top: 0, width: innerWidth, height: innerHeight } : app.getBoundingClientRect();
    const clamp = (x, y) => { const r = box(); return { x: Math.min(Math.max(8, x), r.width - btn.offsetWidth - 8), y: Math.min(Math.max(8, y), r.height - btn.offsetHeight - 8) }; };
    const set = (p) => { pos = p; btn.style.left = p.x + 'px'; btn.style.top = p.y + 'px'; btn.style.bottom = 'auto'; };
    // Default spot: outside the phone on desktop; on phones, where it covers the least in each view (until dragged).
    function place() {
      btn.classList.toggle('out', desk.matches); scrim.classList.toggle('out', desk.matches);
      if (moved && pos) return set(clamp(pos.x, pos.y));
      const r = box();
      if (desk.matches) { const ph = $('phone').getBoundingClientRect(); return set(clamp(ph.right + 28, ph.top + 64)); }
      const w = btn.offsetWidth || 150;
      if (!$('story').hidden) return set(clamp(12, r.height - 16 - 40 - 12 - 34));
      if (tab === 'reels') return set(clamp((r.width - w) / 2, 8));
      const wm = document.querySelector('.wordmark').getBoundingClientRect();   // home: in the header row, next to the wordmark
      set(clamp(wm.right - r.left + 12, 8));
    }
    window.__placeXf = place;
    place(); addEventListener('resize', place); desk.addEventListener('change', () => { moved = false; place(); });
    const open = (o) => {
      btn.setAttribute('aria-expanded', o); scrim.hidden = !o; if (!o) return;
      const r = box(), below = pos.y < r.height / 2;
      menu.style.left = Math.min(Math.max(8, pos.x), r.width - 188 - 8) + 'px';
      if (below) { menu.style.top = pos.y + 34 + 6 + 'px'; menu.style.bottom = 'auto'; } else { menu.style.bottom = (r.height - pos.y + 6) + 'px'; menu.style.top = 'auto'; }
    };
    btn.addEventListener('pointerdown', (e) => { btn.setPointerCapture(e.pointerId); drag = { dx: e.clientX - pos.x, dy: e.clientY - pos.y, sx: e.clientX, sy: e.clientY, moved: false }; });
    btn.addEventListener('pointermove', (e) => { if (!drag) return; if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return; drag.moved = moved = true; set(clamp(e.clientX - drag.dx, e.clientY - drag.dy)); });
    btn.addEventListener('pointerup', () => { const d = drag; drag = null; if (d && !d.moved) open(scrim.hidden); });
    btn.addEventListener('pointercancel', () => { drag = null; });
    scrim.addEventListener('click', (e) => { if (e.target === scrim) open(false); });
    menu.querySelectorAll('[data-place]').forEach((m) => m.onclick = () => { open(false); go(m.dataset.place); });
  })();
  function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1900); }
  function go(place) {
    closePlayable(true); closeStory(true);
    if (place === 'stories') { setTab('home'); openStory(AD_STORY); return; }
    if (place === 'feed') { setTab('home'); const el = document.querySelector('[data-place="feed"]'); $('home').scrollTo({ top: el.offsetTop - 50, behavior: 'smooth' }); flash(el); return; }
    if (place === 'reels') { setTab('reels'); const el = document.querySelector('[data-place="reels"]'); $('reelsList').scrollTo({ top: el.offsetTop }); flash(el); }
  }
})();
