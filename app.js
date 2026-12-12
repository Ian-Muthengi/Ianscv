/* Renders the site from cv.csv. You normally only edit cv.csv. */
{
  const { load, esc, list, safeUrl, icon } = window.CV;
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window;
  if (io && !reduce) document.documentElement.classList.add('js');

  const svgs = {
    cert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/></svg>',
    brief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/></svg>'
  };

  function watermark(name) {
    const row = ('  ' + name.toUpperCase() + '  ·').repeat(8);
    $('wm').innerHTML = Array.from({ length: 9 }, () => `<div>${esc(row + row)}</div>`).join('');
  }

  // animated data pipeline (the hero picture)
  function pipe() {
    const cyl = (x, y, w, h, fill, label, sub) => `
      <g><path d="M${x} ${y + 9}v${h - 18}a${w / 2} 9 0 0 0 ${w} 0v-${h - 18}" fill="${fill}" stroke="rgba(255,255,255,.35)"/>
      <ellipse cx="${x + w / 2}" cy="${y + 9}" rx="${w / 2}" ry="9" fill="#2a4a8c" stroke="rgba(255,255,255,.45)"/>
      <path d="M${x} ${y + h / 2}a${w / 2} 9 0 0 0 ${w} 0" fill="none" stroke="rgba(255,255,255,.18)"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="14" fill="#fff" font-weight="600">${label}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h + 22}" text-anchor="middle" font-size="13" fill="#8EC5FF">${sub}</text>` : ''}</g>`;
    const paths = [
      ['p1', 'M122 72 C160 72 160 170 196 170'], ['p2', 'M122 182 L196 182'], ['p3', 'M122 292 C160 292 160 194 196 194'],
      ['p4', 'M318 182 L372 182'], ['p5', 'M428 222 L428 262']
    ];
    const dots = paths.map(([id], i) => [0, 1, 2].map(k => `
      <circle r="${k === 1 ? 4 : 3}" fill="${k === 1 ? '#E8A33D' : '#8EC5FF'}">
        <animateMotion dur="${2.4 + (i % 2) * .4}s" begin="${(k * .8 + i * .3).toFixed(1)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion>
      </circle>`).join('')).join('');
    const bars = [38, 62, 48, 80, 66, 92].map((h, i) => `
      <rect x="${352 + i * 27}" y="${378 - h * .7}" width="16" height="${h * .7}" rx="3" fill="${i === 5 ? '#E8A33D' : '#8EC5FF'}" opacity="${i === 5 ? 1 : .75}">
        <animate attributeName="height" values="${h * .35};${h * .7};${h * .55};${h * .7}" dur="4s" begin="${i * .2}s" repeatCount="indefinite"/>
        <animate attributeName="y" values="${378 - h * .35};${378 - h * .7};${378 - h * .55};${378 - h * .7}" dur="4s" begin="${i * .2}s" repeatCount="indefinite"/>
      </rect>`).join('');
    $('pipe').innerHTML = `
      <defs><linearGradient id="hubg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#24427f"/><stop offset="1" stop-color="#132a5a"/></linearGradient></defs>
      ${paths.map(([id, d]) => `<path id="${id}" d="${d}" fill="none" stroke="rgba(142,197,255,.35)" stroke-width="2" stroke-dasharray="5 6"/>`).join('')}
      ${cyl(22, 42, 100, 60, '#1b3468', 'Oracle')}${cyl(22, 152, 100, 60, '#1b3468', 'SQL Server')}${cyl(22, 262, 100, 60, '#1b3468', 'PostgreSQL', 'Sources')}
      <g><rect x="196" y="122" width="122" height="120" rx="18" fill="url(#hubg)" stroke="rgba(232,163,61,.7)" stroke-width="1.5"/>
        <g transform="translate(257 162)"><g class="gear"><path d="M0-22l4 0 2 6 5 2 5-3 3 3-3 5 2 5 6 2v4l-6 2-2 5 3 5-3 3-5-3-5 2-2 6h-4l-2-6-5-2-5 3-3-3 3-5-2-5-6-2v-4l6-2 2-5-3-5 3-3 5 3 5-2z" transform="translate(-2 2)" fill="none" stroke="#E8A33D" stroke-width="2"/><circle r="7" fill="none" stroke="#E8A33D" stroke-width="2" cx="0" cy="2"/>
          <animateTransform attributeName="transform" type="rotate" from="0 0 2" to="360 0 2" dur="8s" repeatCount="indefinite"/></g></g>
        <text x="257" y="210" text-anchor="middle" font-size="15" fill="#fff" font-weight="700">ODI · Fabric</text>
        <text x="257" y="228" text-anchor="middle" font-size="12" fill="#8EC5FF">ETL &amp; quality checks</text></g>
      ${cyl(372, 150, 112, 72, '#1b3468', 'Snowflake')}
      <text x="428" y="140" text-anchor="middle" font-size="13" fill="#8EC5FF">Warehouse</text>
      <g><rect x="336" y="262" width="186" height="128" rx="14" fill="#0f1f44" stroke="rgba(255,255,255,.25)"/>
        <circle cx="352" cy="278" r="3.5" fill="#ff6f59"/><circle cx="364" cy="278" r="3.5" fill="#E8A33D"/><circle cx="376" cy="278" r="3.5" fill="#5bd18b"/>
        <text x="510" y="282" text-anchor="end" font-size="12" fill="#8EC5FF">OBIEE · Power BI</text>
        ${bars}<line x1="346" y1="379" x2="512" y2="379" stroke="rgba(255,255,255,.25)"/></g>
      ${reduce ? '' : dots}`;
  }

  function countUp(el) {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m || reduce) return;
    const end = +m[1], suf = m[2]; let started = false;
    const run = () => {
      if (started) return; started = true;
      const t0 = performance.now();
      const step = t => { const p = Math.min((t - t0) / 1500, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    el.textContent = '0' + suf;
    if (io) { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { run(); o.disconnect(); } }); o.observe(el); }
    setTimeout(run, 2500);
  }

  function render({ by, profile }) {
    const name = profile.name || 'Ian Muthengi';
    document.title = name + ' CV';
    watermark(name);
    $('navname').textContent = name;
    let ci = 0;
    $('name').innerHTML = name.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch" style="animation-delay:${(ci++ * .045).toFixed(2)}s">${esc(c)}</span>`).join('')}</span>`).join(' ');
    $('role').textContent = profile.role || '';
    $('photo').src = profile.photo || 'photo.jpg';
    const paras = list(profile.summary);
    $('lede').textContent = paras[0] || '';
    $('about-text').innerHTML = paras.map(p => `<p class="rv">${esc(p)}</p>`).join('');
    $('focus').innerHTML = (by.focus || []).map((f, i) => `<span style="animation-delay:${(.6 + i * .08).toFixed(2)}s">${esc(f.title)}</span>`).join('');

    const cs = by.contact || [];
    const email = cs.find(c => c.tags === 'email'), li = cs.find(c => c.tags === 'linkedin'), web = cs.find(c => c.tags === 'web');
    const pdf = safeUrl(profile.pdf);
    const btns = (email ? `<a class="btn gold" href="${esc(safeUrl(email.link))}">Email me</a>` : '') +
      (li ? `<a class="btn ghost" href="${esc(safeUrl(li.link))}" target="_blank" rel="noopener">LinkedIn</a>` : '') +
      (web ? `<a class="btn ghost" href="${esc(safeUrl(web.link))}" target="_blank" rel="noopener">Portfolio</a>` : '') +
      (pdf ? `<a class="btn ghost" href="${esc(pdf)}" target="_blank" rel="noopener">${svgs.dl}Download CV</a>` : '');
    $('actions').innerHTML = btns;
    $('cactions').innerHTML = btns + `<a class="btn ghost" href="card.html">Business card</a><button class="btn ghost" id="copy" type="button">Copy link</button>`;
    if (pdf) $('navpdf').href = pdf, $('navpdf').target = '_blank'; else $('navpdf').textContent = 'Contact';

    const item = (c, cls) => {
      const href = safeUrl(c.link);
      const inner = `${icon(c.tags)}<div><small>${esc(c.title)}</small><span>${esc(c.subtitle).replace(/\//g, '/<wbr>')}</span></div>`;
      return href ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="${cls}">${inner}</div>`;
    };
    $('clist').innerHTML = cs.map(c => item(c, 'citem')).join('');
    const cur = (by.experience || [])[0];
    $('facts').innerHTML =
      (cur ? `<div class="fact">${svgs.brief}<div><small>Current role</small><span>${esc(cur.title)}, ${esc(cur.subtitle)}</span></div></div>` : '') +
      cs.filter(c => ['pin', 'email', 'linkedin','web'].includes(c.tags)).map(c => item(c, 'fact')).join('') +
      `<div class="fact">${svgs.globe}<div><small>Industries</small><span>${esc((by.industry || []).map(i => i.title).join(', '))}</span></div></div>`;

    $('hl').innerHTML = (by.highlight || []).map(h => `<div><b>${esc(h.title)}</b><span>${esc(h.subtitle)}</span></div>`).join('');

    $('exp').innerHTML = (by.experience || []).map(j => {
      const resp = list(j.details), ach = list(j.achievements);
      return `<article class="job rv">
        <div class="jtop"><div><div class="jt">${esc(j.title)}</div><div class="jc">${esc(j.subtitle)}</div></div><span class="pill">${esc(j.date)}</span></div>
        ${j.tags ? `<div class="chips">${list(j.tags).map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        <div class="cols">
          ${resp.length ? `<div><p class="lh">${ach.length ? 'Responsibilities' : 'What I did'}</p><ul class="chk">${resp.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>` : ''}
          ${ach.length ? `<div class="ach"><p class="lh">Selected achievements</p><ul class="star">${ach.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>` : ''}
        </div></article>`;
    }).join('');

    $('proj').innerHTML = (by.project || []).map(p => `<article class="proj rv"><h3>${esc(p.title)}</h3><div class="tech">${esc(p.subtitle)}</div>
      <ul class="chk">${list(p.details).map(b => `<li>${esc(b)}</li>`).join('')}</ul></article>`).join('');
    $('skillgrid').innerHTML = (by.skill || []).map(s => `<div class="sk rv"><h3>${esc(s.title)}</h3><div class="chips">${list(s.details).map(t => `<span>${esc(t)}</span>`).join('')}</div></div>`).join('');
    $('certs').innerHTML = (by.certification || []).map(c => `<div class="cert rv"><i>${svgs.cert}</i><div><b>${esc(c.title)}</b><span>${esc(c.subtitle)} · ${esc(c.date)}</span></div></div>`).join('');
    $('awards').innerHTML = (by.award || []).map(a => `<div class="award rv">${svgs.trophy}<div><b>${esc(a.title)}</b><span>${esc(a.subtitle)} · ${esc(a.date)}</span></div></div>`).join('');
    $('edu').innerHTML = (by.education || []).map(e => `<div class="edu"><b>${esc(e.title)}</b><span>${esc(e.subtitle)} · ${esc(e.date)}</span></div>`).join('');
    $('more').innerHTML =
      `<p class="more"><b>Languages:</b> ${esc((by.language || []).map(l => `${l.title} (${l.subtitle})`).join(', '))}</p>` +
      `<p class="more"><b>Interests:</b> ${esc((by.interest || []).map(i => i.title).join(', '))}</p>`;
    $('refs').innerHTML = (by.referee || []).map(r => {
      const m = safeUrl(r.link);
      return `<div class="ref rv"><b>${esc(r.title)}</b><span>${esc(r.subtitle)}</span><span>${esc(r.details)}</span>${m ? `<a href="${esc(m)}">${esc(m.replace(/^mailto:/, ''))}</a>` : ''}</div>`;
    }).join('');
    $('foot').textContent = `© ${new Date().getFullYear()} ${name} · ${profile.shortrole || profile.role || ''}`;

    const cvUrl = profile.cvlink || location.href.split('#')[0];
    if (window.QRCode) new QRCode($('qr'), { text: cvUrl, width: 220, height: 220, colorDark: '#13244A', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    else $('qr').closest('.qrbox').remove();

    $('copy').addEventListener('click', async e => {
      try { await navigator.clipboard.writeText(cvUrl); e.target.textContent = 'Link copied'; } catch { e.target.textContent = cvUrl; }
      setTimeout(() => e.target.textContent = 'Copy link', 2500);
    });

    document.querySelectorAll('.hl b').forEach(countUp);
    const rvs = [...document.querySelectorAll('.rv')];
    if (io && !reduce) {
      const ob = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('show'); ob.unobserve(e.target); }
      }), { rootMargin: '0px 0px -8% 0px' });
      rvs.forEach((el, i) => { el.style.transitionDelay = (i % 3) * .08 + 's'; ob.observe(el); });
      setTimeout(() => rvs.forEach(el => el.classList.add('show')), 4000);
    }
    if (io) {
      const navs = [...document.querySelectorAll('#links a')];
      const sob = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) navs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
      }), { rootMargin: '-45% 0px -50% 0px' });
      document.querySelectorAll('main section[id]').forEach(s => sob.observe(s));
    }
  }

  pipe();
  addEventListener('scroll', () => {
    const h = document.documentElement;
    $('progress').style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100).toFixed(1) + '%';
  }, { passive: true });

  load().then(render).catch(err => {
    watermark('Ian Muthengi');
    document.documentElement.classList.remove('js');
    $('err').hidden = false;
    $('err').textContent = 'The CV data (cv.csv) could not be loaded. Open this page through GitHub Pages or a local web server, not by double-clicking the file. ' + err.message;
  });
}
