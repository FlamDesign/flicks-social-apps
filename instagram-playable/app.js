/* Instagram with playable ads in the three placements Meta lists for them: Feed, Stories and Reels. Each shows a lead-in
   video with Meta's "Tap to try" prompt and an Install now CTA; a tap opens the playable full screen.
   Two brands: Zara (Feed, Reels and a story), whose playable is the Zara Tops Flick (flam-links/zara-tops, same site,
   mounted unchanged in a frame through its own Hub.mount), and GM (a story and a reel), whose playable is the GM configurator
   (data, renderer and clips shared with ../gm/). Playable ads run only under Meta's app promotion objective, so Install
   now opens each brand's app in the App Store or Google Play. Messages, Search and Profile are plain Instagram screens. */
(function () {
  const $ = (id) => document.getElementById(id);
  const ZT = new URL('../../flam-links/zara-tops/', location.href).href;   // the hosted Flick (FlamDesign/flam-links)
  const isAndroid = /Android/i.test(navigator.userAgent);
  const STORE = isAndroid ? 'https://play.google.com/store/apps/details?id=com.inditex.zara' : 'https://apps.apple.com/us/app/zara/id547951480';
  $('install').href = STORE;
  const G = window.GM;
  const carById = (id) => G.cars.find((c) => c.id === id);
  const gmStore = (carId) => { const a = G.appFor(carId); return isAndroid ? a.android : a.ios; };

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
    { u: 'jordan.lee', av: AV(33), img: U('photo-1506744038136-46273834b3fb'), t: '2h' },
    { u: 'emma.r', av: AV(45), img: U('photo-1494790108377-be9c29b29330'), t: '4h' },
    { u: 'chris.walker', av: AV(53), img: U('photo-1533105079780-92b9be482077'), t: '5h' },
    { u: 'noah.b', av: AV(59), img: U('photo-1534438327276-14e5300c3a48'), t: '6h' },
    { u: 'ava.chen', av: AV(25), img: U('photo-1514525253161-7a46d19cd819'), t: '9h' },
    { u: 'sofia.m', av: AV(32), img: U('photo-1507525428034-b723cf961d3e'), t: '11h' },
  ];
  const ME = { u: 'jamie.parker', name: 'Jamie Parker', av: AV(12) };
  // The brand stories sit at the front of the tray, then people's stories.
  const STORY_SEQ = [{ ad: 'zara' }, { ad: 'gm' }, ...FRIENDS];
  const AD_STORY = 0;

  const POSTS = [
    { ad: true },
    { u: 'chris.walker', av: AV(53), loc: 'Malibu, CA', photos: [U('photo-1533105079780-92b9be482077'), U('photo-1507525428034-b723cf961d3e')], cap: "couldn't have asked for a better beach weekend ☀️ already planning the next road trip", likes: 482, comments: 37, t: '2 hours ago', by: 'emma.r' },
    { u: 'the.daily.grind', av: U('photo-1554118811-1e0d58224f24', 150), loc: 'The Daily Grind Cafe · Brooklyn, NY', video: MX(1737), poster: U('photo-1554118811-1e0d58224f24'), cap: 'brunch is served 🥞 new seasonal menu drops this weekend', likes: 2310, comments: 96, t: '4 hours ago', by: 'mia_eats' },
    { u: 'maya.okafor', av: '../gm/media/feed_maya_av.jpg', loc: 'Lake Tahoe', photos: ['../gm/media/feed_maya.jpg'], cap: 'Finally did the drive up to the lake before the first snow. Worth every switchback.', likes: 214, comments: 31, t: '6 hours ago', by: 'jordan.lee' },
    { u: 'noah.b', av: AV(59), loc: 'Iron Temple Gym · Austin, TX', photos: [U('photo-1534438327276-14e5300c3a48')], cap: "leg day doesn't skip itself 🦵 6am crew where you at", likes: 1022, comments: 58, t: '7 hours ago', by: 'jordan.lee' },
    { u: 'emma.r', av: AV(45), photos: [U('photo-1494790108377-be9c29b29330'), U('photo-1438761681033-6461ffad8d80'), U('photo-1534528741775-53994a69daeb')], cap: 'photo dump from the weekend 📸', likes: 356, comments: 22, t: '10 hours ago', by: 'alex.morgan' },
  ];
  const REELS = [
    { ad: 'zara' },
    { ad: 'gm' },
    { u: 'wanderlust.films', av: AV(5), video: MX(15169), cap: 'this place is unreal 🌊', likes: 210400, comments: 1840, audio: 'Original audio' },
    { u: 'biscuit.the.corgi', av: U('photo-1543466835-00a7907e9de1', 150), video: MX(1476), cap: 'zoomies at 7am are a lifestyle 🐶💨', likes: 30244, comments: 640, audio: 'biscuit.the.corgi · Original audio' },
  ];
  const AD = { likes: 24700, comments: 386, caption: 'Tops, straight off the runway. Twelve looks, one walk.' };
  // per-brand details for the sponsored reels
  const REEL_AD = {
    zara: { user: 'zara', av: 'av-zara', sq: "background:#fff url('media/zara_b.png') center/86% no-repeat", likes: AD.likes, comments: AD.comments, caption: AD.caption },
    gm: { user: 'generalmotors', av: 'av-gm', sq: "background:#fff url('../gm/media/logo_gm.svg') center/66% no-repeat", likes: 18400, comments: 512, caption: 'Three icons. Every colour, every build, every road. Make yours right here.' },
  };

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

  /* ---------- lead-ins ---------- */
  // Zara: the Flick's own Tops film (m/home/m.json "ad"): the first seven looks, one every 2 s.
  const LOOK_S = 2, LEAD_LOOKS = 7;
  const lookAt = (t) => Math.min(LEAD_LOOKS - 1, Math.max(0, Math.floor(t / LOOK_S)));
  const tops = fetch(ZT + 'm/home/m.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('m.json ' + r.status); return r.json(); });
  const leadSrc = tops.then((m) => ZT + 'm/home/' + m.ad);
  leadSrc.catch((e) => console.error('[ig-playable] the Zara lead-in film did not load', e));
  // GM: the configurator's own film at 9:16 (media/gm_story.mp4, same beats as ../gm/media/hook.json).
  let beats = [];
  fetch('../gm/media/hook.json').then((r) => r.json()).then((j) => { beats = j; }).catch((e) => console.error('[ig-playable] no GM beat schedule', e));
  // a change counts once the film's sweep (0.72 s) is half way across, so the caption and a tap match what is on screen
  const beatAt = (t) => { let b = beats[0]; for (const x of beats) if (x.t <= t - 0.36) b = x; return b || { car: 'sierra', env: 'lake', mod: 'stock', col: '', label: 'Sierra 1500' }; };
  const leads = [];
  function follow(L) {
    if (L.brand !== 'gm') return;
    const b = beatAt(L.video.currentTime);
    if (b.label !== L.label) { L.label = b.label; if (L.kicker) L.kicker.textContent = b.label; }
    if (b.car !== L.car) { L.car = b.car; L.ctas.forEach((a) => { a.href = gmStore(b.car); }); }
  }
  (function tick() { leads.forEach(follow); requestAnimationFrame(tick); })();
  function leadIn(brand = 'zara', top = 0) {
    const wrap = document.createElement('div'); wrap.className = 'lead'; wrap.setAttribute('role', 'button'); wrap.setAttribute('aria-label', 'Tap to try');
    wrap.innerHTML = `<video preload="auto" muted loop playsinline></video>` +
      (brand === 'gm' ? `<div class="lead-copy" style="top:${top}px"><b>Configure your car.</b><small>Sierra 1500</small></div>` : '') +
      `<span class="try">${IC.hand}Tap to try</span>`;
    const v = wrap.querySelector('video'); watch(v);
    const L = { brand, video: v, ctas: [], kicker: wrap.querySelector('.lead-copy small'), label: '', car: '' }; leads.push(L);
    if (brand === 'gm') { v.src = 'media/gm_story.mp4'; v.addEventListener('timeupdate', () => follow(L)); }
    else leadSrc.then((u) => { v.src = u; syncVideos(); });
    wrap.addEventListener('click', () => brand === 'gm' ? openPlayable('gm', beatAt(v.currentTime)) : openPlayable('zara', lookAt(v.currentTime)));
    return { el: wrap, L };
  }
  function ctaBar(L) {
    const a = document.createElement('a'); a.className = 'cta-bar'; a.target = '_blank'; a.rel = 'noopener'; a.href = L.brand === 'gm' ? gmStore('sierra') : STORE;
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
    el.innerHTML = `<div class="post-h"><span class="av av-32 av-zara"></span><div class="who"><b>zara${VERIFIED}</b><small>Sponsored</small></div><button class="dots3" aria-label="More">${IC.more}</button></div>`;
    const media = document.createElement('div'); media.className = 'media';
    const { el: lead, L } = leadIn();
    media.appendChild(lead); el.appendChild(media);
    el.appendChild(ctaBar(L));
    el.appendChild(actions(el, AD.comments));
    el.appendChild(caption(el, { user: 'zara', text: AD.caption, likes: AD.likes, comments: AD.comments, time: 'Sponsored' }));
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
    `<button class="bub" data-story="0"><span class="ring"><i class="i-zara"></i></span><span>zara</span></button>` +
    `<button class="bub" data-story="1"><span class="ring"><i class="i-gm"></i></span><span>generalmotors</span></button>` +
    FRIENDS.map((f) => `<button class="bub" data-story="${STORY_SEQ.indexOf(f)}"><span class="ring"><i style="background-image:url('${f.av}')"></i></span><span>${f.u}</span></button>`).join('');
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
      storyLead = leadIn(s.ad, 70);
      media.appendChild(storyLead.el);
      $('storyAv').className = 'av av-32 ' + (s.ad === 'gm' ? 'av-gm' : 'av-zara'); $('storyAv').style.backgroundImage = '';
      $('storyName').innerHTML = `${s.ad === 'gm' ? 'generalmotors' : 'zara'}${VERIFIED}`; $('storySub').textContent = 'Sponsored';
      if (s.ad === 'gm') gmWarm();
      const pill = ctaBar(storyLead.L); pill.className = 'pill'; pill.innerHTML = 'Install now';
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
    if (storyAt >= 0 && !$('story').hidden && overlay === 1 && !storyBusy()) {
      const s = STORY_SEQ[storyAt], bar = $('storyBars').querySelector('i');
      if (s.ad) { const v = storyLead?.L.video; if (bar && v && v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; }
      else { const p = (now - storyT0) / STORY_MS; if (bar) bar.style.width = Math.min(100, p * 100) + '%'; if (p >= 1) turn(1); }
    } else storyT0 += now - clockLast;   // paused (playable open on top): the story timer waits
    clockLast = now;
    requestAnimationFrame(storyClock);
  })();
  function dropStoryLead() { if (!storyLead) return; const k = leads.indexOf(storyLead.L); if (k >= 0) leads.splice(k, 1); seen.delete(storyLead.L.video); io.unobserve(storyLead.L.video); storyLead.L.video.pause(); storyLead = null; }
  function openStory(i) { storyAt = i; $('story').hidden = false; overlay = 1; pushNav('story'); cube(0, false); renderStory(); window.__placeXf && window.__placeXf(); }
  function stepStory(d) { const n = storyAt + d; if (n < 0) { storyT0 = performance.now(); return; } if (n >= STORY_SEQ.length) return closeStory(); storyAt = n; renderStory(); }
  function closeStory(fromPop) { if ($('story').hidden) return; if (!fromPop && history.state?.ig === 'story') return history.back(); $('story').hidden = true; storyAt = -1; overlay = 0; dropStoryLead(); $('storyMedia').innerHTML = ''; document.querySelector('.story-tap')?.remove(); cube(0, false); sheet(0, false, false); syncVideos(); window.__placeXf && window.__placeXf(); }

  /* Moving between stories, ported from the earlier Instagram demo (source/instagram, Stories.tsx):
     drag sideways and the story turns like a cube onto the next or previous account (perspective 1200, 260 ms ease-out,
     a turn completes past 22% of the width, a pull past the first story only gives a little); pull down past 110 px and the
     story shrinks back to the feed. A tap on the edges or the story running out turns the same cube. */
  const STILL = { zara: 'media/story_zara.jpg', gm: 'media/story_gm.jpg' };
  let gx = 0, gy = 0, gAnim = false, gLeaving = false, gNb = -1;
  const storyW = () => $('story').offsetWidth || 390, storyH = () => $('story').offsetHeight || 844;
  function nbFace(i) {
    const s = STORY_SEQ[i], el = document.createElement('div'); el.className = 'story-nb'; el.id = 'storyNb';
    const ad = s.ad, name = ad ? (ad === 'gm' ? 'generalmotors' : 'zara') + VERIFIED : `${s.u}<em>${s.t}</em>`;
    el.innerHTML = `<img src="${ad ? STILL[ad] : s.img}" alt="">` +
      (ad === 'gm' ? `<div class="lead-copy" style="top:70px"><b>Configure your car.</b><small>${beatAt(0).label}</small></div>` : '') +
      `<div class="story-bars"><span><i></i></span></div><div class="story-h"><span class="av av-32 ${ad ? (ad === 'gm' ? 'av-gm' : 'av-zara') : ''}" style="${ad ? '' : `background-image:url('${s.av}')`}"></span>` +
      `<div class="story-who"><b>${name}</b>${ad ? '<small>Sponsored</small>' : ''}</div></div>` +
      (ad ? '<div class="story-f"><span class="pill">Install now</span></div>' : `<div class="story-f"><span class="msg">Send message</span>${IC.heart}${IC.share}</div>`);
    return el;
  }
  function cube(dx, anim) {
    gx = dx;
    const W = storyW(), a = dx / W * 90, tr = anim ? 'transform 260ms ease-out' : 'none';
    const face = $('storyFace');
    face.style.transition = tr;
    face.style.transformOrigin = dx < 0 ? '100% 50%' : '0% 50%';
    face.style.transform = dx ? `translateX(${dx}px) rotateY(${a}deg)` : '';
    const want = dx < 0 ? storyAt + 1 : dx > 0 ? storyAt - 1 : -1;
    const ok = want >= 0 && want < STORY_SEQ.length;
    if (!ok || want !== gNb) { $('storyNb')?.remove(); gNb = -1; }
    if (!ok) return;
    if (gNb !== want) { $('storySheet').insertBefore(nbFace(want), face); gNb = want; }
    const nb = $('storyNb');
    nb.style.transition = tr;
    nb.style.transformOrigin = dx < 0 ? '0% 50%' : '100% 50%';
    nb.style.transform = `translateX(${dx < 0 ? W + dx : dx - W}px) rotateY(${dx < 0 ? a + 90 : a - 90}deg)`;
  }
  function sheet(dy, anim, leaving) {
    gy = dy; gLeaving = leaving;
    const H = storyH(), pull = leaving ? 1 : Math.min(1, dy / H), t = anim ? 'transform 220ms ease-out, opacity 220ms ease-out' : 'none';
    const sh = $('storySheet'), bd = $('storyBd');
    sh.style.transition = t; bd.style.transition = anim ? 'opacity 220ms ease-out' : 'none';
    sh.style.borderRadius = dy || leaving ? '18px' : '';
    sh.style.opacity = leaving ? 0 : '';
    sh.style.transform = leaving ? `translateY(${H * 0.6}px) scale(0.5)` : dy ? `translateY(${dy}px) scale(${1 - pull * 0.35})` : '';
    bd.style.opacity = leaving ? 0 : 1 - Math.min(1, pull * 1.6);
  }
  const quick = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // turn to the next (dir 1) or previous (dir -1) account, finishing from wherever a drag left the cube
  function turn(dir) {
    const n = storyAt + dir;
    if (n < 0) { storyT0 = performance.now(); return cube(0, gx !== 0) ; }
    if (n >= STORY_SEQ.length || quick()) { cube(0, false); return stepStory(dir); }
    gAnim = true;
    if (!gx) { cube(-dir, false); void $('storyFace').offsetWidth; }   // put the neighbour in place before it turns
    cube(-dir * storyW(), true);
    setTimeout(() => { gAnim = false; cube(0, false); stepStory(dir); }, 260);
  }
  $('storyPrev').onclick = () => { if (!gAnim) turn(-1); };
  $('storyNext').onclick = () => { if (!gAnim) turn(1); };
  $('storyX').onclick = () => closeStory();
  (function () {
    const st = $('story'); let d = null, swallow = false;
    st.addEventListener('pointerdown', (e) => { if (gAnim || e.target.closest('.story-x, .pill')) return; d = { x: e.clientX, y: e.clientY, moved: false, axis: null, id: e.pointerId }; });
    st.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      const m = e.clientX - d.x, v = e.clientY - d.y;
      if (!d.moved && Math.abs(m) < 8 && Math.abs(v) < 8) return;
      if (!d.moved) {
        if (Math.abs(v) > Math.abs(m) && v < 0) { d = null; return; }   // an upward drag is not a gesture here
        d.moved = true; d.axis = Math.abs(v) > Math.abs(m) ? 'y' : 'x'; st.setPointerCapture(e.pointerId); st.classList.add('dragging');
      }
      if (d.axis === 'y') sheet(Math.max(0, v), false, false); else cube(storyAt === 0 && m > 0 ? m * 0.25 : m, false);
    });
    const release = () => {
      const g = d; d = null; st.classList.remove('dragging');
      if (!g?.moved) return;
      swallow = true; setTimeout(() => { swallow = false; }, 50);
      if (g.axis === 'y') {
        if (gy > 110) { sheet(gy, true, true); setTimeout(() => closeStory(), quick() ? 0 : 220); return; }
        sheet(0, true, false); return;
      }
      const dir = gx < 0 ? 1 : -1;
      if (Math.abs(gx) > storyW() * 0.22 && (dir === 1 || storyAt > 0)) turn(dir);
      else { gAnim = true; cube(0, true); setTimeout(() => { gAnim = false; cube(0, false); }, 260); }
    };
    st.addEventListener('pointerup', release); st.addEventListener('pointercancel', release);
    st.addEventListener('click', (e) => { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
  })();
  const storyBusy = () => gAnim || gx !== 0 || gy !== 0 || gLeaving;

  /* ---------- reels ---------- */
  function reelItem(r) {
    const el = document.createElement('div'); el.className = 'reel';
    let L = null;
    const ad = r.ad ? REEL_AD[r.ad] : null;
    if (ad) {
      if (r.ad === 'zara') el.dataset.place = 'reels';
      const li = leadIn(r.ad, 56); L = li.L; el.appendChild(li.el);
    } else { const v = document.createElement('video'); v.src = r.video; v.preload = 'metadata'; watch(v); el.appendChild(v); }
    const likes = ad ? ad.likes : r.likes, comments = ad ? ad.comments : r.comments;
    el.insertAdjacentHTML('beforeend', `<div class="shade"></div>
      <div class="rail"><button class="lk" aria-label="Like">${IC.heart}<span>${fmt(likes)}</span></button><button aria-label="Comment">${IC.comment}<span>${fmt(comments)}</span></button><button aria-label="Share">${IC.share.replace('style="width:22px;height:22px"', '')}<span>${fmt(Math.round(likes / 40))}</span></button><button aria-label="More">${IC.more.replace('style="width:20px;height:20px"', '')}</button>
        <span class="sq" style="${ad ? ad.sq : `background-image:url('${r.av}')`}"></span></div>
      <div class="rcap"><div class="u"><span class="av av-32 ${ad ? ad.av : ''}" style="${ad ? '' : `background-image:url('${r.av}')`}"></span><span style="display:flex;align-items:center;gap:4px">${ad ? ad.user + VERIFIED : r.u}</span><button class="follow">Follow</button></div>
        <div class="c">${ad ? ad.caption : r.cap}</div>${r.ad ? '<div class="s">Sponsored</div>' : `<div class="a">♫ ${r.audio}</div>`}</div>`);
    if (r.ad) el.querySelector('.rcap').appendChild(ctaBar(L));
    const fb = el.querySelector('.follow'); fb.onclick = (e) => { e.stopPropagation(); const on = fb.textContent === 'Follow'; fb.textContent = on ? 'Following' : 'Follow'; };
    const lk = el.querySelector('.lk'); lk.onclick = (e) => { e.stopPropagation(); const s = lk.querySelector('svg'); s.classList.toggle('liked'); s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); lk.querySelector('span').textContent = fmt(likes + (s.classList.contains('liked') ? 1 : 0)); };
    return el;
  }
  REELS.forEach((r) => $('reelsList').appendChild(reelItem(r)));

  /* ---------- Search / Explore (invented accounts; photos from Unsplash) ---------- */
  const SVG_REEL = '<svg class="badge" viewBox="0 0 24 24"><path d="M2 7h20M8.5 2l2.5 5M14.5 2l2.5 5"/><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="#fff" stroke-width="2"/><path d="M9.5 10.5v6l5.2-3Z"/></svg>';
  const SVG_MULTI = '<svg class="badge" viewBox="0 0 24 24"><path d="M7 2h11a4 4 0 0 1 4 4v11h-2V6a2 2 0 0 0-2-2H7Z"/><rect x="2" y="7" width="15" height="15" rx="3"/></svg>';
  const EXPLORE = [
    { img: 'photo-1507525428034-b723cf961d3e', reel: 2, tall: true, q: 'beach' },
    { img: 'photo-1495474472287-4d71bcdd2085', u: 'morning.brew', av: AV(14), cap: 'pour-over sunday ☕', likes: 1840, q: 'coffee' },
    { img: 'photo-1506744038136-46273834b3fb', u: 'trailsandtides', av: AV(15), cap: 'first light at the lake', likes: 12900, q: 'travel lake mountains' },
    { img: 'photo-1517248135467-4c7edcad34c4', u: 'citytables', av: AV(16), cap: 'new spot alert: dinner with a view', likes: 3420, multi: true, q: 'restaurants food' },
    { img: 'photo-1534528741775-53994a69daeb', u: 'studio.lumen', av: AV(20), cap: 'portrait session, natural light only', likes: 8710, q: 'portrait photography' },
    { img: 'photo-1543466835-00a7907e9de1', reel: 3, tall: true, q: 'dogs corgi' },
    { img: 'photo-1517694712202-14dd9538aa97', u: 'deskdiaries', av: AV(22), cap: 'late night build 💻', likes: 2210, q: 'tech setup' },
    { img: 'photo-1533105079780-92b9be482077', u: 'santorini.daily', av: AV(23), cap: 'blue hour in Oia', likes: 40200, multi: true, q: 'travel greece' },
    { img: 'photo-1554118811-1e0d58224f24', u: 'the.daily.grind', av: U('photo-1554118811-1e0d58224f24', 150), cap: 'brunch is served 🥞', likes: 2310, q: 'cafe brunch' },
    { img: 'photo-1534438327276-14e5300c3a48', u: 'liftclub', av: AV(26), cap: 'consistency > intensity', likes: 5120, q: 'fitness gym' },
    { img: 'photo-1514525253161-7a46d19cd819', u: 'livewire.shows', av: AV(27), cap: 'that encore though 🎶', likes: 22800, q: 'concert music' },
    { img: 'photo-1460353581641-37baddab0fa2', u: 'everyday.edit', av: AV(28), cap: 'the details', likes: 990, q: 'style' },
    { img: 'photo-1438761681033-6461ffad8d80', u: 'golden.hour.co', av: AV(29), cap: 'chasing the last bit of sun', likes: 6630, q: 'portrait sunset' },
    { img: 'photo-1494790108377-be9c29b29330', u: 'faces.of.sf', av: AV(30), cap: 'meet Lena, who runs the corner bookshop', likes: 3080, q: 'people san francisco' },
    { img: 'photo-1501785888041-af3ef285b470', u: 'trailsandtides', av: AV(15), cap: 'worth the 5am alarm', likes: 15400, q: 'travel lake hiking' },
  ];
  function renderExplore(filter = '') {
    const box = $('search');
    if (!box.firstChild) {
      box.innerHTML = `<div class="search-bar"><label><svg class="ic" viewBox="0 0 24 24"><path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z"/><line x1="16.511" x2="22" y1="16.511" y2="22"/></svg><input id="exploreQ" placeholder="Search" aria-label="Search"></label></div><div class="grid" id="exploreGrid"></div>`;
      $('exploreQ').addEventListener('input', (e) => renderExplore(e.target.value));
    }
    const q = filter.trim().toLowerCase();
    const items = EXPLORE.filter((t) => !q || (t.q + ' ' + (t.u || '')).includes(q));
    $('exploreGrid').innerHTML = '';
    $('search').querySelector('.no-hits')?.remove();
    if (!items.length) { $('search').insertAdjacentHTML('beforeend', `<div class="no-hits">No results for "${q.replace(/[<>&"]/g, '')}"</div>`); return; }
    items.forEach((t) => {
      const b = document.createElement('button'); b.className = 'tile' + (t.tall && !q ? ' tall' : '');
      b.style.backgroundImage = `url('${U(t.img, 600)}')`; b.innerHTML = t.reel ? SVG_REEL : t.multi ? SVG_MULTI : '';
      b.setAttribute('aria-label', t.reel ? 'Reel' : 'Post by ' + t.u);
      b.onclick = () => t.reel ? openReel(t.reel) : openPost({ u: t.u, av: t.av, photos: [U(t.img)], cap: t.cap, likes: t.likes, comments: Math.round(t.likes / 45), t: '1 day ago' }, 'Explore');
      $('exploreGrid').appendChild(b);
    });
  }
  function openReel(i) { setTab('reels'); const el = $('reelsList').children[i]; if (el) $('reelsList').scrollTo({ top: el.offsetTop }); }

  /* ---------- a single post (from Explore or the profile grid) ---------- */
  function openPost(p, title) {
    $('postTitle').textContent = title; $('postBody').innerHTML = ''; $('postBody').appendChild(organicPost(p)); $('postBody').scrollTop = 0;
    $('postView').hidden = false; pushNav('post');
  }
  function closePost(fromPop) { if ($('postView').hidden) return; if (!fromPop && history.state?.ig === 'post') return history.back(); $('postView').hidden = true; $('postBody').innerHTML = ''; syncVideos(); }
  $('postBack').onclick = () => closePost();

  /* ---------- Messages ---------- */
  const THREADS = [
    { f: 1, last: "omg yes let's do it 😂", t: '2m', unread: true, seen: 'Active now', msgs: [['them', 'are we still on for saturday?'], ['me', 'yes! brunch at 11?'], ['them', "omg yes let's do it 😂"]] },
    { f: 0, last: 'Sent a reel by wanderlust.films', t: '1h', unread: true, seen: 'Active 1h ago', msgs: [['them', 'this place is unreal'], ['them', 'we need to go next summer'], ['me', 'adding it to the list 🌊'], ['them', 'Sent a reel by wanderlust.films']] },
    { f: 2, last: "You: haha that's so true", t: '3h', seen: 'Active 3h ago', msgs: [['them', 'mondays should be illegal'], ['me', "haha that's so true"]] },
    { f: 4, last: 'Liked a message', t: '5h', seen: 'Active 5h ago', msgs: [['me', 'thanks for the playlist!! on repeat'], ['them', '❤️']] },
    { f: 3, last: 'see you at the gym tmrw 💪', t: '1d', seen: 'Active yesterday', msgs: [['me', '6am again?'], ['them', 'see you at the gym tmrw 💪']] },
    { f: 5, last: 'You: thank you!! ❤️', t: '2d', seen: 'Active 2d ago', msgs: [['them', 'happy birthday!! 🎂 hope it was the best day'], ['me', 'thank you!! ❤️']] },
  ];
  const NOTES = ['beach day ☀️', 'new playlist 🎧', 'coffee anyone?', 'so sleepy', 'road trip soon'];
  function renderInbox() {
    const box = $('messages'); if (box.firstChild) return;
    box.innerHTML = `<header class="inbox-h"><b>${ME.u}<svg class="ic ic-xs down" viewBox="0 0 24 24"><polyline points="9 6 15 12 9 18"/></svg></b>
      <svg class="ic" viewBox="0 0 24 24"><path d="M12.2 3.8H6a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h11.2a3 3 0 0 0 3-3v-6.2"/><path d="m10 14 .7-3.3L19.5 2l2.5 2.5-8.7 8.8Z"/></svg></header>
      <div class="search-bar"><label><svg class="ic" viewBox="0 0 24 24"><path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z"/><line x1="16.511" x2="22" y1="16.511" y2="22"/></svg><input placeholder="Search" aria-label="Search messages" id="inboxQ"></label></div>
      <div class="notes"><div class="note mine"><q>Note...</q><span class="av" style="background-image:url('${ME.av}')"></span><span>Your note</span></div>
        ${FRIENDS.slice(0, 5).map((f, i) => `<div class="note"><q>${NOTES[i]}</q><span class="av" style="background-image:url('${f.av}')"></span><span>${f.u}</span></div>`).join('')}</div>
      <div class="inbox-row">Messages <span>Requests</span></div><div id="threads"></div>`;
    const draw = (q = '') => {
      $('threads').innerHTML = '';
      THREADS.filter((th) => FRIENDS[th.f].u.includes(q.trim().toLowerCase())).forEach((th) => {
        const f = FRIENDS[th.f], b = document.createElement('button');
        b.className = 'thread' + (th.unread ? ' unread' : '');
        b.innerHTML = `<span class="av" style="background-image:url('${f.av}')"></span><span class="tx"><b>${f.u}</b><small>${th.last} · ${th.t}</small></span>${th.unread ? '<span class="dot-u"></span>' : ''}<svg class="ic" viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="4"/></svg>`;
        b.onclick = () => { th.unread = false; b.classList.remove('unread'); b.querySelector('.dot-u')?.remove(); openChat(th); };
        $('threads').appendChild(b);
      });
    };
    draw(); $('inboxQ').addEventListener('input', (e) => draw(e.target.value));
  }
  let chatTh = null;
  function bubble(who, text) { const d = document.createElement('div'); d.className = 'msg-b ' + (who === 'me' ? 'from-me' : 'from-them'); d.textContent = text; $('chatBody').appendChild(d); }
  function openChat(th) {
    chatTh = th; const f = FRIENDS[th.f];
    $('chatAv').style.backgroundImage = `url('${f.av}')`; $('chatName').textContent = f.u; $('chatSeen').textContent = th.seen;
    $('chatBody').innerHTML = `<div class="when">Today</div>`; th.msgs.forEach(([w, t]) => bubble(w, t));
    $('chat').hidden = false; pushNav('chat'); $('chatBody').scrollTop = 1e6;
  }
  function closeChat(fromPop) { if ($('chat').hidden) return; if (!fromPop && history.state?.ig === 'chat') return history.back(); $('chat').hidden = true; $('composerIn').value = ''; toggleSend(); }
  $('chatBack').onclick = () => closeChat();
  const toggleSend = () => { const has = !!$('composerIn').value.trim(); $('composerSend').hidden = !has; $('cmpIcons').hidden = has; };
  $('composerIn').addEventListener('input', toggleSend);
  $('composer').addEventListener('submit', (e) => {
    e.preventDefault(); const t = $('composerIn').value.trim(); if (!t || !chatTh) return;
    chatTh.msgs.push(['me', t]); bubble('me', t); $('composerIn').value = ''; toggleSend(); $('chatBody').scrollTop = 1e6;
  });

  /* ---------- Profile ---------- */
  const MY_POSTS = ['photo-1501785888041-af3ef285b470', 'photo-1495474472287-4d71bcdd2085', 'photo-1507525428034-b723cf961d3e', 'photo-1517248135467-4c7edcad34c4', 'photo-1506744038136-46273834b3fb', 'photo-1514525253161-7a46d19cd819', 'photo-1533105079780-92b9be482077', 'photo-1460353581641-37baddab0fa2', 'photo-1554118811-1e0d58224f24'];
  const MY_CAPS = ['made it to the top 🏔️', 'coffee first', 'salt water fixes everything', 'birthday dinner with the best people', 'lake days', 'still thinking about this show', 'blue everything', 'little things', 'brunch club'];
  function renderProfile() {
    const box = $('profile'); if (box.firstChild) return;
    box.innerHTML = `<header class="prof-h"><b><svg class="ic ic-xs" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>${ME.u}<svg class="ic ic-xs down" viewBox="0 0 24 24"><polyline points="9 6 15 12 9 18"/></svg></b>
      <span class="r"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg><svg class="ic" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></span></header>
      <div class="prof-top"><span class="av" style="background-image:url('${ME.av}')"></span>
        <div class="stats"><div><b>${MY_POSTS.length}</b><span>posts</span></div><div><b>612</b><span>followers</span></div><div><b>534</b><span>following</span></div></div></div>
      <div class="bio"><b>${ME.name}</b><br>SF · film photos, long walks, good coffee</div>
      <div class="prof-btns"><button>Edit profile</button><button>Share profile</button></div>
      <div class="highlights"><div class="hl"><i>+</i><span>New</span></div>
        <div class="hl"><i style="background-image:url('${U('photo-1533105079780-92b9be482077', 200)}')"></i><span>Greece</span></div>
        <div class="hl"><i style="background-image:url('${U('photo-1501785888041-af3ef285b470', 200)}')"></i><span>Hikes</span></div>
        <div class="hl"><i style="background-image:url('${U('photo-1514525253161-7a46d19cd819', 200)}')"></i><span>Shows</span></div></div>
      <div class="prof-tabs"><span class="on"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg></span>
        <span><svg class="ic" viewBox="0 0 24 24"><rect x="2.05" y="2.05" width="19.9" height="19.9" rx="5"/><line x1="2.05" x2="21.95" y1="7" y2="7"/><path d="M9.76 17.66V11.6l5.2 3Z"/></svg></span>
        <span><svg class="ic" viewBox="0 0 24 24"><path d="M10.2 18H4.8A1.8 1.8 0 0 1 3 16.2V4.8A1.8 1.8 0 0 1 4.8 3h14.4A1.8 1.8 0 0 1 21 4.8v11.4a1.8 1.8 0 0 1-1.8 1.8h-5.4L12 21Z"/><circle cx="12" cy="9" r="3"/></svg></span></div>
      <div class="grid" id="myGrid"></div>`;
    MY_POSTS.forEach((id, i) => {
      const b = document.createElement('button'); b.className = 'tile'; b.style.backgroundImage = `url('${U(id, 600)}')`; b.setAttribute('aria-label', 'Your post');
      b.onclick = () => openPost({ u: ME.u, av: ME.av, photos: [U(id)], cap: MY_CAPS[i], likes: 40 + i * 13, comments: 3 + i, t: `${i + 1} weeks ago` }, 'Posts');
      $('myGrid').appendChild(b);
    });
  }

  /* ---------- tabs + back button ---------- */
  let tab = 'home';
  function setTab(t) {
    tab = t;
    if (t === 'reels') gmWarm(); if (t === 'search') renderExplore(); if (t === 'messages') renderInbox(); if (t === 'profile') renderProfile();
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
    if (plOpen) closePlayable(true);
    else if (!$('story').hidden) closeStory(true);
    else if (!$('chat').hidden) closeChat(true);
    else if (!$('postView').hidden) closePost(true);
  });

  /* ---------- the playable: the Zara Tops Flick, full screen ---------- */
  // One frame for the page, based on the Flick's own folder so its relative files resolve there. It loads hub.js and
  // starts Hub.preload() when the page opens (Tops first), as the Flick's own reels page does; a tap mounts the hub on
  // the look the lead-in was showing, and closing unmounts it. The Flick's files are not copied or changed.
  const zf = $('zf');
  let zwin = null, hub = null, plOpen = false, plBrand = '', openSeq = 0, prevOverlay = 0;
  zf.srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="${ZT}">
