/* The work: a clean grid. Hover a piece to see its title, year and See more; move across it to flip through its photos.
   See more opens a panel with every photo and the details. Close it with the X, Escape, a click outside, or the browser's back button. */
(function () {
  // Captions are plain descriptions until Jeanette sends her own lines. Sizes and most materials are still to come.
  // Medium, dimensions and statements are Jeanette's own words from her MFA (Master of Fine Arts) portfolio deck.
  // q is the opening line shown large; text is the rest of her statement; caps are captions tied to one photo.
  const WORKS = [
    { slug: 'the-feeling-of-falling', title: 'The Feeling of Falling', year: 2022, n: 6,
      med: 'Paper, cardboard, wire, glass, and steel mesh', size: '96 × 72 × 72 in.', note: 'Solo Bachelor of Fine Arts exhibition, San José State University',
      q: 'A larger-than-life human figure is suspended beneath a fragmented mirror, surrounded by stingrays and falling fragments.',
      text: 'The installation holds the figure between falling and weightlessness, making space for internal processes and acknowledging forces beyond our control without surrendering the freedom to shape our own reality. I had to build a false ceiling to suspend all the components of this sculpture. Originally conceived in ceramic clay, the work was reconstructed using paper to achieve complete suspension. This material transition became the foundation for my ongoing research into lightweight fiber-based sculptural materials.',
      caps: { 5: 'Replicas of my own shoes, constructed from layered newspaper, introduce a familiar object into the surreal environment of The Feeling of Falling. By incorporating recognizable everyday objects, I create an accessible point through which viewers can connect with the larger installation, making my work more approachable.' } },
    { slug: 'where-i-once-stood', title: 'Where I Once Stood', year: 2026, n: 2,
      med: 'Acrylic on hardwood, original plant fiber-based clay, cardboard, steel wire, and lacquer paint', size: '60 × 36 × 24 in.',
      q: 'What happens when the circumstances that once justified our decisions no longer exist?',
      text: 'This piece investigates how our circumstances influence our reasoning, decisions, and perceptions. Three stingrays extend beyond the painted surface of a rapidly moving waterfall, contrasting their adaptive movement with an environment in constant flux. Moving between pictorial and physical space, the stingrays exist independently of the painted surface while remaining visually connected to it. The work explores the freedom to move beyond the circumstances that once defined us.' },
    { slug: 'what-remains-of-gravity', title: 'What Remains of Gravity', year: 2026, n: 6, pos: { 0: '50% 92%', 1: '50% 92%', 2: '50% 92%' },
      med: 'Handmade paper, fiber clay, copper mesh, wire, and foam clay (sculpted water drops); acrylic on wood backdrop', size: '48 × 24 × 24 in.',
      q: 'What if the weight of our reality could be overcome by a single decision?',
      text: 'How far could we fly if fear no longer held us in place? The stingray carries a fragmented human figure, suspended between dissolution and transformation. The delicate paper forms and the spaces between them challenge the physical weight associated with the human body. A suspended backdrop painted by the artist extends the sculptural environment, allowing color, light, and shadow to become a part of the work.' },
    { slug: 'the-space-between', title: 'The Space Between', year: 2026, n: 3,
      med: 'Newspaper', size: '12 × 18 × 12 in.',
      q: 'What if changing our reality were as easy as tearing paper?',
      text: 'Newspaper carries accounts of current events, people’s lives, and predictions of the future that can feel unchangeable. Here, the stingray transforms pieces of newspaper into a splash of water, giving physical form to an impossible event and holding it open indefinitely. Detached fragments extend the composition into the surrounding space, preserving the movement of material as it separates. Newspaper serves as both the structural medium and a record of passing time, creating a contrast between its impermanence and the suspended moment.' },
    { slug: 'an-instant-without-end', title: 'An Instant Without End', year: 2026, n: 2,
      med: 'Cardboard, original plant fiber-based clay, paper, vinyl, steel wire, and foam clay (sculpted water drops)', size: '18 × 12 × 4 in.',
      q: 'What would it feel like to skip across life’s challenges, fully aware of the uncontrollability that lies beneath yet continuing to believe in our ability to create change?',
      text: 'A stingray skips across the surface of water like a stone, creating ripples that preserve a moment that would otherwise pass almost unnoticed. The cast shadow functions as an intentional extension of the sculpture, multiplying its forms and creating a tension between physical presence and immaterial space. Through the interaction of light, material, and suspension, I investigate how a fleeting instant can exist beyond the constraints of time.' },
    { slug: 'a-moment-held-open', title: 'A Moment Held Open', year: 2026, n: 2,
      med: 'Copper wire mesh', size: '7 × 8 × 8 in.' },
    { slug: 'against-the-current', title: 'Within the Current', year: 2026, n: 5,
      med: 'Cardboard, newspaper, acrylic paint, lacquer paint, foam clay (sculpted water drops), and fiber clay; acrylic on wood panel backdrop', size: '36 × 24 × 36 in.',
      q: 'A suspended human figure exists within the movement of water and stingrays, exploring the coexistence of external uncertainty and internal resolve.',
      text: 'Newspaper remains visible across the figure, allowing an everyday material associated with passing time to become part of a moment held indefinitely. A suspended, artist-painted backdrop extends the relationship between the figure and its environment.' },
    { slug: 'where-i-begin', title: 'Where I Begin', year: 2026, n: 7,
      med: 'Original plant fiber-based clay, newspaper, cardboard, acrylic paint, wire, and copper mesh', size: '36 × 48 × 36 in.',
      q: 'A single choice can create ripples that begin to reshape our reality.',
      text: 'A stingray emerges from a suspended moment of impact, surrounded by water held in a permanent state of movement. The clouds painted across the body of the stingray embody the possibility of a new reality built through action, contrasting the freedom of the sky with the physical constraints of the water. By suspending this initial moment of impact, I explore the point at which a decision begins to transform the world around us.' },
    { slug: 'break-the-cycle', title: 'Break the Cycle', year: 2026, n: 3,
      med: 'Paper, original plant fiber-based clay, vinyl, cardboard, copper mesh, wire, and acrylic on canvas', size: '72 × 84 × 60 in.',
      caps: { 1: 'Detail highlighting the relationship between the opaque sculpted water and the translucent, iridescent stingrays. The smooth, liquid-like surface demonstrates the material possibilities of my original fiber-based clay, allowing rigid sculptural forms to convey water’s movement and apparent weightlessness.' } }
  ];
  // pos moves the crop of a photo inside its grid square, e.g. to keep feet in view
  const fp = (w, k) => w.pos && w.pos[k] ? ` style="object-position:${w.pos[k]}"` : '';
  const src = (w, i, thumb) => `art/work/${w.slug}-${i}${thumb ? '-t' : ''}.webp`;
  const grid = document.getElementById('workGrid'); if (!grid) return;
  const hoverable = matchMedia('(hover:hover)').matches;

  grid.innerHTML = WORKS.map((w, i) => `
    <li class="wk" data-i="${i}">
      <button type="button" class="wk-tile" data-cursor="See more" aria-label="${w.title}, ${w.year}. See more">
        ${Array.from({ length: w.n }, (_, k) => k ? `<img data-src="${src(w, k, true)}" alt="" decoding="async"${fp(w, k)}>` : `<img src="${src(w, 0, true)}" alt="" loading="lazy" decoding="async" class="on"${fp(w, 0)}>`).join('')}
        ${w.n > 1 ? `<span class="wk-bars" aria-hidden="true">${Array.from({ length: w.n }, (_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</span>` : ''}
        <span class="wk-info"><span class="wk-t">${w.title}</span><span class="wk-y">${w.year}</span><span class="wk-more">See more</span></span>
      </button>
    </li>`).join('');

  // moving across a piece flips through its photos: left edge shows the first, right edge the last
  grid.querySelectorAll('.wk').forEach(li => {
    const w = WORKS[+li.dataset.i], tile = li.querySelector('.wk-tile'), imgs = [...tile.querySelectorAll('img')], bars = [...tile.querySelectorAll('.wk-bars i')];
    let cur = 0;
    // the other photos load the moment the pointer arrives; a photo only appears once it has actually loaded, so a square is never blank
    const ready = im => im.complete && im.naturalWidth > 0;
    const warm = () => imgs.forEach(im => { if (!im.src && im.dataset.src) im.src = im.dataset.src; });
    let want = 0;
    const paint = k => { imgs[cur].classList.remove('on'); bars[cur] && bars[cur].classList.remove('on'); cur = k; imgs[k].classList.add('on'); bars[k] && bars[k].classList.add('on'); };
    const show = k => {
      want = k; if (k === cur) return;
      warm(); const im = imgs[k];
      if (ready(im)) paint(k); else im.addEventListener('load', () => { if (want === k) paint(k); }, { once: true });
    };
    tile.addEventListener('pointerenter', warm, { once: true });
    // warm every square shortly after the grid scrolls into view
    new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { setTimeout(warm, 400); ob.disconnect(); } }, { rootMargin: '200px' }).observe(tile);
    if (hoverable && w.n > 1) {
      tile.addEventListener('pointermove', e => { const r = tile.getBoundingClientRect(); show(Math.min(w.n - 1, Math.floor((e.clientX - r.left) / r.width * w.n))); });
      tile.addEventListener('pointerleave', () => show(0));
    }
    tile.addEventListener('click', () => open(+li.dataset.i));
  });

  // ---------- the See more panel ----------
  const pn = document.getElementById('panel'), body = document.getElementById('panelBody');
  let curI = -1, lastFocus = null, viaHistory = false;
  const lock = on => { document.documentElement.classList.toggle('pn-locked', on); if (window.lenis) on ? window.lenis.stop() : window.lenis.start(); };
  function fill(i) {
    const w = WORKS[i]; curI = i;
    const pics = Array.from({ length: w.n }, (_, k) => `<button type="button" class="pn-th${k ? '' : ' on'}" data-k="${k}" aria-label="View photo ${k + 1}"><img src="${src(w, k, true)}" alt=""></button>`).join('');
    body.innerHTML = `
      <figure class="pn-main"><img id="pnImg" src="${src(w, 0)}" alt="${w.title} by Jeanette Janvier, ${w.year}"></figure>
      <div class="pn-side">
        <h3>${w.title}</h3>
        <p class="pn-meta">${w.year}</p>
        ${w.q ? `<p class="pn-q">${w.q}</p>` : ''}
        <div class="pn-label"><p>${w.med}</p><p>${w.size} <span>(H × W × D)</span></p>${w.note ? `<p>${w.note}</p>` : ''}</div>
        <p class="pn-cap" id="pnCap" hidden></p>
        ${w.n > 1 ? `<div class="pn-thumbs">${pics}</div>` : ''}
        ${w.text ? `<button type="button" class="pn-read" aria-expanded="false">Read her statement <span>+</span></button><div class="pn-text"><p>${w.text}</p></div>` : ''}
        <p class="pn-count">${String(i + 1).padStart(2, '0')} / ${WORKS.length}</p>
      </div>`;
    const main = body.querySelector('#pnImg'), cap = body.querySelector('#pnCap');
    const setCap = k => { const t = w.caps && w.caps[k]; cap.hidden = !t; cap.textContent = t || ''; };
    setCap(0);
    const rd = body.querySelector('.pn-read');
    if (rd) rd.addEventListener('click', () => { const on = rd.getAttribute('aria-expanded') !== 'true'; rd.setAttribute('aria-expanded', on); rd.nextElementSibling.classList.toggle('on', on); rd.querySelector('span').textContent = on ? '−' : '+'; if (on) setTimeout(() => rd.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80); });
    body.querySelectorAll('.pn-th').forEach(b => b.addEventListener('click', () => {
      body.querySelectorAll('.pn-th').forEach(x => x.classList.toggle('on', x === b));
      main.classList.add('swap'); const k = +b.dataset.k; setCap(k);
      setTimeout(() => { main.src = src(w, k); main.onload = () => main.classList.remove('swap'); }, 160);
    }));
  }
  function open(i, fromHash) {
    lastFocus = document.activeElement; fill(i);
    pn.hidden = false; requestAnimationFrame(() => pn.classList.add('open')); lock(true);
    if (!fromHash) { history.pushState({ panel: WORKS[i].slug }, '', '#work/' + WORKS[i].slug); viaHistory = true; }
    pn.querySelector('.pn-x').focus({ preventScroll: true });
  }
  function hide() {
    if (!pn.classList.contains('open')) return;
    pn.classList.remove('open'); setTimeout(() => { if (!pn.classList.contains('open')) { pn.hidden = true; body.innerHTML = ''; } }, 350);
    lock(false); curI = -1;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  // every way out goes through the browser history, so the back button and the X behave the same
  function close() { if (viaHistory && history.state && history.state.panel) history.back(); else { hide(); history.replaceState(null, '', '#work'); } }
  addEventListener('popstate', () => { viaHistory = false; const m = location.hash.match(/^#work\/([\w-]+)/); if (m) { const i = WORKS.findIndex(w => w.slug === m[1]); if (i >= 0) { fill(i); return; } } hide(); });
  pn.querySelector('.pn-x').addEventListener('click', close);
  pn.addEventListener('click', e => { if (e.target === pn) close(); });
  addEventListener('keydown', e => {
    if (!pn.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const i = (curI + (e.key === 'ArrowRight' ? 1 : WORKS.length - 1)) % WORKS.length; fill(i); history.replaceState(history.state, '', '#work/' + WORKS[i].slug); }
  });
  // a shared link like #work/break-the-cycle opens that piece straight away
  const m = location.hash.match(/^#work\/([\w-]+)/); if (m) { const i = WORKS.findIndex(w => w.slug === m[1]); if (i >= 0) { history.replaceState(null, '', '#work'); open(i); } }
  window.__works = { open, close };
})();
