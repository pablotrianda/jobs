import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'

const SITE_URL = (process.env.SITE_URL || 'https://www.ptrianda.com').replace(/\/$/, '')
const SITE_NAME = 'ptrianda'
const AUTHOR = 'Pablo Trianda'
const ROOT = process.cwd()
const BLOG_SRC = path.join(ROOT, 'blog')
const DIST = path.join(ROOT, 'dist')
const BLOG_OUT = path.join(DIST, 'blog')

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const absolute = (url) => (url?.startsWith('http') ? url : `${SITE_URL}${url}`)

function parsePost(file) {
  const raw = fs.readFileSync(file, 'utf8')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!match) throw new Error(`${file}: falta el frontmatter`)

  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator === -1) continue
    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim().replace(/^["']|["']$/g, '')
    data[key] = value
  }

  for (const required of ['title', 'description', 'date']) {
    if (!data[required]) throw new Error(`${file}: falta "${required}" en el frontmatter`)
  }

  const slug = path.basename(file, '.md')
  return {
    ...data,
    slug,
    tags: data.tags ? data.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
    html: marked.parse(raw.slice(match[0].length))
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`))
}

function head({ title, description, canonical, image, imageAlt, type = 'website', published, tags = [] }) {
  const imageUrl = absolute(image || '/blog/img/infra-home-lab.jpg')
  const tagsMeta = tags.map((tag) => `    <meta property="article:tag" content="${esc(tag)}">`).join('\n')

  return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="author" content="${esc(AUTHOR)}">
    <meta name="theme-color" content="#FFD84A">
    <link rel="canonical" href="${esc(canonical)}">
    <meta property="og:type" content="${type}">
    <meta property="og:locale" content="es_AR">
    <meta property="og:site_name" content="${SITE_NAME}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${esc(canonical)}">
    <meta property="og:image" content="${esc(imageUrl)}">
    <meta property="og:image:alt" content="${esc(imageAlt || title)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="675">
${type === 'article' ? `    <meta property="article:published_time" content="${esc(published)}">\n    <meta property="article:author" content="${esc(AUTHOR)}">\n${tagsMeta}\n` : ''}    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${esc(imageUrl)}">
    <link rel="icon" type="image/svg+xml" href="/favicons/favicon.svg">
    <link rel="icon" type="image/png" href="/favicons/favicon-96x96.png" sizes="96x96">
    <link rel="apple-touch-icon" href="/favicons/apple-touch-icon.png" sizes="180x180">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    <style>${CSS}</style>
  </head>`
}

function header() {
  return `<header class="site-header">
      <div class="wrap header-inner">
        <a href="/" class="logo" aria-label="ptrianda, inicio">ptri<br>anda<span class="dot"></span></a>
        <nav>
          <a href="/#proyectos">Proyectos</a>
          <a href="/blog" class="nav-blog">Blog</a>
          <a href="mailto:pablotrianda@gmail.com" class="button">Escribime</a>
        </nav>
      </div>
    </header>`
}

function analytics() {
  return `<script>
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    </script>
    <script defer src="/_vercel/insights/script.js"></script>`
}

function share(post, canonical) {
  const url = encodeURIComponent(canonical)
  const text = encodeURIComponent(post.title)

  return `<div class="share">
          <span>Compartir</span>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://wa.me/?text=${text}%20${url}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="https://twitter.com/intent/tweet?text=${text}&amp;url=${url}" target="_blank" rel="noopener noreferrer">X</a>
          <button type="button" data-copy="${esc(canonical)}">Copiar link</button>
        </div>
        <script>
          document.querySelectorAll('[data-copy]').forEach(function (button) {
            button.addEventListener('click', function () {
              navigator.clipboard.writeText(button.dataset.copy).then(function () {
                button.textContent = '¡Copiado!'
                setTimeout(function () { button.textContent = 'Copiar link' }, 2000)
              }).catch(function () { window.prompt('Copiá el link:', button.dataset.copy) })
            })
          })
        </script>`
}

function footer() {
  return `<footer class="site-footer">
      <div class="wrap">
        <p>© ${new Date().getFullYear()} ${SITE_NAME} · Kerux. Desarrollo de software a medida.</p>
        <p><a href="mailto:pablotrianda@gmail.com">pablotrianda@gmail.com</a></p>
      </div>
    </footer>`
}

function renderPost(post) {
  const canonical = `${SITE_URL}/blog/${post.slug}`
  const title = `${post.title} | ${SITE_NAME}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [absolute(post.image)],
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: AUTHOR, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    keywords: post.tags.join(', ')
  }

  return `${head({
    title,
    description: post.description,
    canonical,
    image: post.image,
    imageAlt: post.imageAlt,
    type: 'article',
    published: post.date,
    tags: post.tags
  })}
  <body>
    ${header()}
    <main class="wrap">
      <article class="post">
        <a href="/blog" class="back">← Blog</a>
        <p class="eyebrow">${formatDate(post.date)}</p>
        <h1>${esc(post.title)}</h1>
        <p class="lead">${esc(post.description)}</p>
        ${post.image ? `<img class="cover" src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title)}" width="1200" height="675">` : ''}
        <div class="post-body">${post.html}</div>
        ${post.tags.length ? `<p class="tags">${post.tags.map((tag) => `<span>#${esc(tag)}</span>`).join(' ')}</p>` : ''}
        ${share(post, canonical)}
      </article>
    </main>
    ${footer()}
    ${analytics()}
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </body>
</html>
`
}

function renderIndex(posts) {
  const canonical = `${SITE_URL}/blog`
  const description = 'Notas sobre desarrollo de software, infraestructura y proyectos propios.'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `Blog | ${SITE_NAME}`,
    description,
    url: canonical,
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.date
    }))
  }

  return `${head({ title: `Blog | ${SITE_NAME}`, description, canonical })}
  <body>
    ${header()}
    <main class="wrap">
      <section class="blog-index">
        <p class="eyebrow">Blog</p>
        <h1>Notas de desarrollo e infraestructura</h1>
        <p class="lead">${description}</p>
        <div class="posts">
          ${posts.map((post) => `<a class="card" href="/blog/${post.slug}">
            ${post.image ? `<img src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title)}" width="1200" height="675" loading="lazy">` : ''}
            <div class="card-body">
              <p class="eyebrow">${formatDate(post.date)}</p>
              <h2>${esc(post.title)}</h2>
              <p>${esc(post.description)}</p>
              <span class="more">Leer →</span>
            </div>
          </a>`).join('\n')}
        </div>
      </section>
    </main>
    ${footer()}
    ${analytics()}
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </body>
</html>
`
}

const CSS = `
:root{--bg:#FBFAF5;--bg-soft:#F3F1E6;--text:#111111;--muted:#55554F;--line:#D9D6C6;--yellow:#FFD84A}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:5rem}
body{margin:0;background:var(--bg);color:var(--text);font-family:'Instrument Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}
h1,h2,h3{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.1;letter-spacing:-.02em}
.wrap{width:100%;max-width:1100px;margin:0 auto;padding:0 24px}
.site-header{position:sticky;top:0;z-index:10;background:rgba(251,250,245,.9);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.header-inner{display:flex;align-items:center;justify-content:space-between;height:80px}
.logo{font-family:'Bricolage Grotesque',system-ui,sans-serif;font-weight:700;text-transform:uppercase;line-height:.9;letter-spacing:-.05em;text-decoration:none;font-size:1.25rem}
.dot{display:inline-block;width:8px;height:8px;background:var(--text);margin-left:4px}
nav{display:flex;align-items:center;gap:28px;font-size:.875rem;font-weight:500}
nav a{text-decoration:none}
nav a:hover{text-decoration:underline;text-decoration-color:var(--yellow);text-decoration-thickness:2px;text-underline-offset:4px}
nav .button{background:var(--text);color:#fff;padding:10px 20px;border-radius:999px}
nav .button:hover{background:#2A2A2A;text-decoration:none}
main{padding-top:64px;padding-bottom:160px}
.eyebrow{font-size:.75rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6B63;margin:0 0 16px}
h1{font-size:clamp(2.2rem,5vw,3.75rem);margin:0 0 20px;max-width:22ch}
.lead{font-size:1.25rem;color:var(--muted);line-height:1.6;max-width:65ch;margin:0 0 40px}
.post{max-width:760px;margin:0 auto}
.back{display:inline-block;margin-bottom:32px;font-size:.875rem;font-weight:600;text-decoration:none}
.back:hover{text-decoration:underline;text-decoration-color:var(--yellow);text-decoration-thickness:2px;text-underline-offset:4px}
.cover{display:block;width:100%;height:auto;border-radius:12px;border:1px solid var(--line);margin:0 0 48px}
.post-body{font-size:1.125rem;line-height:1.75;color:#2A2A2A}
.post-body p{margin:0 0 1.25em}
.post-body>p:first-of-type{font-size:1.35rem;line-height:1.5;color:var(--text)}
.post-body h2{font-size:1.75rem;margin:2.5em 0 .75em}
.post-body h3{font-size:1.35rem;margin:2em 0 .5em}
.post-body ul,.post-body ol{padding-left:1.25em;margin:0 0 1.5em}
.post-body li{margin-bottom:.5em}
.post-body a{text-decoration:underline;text-decoration-color:var(--yellow);text-decoration-thickness:2px;text-underline-offset:3px}
.post-body strong{color:var(--text)}
.post-body blockquote{margin:1.5em 0;padding:1em 1.25em;border-left:4px solid var(--yellow);background:var(--bg-soft)}
.post-body code{background:var(--bg-soft);padding:.15em .35em;border-radius:4px;font-size:.9em}
.post-body pre{background:var(--text);color:#F3F1E6;padding:1.25em;border-radius:12px;overflow-x:auto}
.post-body pre code{background:none;padding:0;color:inherit}
.post-body img{max-width:100%;height:auto;border-radius:12px}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:48px;padding-top:24px;border-top:1px solid var(--line);color:#6B6B63;font-size:.875rem}
.share{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:32px;margin-bottom:24px}
.share span{font-size:.75rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6B63;margin-right:4px}
.share a,.share button{font:inherit;font-size:.875rem;font-weight:600;padding:9px 16px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--text);text-decoration:none;cursor:pointer}
.share a:hover,.share button:hover{background:var(--yellow);border-color:var(--text);text-decoration:none}
.blog-index{max-width:900px}
.blog-index .lead{margin-bottom:56px}
.posts{display:grid;gap:24px}
.card{display:grid;grid-template-columns:1fr;gap:0;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;text-decoration:none;transition:transform .2s,border-color .2s,box-shadow .2s}
.card:hover{transform:translateY(-4px);border-color:var(--text);box-shadow:0 20px 40px rgba(0,0,0,.08)}
.card img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
.card-body{padding:28px}
.card-body .eyebrow{margin-bottom:12px}
.card h2{font-size:1.5rem;margin:0 0 12px}
.card p{color:var(--muted);line-height:1.6;margin:0 0 20px}
.more{font-size:.875rem;font-weight:600}
.site-footer{border-top:1px solid var(--line);padding:28px 0;font-size:.8125rem;color:#6B6B63}
.site-footer .wrap{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center}
.site-footer p{margin:0}
.site-footer a{color:#55554F;text-decoration:none}
.site-footer a:hover{text-decoration:underline;text-decoration-color:var(--yellow);text-decoration-thickness:2px;text-underline-offset:3px}
@media(min-width:760px){.card{grid-template-columns:320px 1fr}.card img{height:100%;aspect-ratio:auto}}
@media(max-width:640px){nav a:not(.button):not(.nav-blog){display:none}main{padding-top:40px}.wrap{padding:0 20px}}
`

fs.mkdirSync(BLOG_OUT, { recursive: true })

const posts = fs
  .readdirSync(BLOG_SRC)
  .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
  .map((file) => parsePost(path.join(BLOG_SRC, file)))
  .sort((a, b) => b.date.localeCompare(a.date))

for (const post of posts) {
  const dir = path.join(BLOG_OUT, post.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), renderPost(post))
}

fs.writeFileSync(path.join(BLOG_OUT, 'index.html'), renderIndex(posts))

const missing = [
  path.join(BLOG_OUT, 'index.html'),
  ...posts.map((post) => path.join(BLOG_OUT, post.slug, 'index.html'))
].filter((file) => !fs.existsSync(file))

if (missing.length) throw new Error(`No se generaron: ${missing.join(', ')}`)

console.log(`Blog: ${posts.length} post(s) generado(s) en dist/blog`)