<style>html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:#000}
/* Instagram supplies the close button and the CTA (Install now): the Flick's own back arrow, bag and ADD TO CART are hidden */
.hubroot #back,.hubroot #checkout,.hubroot #add{visibility:hidden!important}</style></head><body></body></html>`;
  const hubReady = new Promise((ok, no) => {
    zf.addEventListener('load', () => {
      zwin = zf.contentWindow; const d = zf.contentDocument, sc = d.createElement('script');
      sc.src = ZT + 'hub.js?v=' + Date.now();
      sc.onload = () => { try { zwin.Hub.preload().catch((e) => console.warn('[ig-playable] preload:', e)); } catch (e) {} ok(zwin.Hub); };
      sc.onerror = () => no(new Error('hub.js did not load from ' + ZT));
      d.head.appendChild(sc);
    }, { once: true });
  });
  hubReady.catch((e) => console.error('[ig-playable]', e));
  window.__zhub = () => hub;

  function fail(e) {
    console.error('[ig-playable] the ' + plBrand + ' playable did not start:', e);
    $('plBar').style.background = '#ff3040';
    $('plPct').textContent = 'This Flick could not load. Close it and try again.';
  }
  // Opens a brand's playable: the shared loading screen first, then the brand's own full-screen playable.
  function openPlayable(brand, arg) {
    if (plOpen) return;
    plOpen = true; plBrand = brand;
    if (brand === 'zara') { try { if (zwin && zwin.Hub) zwin.Hub.unlock(); } catch (e) {} }   // inside the tap, so its sound may start
    prevOverlay = overlay; overlay = 2; syncVideos(); pushNav('playable');
    $('xf').hidden = true; $('xfScrim').hidden = true; $('xf').setAttribute('aria-expanded', false);
    const bar = $('plBar'); bar.style.width = '0%'; bar.style.background = ''; $('plPct').textContent = 'Loading, 0% complete';
    $('plBadge').src = brand === 'gm' ? '../gm/media/logo_gm.svg' : 'media/zara_b.png';
    $('plName').textContent = brand === 'gm' ? 'generalmotors' : 'zara';
    $('plLoad').hidden = false;
    return brand === 'gm' ? openGm(arg) : openZara(arg);
  }
  async function openZara(look) {
    const seq = ++openSeq, bar = $('plBar');
    $('pl').classList.remove('behind');   // under the loading screen, but drawn (iOS will not play a hidden video)
    let m;
    try {
      const H = await hubReady; m = await tops;
      if (seq !== openSeq) return;
      hub = H.mount(zwin.document.body, { cat: 'tops', look, inset: true, deep: false, onBack: () => closePlayable() });
    } catch (e) { return fail(e); }
    // Progress: the files this look needs, as the frame has them (preloaded or fetched now), then its first frame on screen.
    const need = ['m/cats.json', 'm/home/m.json', 'm/home/' + m.a, 'm/home/' + m.g, 'm/home/' + m.b, 'm/home/' + m.looks[look].f].map((u) => ZT + u);
    const t0 = performance.now();
    await new Promise((done) => {
      (function poll() {
        if (seq !== openSeq) return done();
        let st = {}; try { st = hub.state(); } catch (e) {}
        const got = new Set(zwin.performance.getEntriesByType('resource').map((x) => x.name.split('?')[0]));
        const ready = st.look >= 0 && st.frame > 0;
        const pct = ready ? 100 : Math.round(need.filter((u) => got.has(u)).length / need.length * 95);
        bar.style.width = pct + '%'; $('plPct').textContent = `Loading, ${pct}% complete`;
        if (ready) return done();
        if (performance.now() - t0 > 20000) { fail(new Error('no picture after 20 s; hub state ' + JSON.stringify(st))); return done(); }
        setTimeout(poll, 100);
      })();
    });
    if (seq !== openSeq || !plOpen || $('plBar').style.background) return;
    setTimeout(() => { if (seq === openSeq) $('plLoad').hidden = true; }, 150);
  }
  function closePlayable(fromPop) {
    if (!plOpen) return;
    if (!fromPop && history.state?.ig === 'playable') return history.back();
    plOpen = false; openSeq++;
    try { if (hub) hub.unmount(); } catch (e) { console.warn('[ig-playable] unmount:', e); }
    hub = null;
    if (cfg) cfg.pause();
    $('pl').classList.add('behind'); $('plGm').hidden = true; $('plLoad').hidden = true; $('xf').hidden = false;
    overlay = prevOverlay; syncVideos();
  }
  $('plX').onclick = () => closePlayable(); $('plGmX').onclick = () => closePlayable(); $('plLoadX').onclick = () => closePlayable();

  /* ---------- the GM playable: the configurator (downloads, renderer and controls as in ../gm/app.js) ---------- */
  // Its clips download once the GM story or the Reels tab opens (gmWarm), so the configurator is ready by the time someone taps.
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
  let warmed = false;
  async function gmWarm(first = 'sierra') {
    if (warmed) return; warmed = true;
    const order = [first, ...G.cars.map((c) => c.id).filter((c) => c !== first)];
    for (const c of order) { const u = await fetchAtlas(c); const m = await fetchMask(c); if (cfg) { cfg.preload(u); if (m) cfg.preload(m); } }
  }
  window.__gmProgress = () => ({ ...progress });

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
      b.onclick = () => { if (st.car === c.id) return; st.car = c.id; st.color = 0; st.mod = 'stock'; renderGm(); apply(); };
      $('cars').appendChild(b);
    });
    const car = carById(st.car), app = G.appFor(st.car);
    $('carName').textContent = `${car.year} ${car.name}`;
    $('appName').textContent = app.name;
    $('appIc').style.backgroundImage = `url(${car.logo})`;
    $('gmInstall').href = gmStore(st.car);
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
  function renderGm() { renderCars(); renderColors(); renderMods(); renderEnvs(); }
  // Opens on the car, colour, package and road the story film was showing when tapped.
  async function openGm(b) {
    const seq = ++openSeq, bar = $('plBar');
    const car = carById(b.car) ? b.car : 'sierra';
    st.car = car; st.env = b.env || 'lake'; st.mod = carById(car).mods.some((m) => m.id === b.mod) ? b.mod : 'stock';
    st.color = Math.max(0, carById(car).colors.findIndex((c) => c.hex.toLowerCase() === (b.col || '').toLowerCase()));
    gmWarm(car);
    let shown = 0;
    const prog = setInterval(() => { shown = Math.max(shown, Math.min(96, (progress[st.car] || 0) * 96)); bar.style.width = shown + '%'; $('plPct').textContent = `Loading, ${Math.round(shown)}% complete`; }, 80);
    renderGm(); $('plGm').hidden = false; $('plGm').classList.add('behind');
    try {
      ensureCfg(); await fetchAtlas(st.car); await apply(false);
      await new Promise((r, no) => { const v = cfg.preload(blobs[st.car]); if (v.readyState >= 3) r(); else { v.addEventListener('canplay', r, { once: true }); v.addEventListener('error', () => no(new Error('clip did not decode')), { once: true }); } });
    } catch (e) { clearInterval(prog); return fail(e); }
    clearInterval(prog);
    if (seq !== openSeq || !plOpen) return;   // closed while loading
    bar.style.width = '100%'; $('plPct').textContent = 'Loading, 100% complete';
    setTimeout(() => { if (seq !== openSeq) return; $('plLoad').hidden = true; $('plGm').classList.remove('behind'); cfg.play(); }, 200);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (plOpen) closePlayable(); else if (!$('story').hidden) closeStory(); else if (!$('chat').hidden) closeChat(); else closePost(); } });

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
      if (tab !== 'home') return set(clamp(r.width - w - 12, r.height - 50 - 34 - 14));   // Search, Messages, Profile: bottom right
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
    closePlayable(true); closeStory(true); closeChat(true); closePost(true);
    if (place === 'stories') { setTab('home'); openStory(AD_STORY); return; }
    if (place === 'feed') { setTab('home'); const el = document.querySelector('[data-place="feed"]'); $('home').scrollTo({ top: el.offsetTop - 50, behavior: 'smooth' }); flash(el); return; }
    if (place === 'reels') { setTab('reels'); const el = document.querySelector('[data-place="reels"]'); $('reelsList').scrollTo({ top: el.offsetTop }); flash(el); }
  }
})();
