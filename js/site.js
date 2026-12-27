// Shared by index.html (the studio and its packages) and product.html?id=...
// (one package). Packages come from data/catalog.js, made by Update-Catalog.bat.
{
  const EN = {
    skip: 'Skip to content', navProducts: 'Products', navAbout: 'About CWStudio', navHistory: 'History', navContact: 'Contact',
    homeTitle: 'CWStudio makes components for Delphi developers',
    homeText: 'Ready-made packages that give VCL and FireMonkey applications the Windows 11 look and built-in help. Install a package, drop a component on the form and work the way you always have.',
    homeProducts: 'See the products', homeAbout: 'Meet CWStudio',
    productsTitle: 'Products', productsText: 'Each package is a separate library with source code, RAD Studio installation and documentation.',
    aboutTitle: 'About CWStudio',
    about1: 'CWStudio is the work of Czesław Włudarczyk, a software developer from Poland. The project started in January 2026. The first version of the VCL package had 13 components, from a button and an edit box to a calendar.',
    about2: 'The goal has not changed: an application written in Delphi should look at home on Windows 11, without abandoning existing code or moving to other tools.',
    about3: 'Today there are three products: control packages for VCL and for FireMonkey, and CWSHelp, a help system for both. All are shared with full source code.',
    quote: 'It’s worth sharing knowledge because it allows us to grow together and achieve our highest goals.',
    way1: 'True to the original', way1t: 'Colors come from the Fluent UI v9 and WinUI 3 tokens, and the FMX controls are compared with the WinUI Gallery application.',
    way2: 'Comfort in the IDE', way2t: 'Components have their own design-time editors: for columns, menu items, sections and icons.',
    way3: 'Open source', way3t: 'MIT license with attribution. The packages can also be used in commercial projects.',
    way4: 'Steady development', way4t: 'More than 70 versions of the VCL package described in the changelog since the beginning of 2026.',
    historyTitle: 'History',
    h1: 'January 2026', h1t: 'The first VCL components and the Fluent color module for the light and dark theme.',
    h2: 'June 2026', h2t: 'The VCL package under the MIT license, public on GitHub. Grids, lists and menus are added.',
    h3: 'November 2026', h3t: 'VCL releases with a GetIt package: installation straight from RAD Studio.',
    h4: 'December 2026', h4t: 'The second product: public release of the FMX package in the WinUI 3 style.',
    h5: 'December 2026', h5t: 'The third product: CWSHelp, help and manuals in Markdown for VCL and FMX, with its own editor.',
    contactTitle: 'Contact',
    contactText: 'A question about the components, an idea for a new control or cooperation: write. Bugs are best reported on GitHub, in the repository of the package.',
    donate: 'Donate with PayPal',
    trademarks: 'Delphi and RAD Studio are trademarks of Embarcadero; Windows is a trademark of Microsoft.',
    packLabel: 'Package', catTitle: 'Components in the package', catText: 'Each card opens the documentation on GitHub.',
    searchPh: 'Search by class, unit or feature', searchLabel: 'Search components', groupLabel: 'Category', startTitle: 'Installation',
    themeLabel: 'Switch theme', close: 'Close', titleHome: 'CWStudio – component packages for Delphi',
    // used only by this script
    all: 'All', version: 'Version', download: 'Download', video: 'Video', palette: 'Color palette', issues: 'Report a bug', more: 'See the package',
    components: 'Components', found: 'Found: {n}', none: 'No component matches these filters.',
    requirements: 'Requirements', steps: 'Steps', example: 'Example', license: 'License', zoom: 'Enlarge the screenshot'
  };
  const PL = {
    titleHome: document.title,
    all: 'Wszystkie', version: 'Wersja', download: 'Pobierz', video: 'Film', palette: 'Paleta kolorów', issues: 'Zgłoś błąd', more: 'Zobacz pakiet',
    components: 'Komponenty', found: 'Znaleziono: {n}', none: 'Żaden komponent nie pasuje do filtrów.',
    requirements: 'Wymagania', steps: 'Kroki', example: 'Przykład', license: 'Licencja', zoom: 'Powiększ zrzut ekranu'
  };
  const ATTRS = [['data-i18n', null], ['data-i18n-ph', 'placeholder'], ['data-i18n-label', 'aria-label']];

  const $ = s => document.querySelector(s);
  const store = {
    get(k) { try { return localStorage.getItem(k) } catch { return null } },
    set(k, v) { try { localStorage.setItem(k, v) } catch { /* private mode */ } }
  };
  const libs = (window.CWS_CATALOG && window.CWS_CATALOG.libraries) || [];
  const params = new URLSearchParams(location.search);

  // The Polish texts live in the HTML; remember them before the first switch.
  for (const [attr, target] of ATTRS)
    for (const e of document.querySelectorAll(`[${attr}]`))
      PL[e.getAttribute(attr)] = target ? e.getAttribute(target) : e.textContent;

  let lang = [params.get('lang'), store.get('cws-lang')].find(l => l === 'pl' || l === 'en')
    || (navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en');
  const pack = $('#detail') && (libs.find(l => l.id === params.get('id')) || libs[0]);
  let group = 'all', picked = null;

  const t = (key, vars = {}) => ((lang === 'pl' ? PL : EN)[key] || key).replace(/\{(\w)\}/g, (_, k) => vars[k]);
  const tr = v => v ? (v[lang] || v.en || v.pl || '') : '';
  const isDark = () => {
    const forced = document.documentElement.dataset.theme;
    return forced ? forced === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const themed = l => l.images.find(s => s.theme === (isDark() ? 'dark' : 'light')) || l.images[0];

  // Catalog texts are always set as text, never as markup.
  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined) continue;
      if (k in e) e[k] = v; else e.setAttribute(k, v);
    }
    e.append(...kids.filter(Boolean));
    return e;
  };
  const list = (tag, items) => el(tag, {}, ...items.map(i => el('li', { textContent: i })));
  const shotImg = s => el('img', { src: s.src, alt: tr(s.alt), width: s.width, height: s.height });
  // The drawings are constants of js/icons.js, so markup is safe here.
  const icon = c => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = window.CWS_ICONS(c);
    return svg;
  };
  const facts = l => el('dl', { className: 'facts' }, ...[
    [t('version'), l.version], [t('components'), l.components.length],
    ...(l.facts || []).map(f => [tr(f.label), tr(f.value)])
  ].map(([name, value]) => el('div', {}, el('dt', { textContent: name }), el('dd', { textContent: value }))));

  /* ---- index.html ---- */
  function renderPacks() {
    $('#packs').replaceChildren(...libs.map(l => {
      const url = 'product.html?id=' + encodeURIComponent(l.id);
      const shot = themed(l);
      return el('article', { className: 'pack' },
        shot && el('a', { className: 'shot', href: url, tabIndex: -1 }, shotImg(shot)),
        el('div', {},
          el('h3', { textContent: l.name }),
          el('p', { textContent: tr(l.summary) }),
          facts(l),
          el('div', { className: 'row' },
            el('a', { className: 'btn main', href: url, textContent: t('more') }),
            el('a', { className: 'btn', href: l.repo, textContent: 'GitHub' }))));
    }));
  }

  /* ---- product.html ---- */
  function renderDetail() {
    const l = pack, current = picked || themed(l);
    $('#switch').replaceChildren(...libs.map(x => el('a', {
      href: 'product.html?id=' + encodeURIComponent(x.id), textContent: x.name, 'aria-current': x === l ? 'page' : null
    })));
    $('#detail').replaceChildren(
      el('div', { className: 'detail-text' },
        el('h1', { textContent: l.name }),
        el('p', { className: 'lead', textContent: tr(l.summary) }),
        facts(l),
        el('div', { className: 'row' },
          el('a', { className: 'btn main', href: l.download || `${l.repo}/archive/refs/heads/${l.branch}.zip`, textContent: t('download') }),
          el('a', { className: 'btn', href: l.repo, textContent: 'GitHub' }),
          l.video && el('a', { className: 'btn', href: l.video, textContent: t('video') }),
          l.palette && el('a', { className: 'btn', href: l.palette, textContent: t('palette') }),
          el('a', { className: 'btn', href: l.repo + '/issues', textContent: t('issues') }))),
      el('div', {},
        current && el('button', { type: 'button', className: 'shot', 'aria-label': t('zoom'), onclick: () => zoom(current) }, shotImg(current)),
        l.images.length > 1 && el('div', { className: 'thumbs' }, ...l.images.map((s, i) => el('button', {
          type: 'button', title: tr(s.alt), 'aria-label': tr(s.alt), 'aria-pressed': String(s === current),
          onclick: () => { picked = s; renderDetail(); document.querySelectorAll('.thumbs button')[i].focus({ preventScroll: true }); }
        }, el('img', { src: s.src, alt: '', loading: 'lazy' }))))));

    $('#install').replaceChildren(
      el('div', {},
        el('h3', { textContent: t('steps') }), list('ol', l.install[lang] || []),
        el('h3', { textContent: t('requirements') }), list('ul', l.requirements[lang] || [])),
      el('div', {},
        l.code && el('h3', { textContent: t('example') }),
        l.code && el('pre', { tabIndex: 0 }, el('code', { textContent: l.code })),
        el('p', { className: 'lic', textContent: `${t('license')}: ${tr(l.license)}` })));
  }

  function renderCatalog() {
    const words = $('#q').value.toLowerCase().split(/\s+/).filter(Boolean);
    const all = pack.groups.map(g => ({
      ...g, hits: pack.components.filter(c => {
        const hay = [c.name, c.unit, c.desc.pl, c.desc.en, g.label.pl, g.label.en].join(' ').toLowerCase();
        return c.group === g.id && words.every(w => hay.includes(w));
      })
    }));
    const sum = gs => gs.reduce((n, g) => n + g.hits.length, 0);
    $('#group-filter').replaceChildren(...[{ id: 'all', text: t('all'), count: sum(all) },
      ...all.map(g => ({ id: g.id, text: tr(g.label), count: g.hits.length }))].map(g => el('button', {
      type: 'button', 'aria-pressed': String(g.id === group),
      onclick: () => { group = g.id; renderCatalog(); $('#group-filter [aria-pressed=true]').focus({ preventScroll: true }); }
    }, g.text, el('small', { textContent: g.count }))));

    const shown = all.filter(g => g.hits.length && (group === 'all' || group === g.id));
    $('#result-count').textContent = t('found', { n: sum(shown) });
    $('#list').replaceChildren(...(shown.length
      ? shown.map(g => el('section', { className: 'group' },
        el('h3', { textContent: tr(g.label) }),
        el('div', { className: 'cards' }, ...g.hits.map(c => el('a', { className: 'card', href: c.docs },
          el('div', { className: 'title' }, icon(c), el('b', { textContent: c.name })),
          el('span', { textContent: tr(c.desc) }),
          el('small', { textContent: c.unit }))))))
      : [el('p', { className: 'empty', textContent: t('none') })]));
  }

  function zoom(shot) {
    $('#zoom-img').src = shot.src;
    $('#zoom-img').alt = tr(shot.alt);
    $('#zoom').showModal();
  }

  const renderThemed = () => pack ? renderDetail() : renderPacks();

  function render() {
    document.documentElement.lang = lang;
    document.title = pack ? `${pack.name} – CWStudio` : t('titleHome');
    $('#lang').textContent = lang === 'pl' ? 'EN' : 'PL';
    $('#lang').setAttribute('aria-label', lang === 'pl' ? 'Switch to English' : 'Przełącz na polski');
    for (const [attr, target] of ATTRS)
      for (const e of document.querySelectorAll(`[${attr}]`)) {
        const text = t(e.getAttribute(attr));
        if (target) e.setAttribute(target, text); else e.textContent = text;
      }
    renderThemed();
    if (pack) renderCatalog();
  }

  $('#lang').onclick = () => { lang = lang === 'pl' ? 'en' : 'pl'; store.set('cws-lang', lang); render(); };
  $('#theme').onclick = () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('cws-theme', next);
    renderThemed();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', renderThemed);
  if (pack) {
    $('#q').oninput = renderCatalog;
    $('#zoom-close').onclick = () => $('#zoom').close();
    $('#zoom').onclick = e => { if (e.target === $('#zoom')) $('#zoom').close(); };
  }

  render();
  // The content is created here, so a link such as index.html#about needs help.
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
}
