import { ui, type Text } from '../data/i18n';

const files = import.meta.glob<string>('../artifacts/*.html', { query: '?raw', import: 'default', eager: true });

interface Options {
  slug: string;
  title: string;
  description: string;
  back: { label: Text; href: Text };
  /** The project linked at the end of the page. Only for pages that switch language themselves. */
  next?: { name: string; slug: string };
  /** Set on pages that switch language themselves: where they store the choice. */
  langKey?: string;
  noindex?: boolean;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replace text that must be there, so a changed source file fails the build instead of shipping half-ported. */
function swap(html: string, from: string, to: string, slug: string): string {
  if (!html.includes(from)) throw new Error(`${slug}: expected to find ${JSON.stringify(from.slice(0, 60))}`);
  return html.replaceAll(from, () => to);
}

/**
 * Turn a page that was published as a Claude artifact into a page of this site.
 * Study modules stay exactly as they were exported; everything site-specific happens here.
 */
export function artifactPage(o: Options): string {
  let html = files[`../artifacts/${o.slug}.html`];
  if (!html) throw new Error(`Missing src/artifacts/${o.slug}.html`);

  html = html.replace(/<title>.*?<\/title>\s*/s, '').replace(/<meta name="claude:[^>]*>\s*/g, '');

  const head = [
    `<title>${escapeHtml(o.title)}</title>`,
    `<meta name="description" content="${escapeHtml(o.description)}">`,
    o.noindex ? '<meta name="robots" content="noindex">' : '',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    // A visitor coming from the Indonesian site arrives with ?lang=id.
    o.langKey
      ? `<script>try{var l=new URLSearchParams(location.search).get('lang');if(l==='en'||l==='id')localStorage.setItem('${o.langKey}',l)}catch(e){}</script>`
      : '',
    '<style>.site-back{background:#1f2a86;font:500 14px/1.4 system-ui,sans-serif}.site-back a{display:block;padding:12px 16px;color:#fff;text-decoration:underline;text-underline-offset:3px}.site-back a:focus-visible,.site-next a:focus-visible{outline:2px solid #fbe58c;outline-offset:-4px}.site-next{background:#1f2a86;font:500 16px/1.4 system-ui,sans-serif}.site-next a{display:block;padding:28px 16px;color:#fff;text-align:center;text-decoration:none}.site-next strong{display:block;margin-top:2px;font-size:24px;text-decoration:underline;text-underline-offset:4px}</style>',
  ].join('');
  html = html.replace(/<head>/, (tag) => tag + head);

  const link = (lang: 'en' | 'id', cls: string) => `<a${cls} href="${o.back.href[lang]}">${escapeHtml(o.back.label[lang])}</a>`;
  const bar = `<nav class="site-back">${o.langKey ? link('en', ' class="en"') + link('id', ' class="id"') : link('id', '')}</nav>`;
  // Study modules carry a wrapper <body> and their own; the last one is where their content starts.
  const at = html.lastIndexOf('<body>') + '<body>'.length;
  html = html.slice(0, at) + bar + html.slice(at);

  if (o.next) {
    const { name, slug } = o.next;
    const to = (lang: 'en' | 'id') => `<a class="${lang}" href="/${slug}/?lang=${lang}">${ui.nextWork[lang]}<strong>${escapeHtml(name)}</strong></a>`;
    const end = html.lastIndexOf('</body>');
    if (end < 0) throw new Error(`${o.slug}: expected to find </body>`);
    html = `${html.slice(0, end)}<nav class="site-next" aria-label="${ui.nextWork.en}">${to('en')}${to('id')}</nav>${html.slice(end)}`;
  }
  return html;
}

/** Study modules also used Claude accounts and AI. Here they save in the browser and leave the AI parts out. */
export function studyPage(o: Options): string {
  let html = artifactPage(o);
  // `.in` is the modules' own page column, so the link lines up with their header at every width.
  html = swap(html, '<nav class="site-back">', '<nav class="site-back in">', o.slug);
  html = html.replace('</style>', '.site-back{background:none}.site-back a{display:inline-block;padding:12px 0;color:inherit}</style>');
  html = swap(html, 'Progres tersimpan di perangkat ini. Buka di Claude untuk sinkron antarperangkat.', 'Progres tersimpan di browser ini.', o.slug);
  html = swap(html, `'<p class="small muted">Fitur AI aktif saat modul dibuka di Claude dan aksesnya diizinkan.</p>'`, `''`, o.slug);
  return html;
}
