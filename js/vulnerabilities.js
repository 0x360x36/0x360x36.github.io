// Search page and entry pages for /vulnerabilities. Entries are the .md files in
// that folder (e.g. CVE-2018-4878.md), discovered through the GitHub API on the
// live site; each entry lives at /vulnerabilities/<id>.
// Optional front matter: title, severity, cvss, published, tags, description.
(function (root) {
    'use strict';

    const REPO = '0x360x36/0x360x36.github.io';
    const BRANCH = 'main';
    const DIR = 'vulnerabilities';

    function normalize(text) {
        return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function stripMd(text) {
        return String(text)
            .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/`([^`]+)`/g, '$1')
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/__([^_]+)__/g, '$1')
            .replace(/[*_~]/g, '')
            .replace(/^>\s?/gm, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function parseMeta(raw) {
        const meta = {};
        raw.split(/\r?\n/).forEach(line => {
            const match = line.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
            if (!match) return;
            let value = match[2].trim().replace(/^["']|["']$/g, '');
            if (/^\[.*\]$/.test(value)) {
                value = value.slice(1, -1).split(',')
                    .map(v => v.trim().replace(/^["']|["']$/g, ''))
                    .filter(Boolean);
            }
            meta[match[1].toLowerCase()] = value;
        });
        return meta;
    }

    function parseDoc(fileName, markdown) {
        let body = String(markdown).replace(/\r\n?/g, '\n');
        let meta = {};
        const fm = body.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
        if (fm) {
            const lines = fm[1].split('\n');
            if (lines.every(line => !line.trim() || /^\s*[\w-]+\s*:/.test(line))) {
                meta = parseMeta(fm[1]);
                body = body.slice(fm[0].length);
            }
        }

        const id = fileName.replace(/\.md$/i, '');
        const h1 = body.match(/^#\s+(.+)$/m);
        const title = (meta.title ? String(meta.title) : '') || (h1 ? stripMd(h1[1]) : id);

        const tags = Array.isArray(meta.tags)
            ? meta.tags.map(String)
            : typeof meta.tags === 'string' && meta.tags
                ? meta.tags.split(',').map(v => v.trim()).filter(Boolean)
                : [];

        const cvss = meta.cvss !== undefined ? String(meta.cvss) : '';
        const score = parseFloat(cvss);
        const derived = Number.isFinite(score)
            ? (score >= 9 ? 'critical' : score >= 7 ? 'high' : score >= 4 ? 'medium' : 'low')
            : '';
        const level = String(meta.severity || derived).toLowerCase();
        const badge = level ? [level.toUpperCase(), cvss].filter(Boolean).join(' · ') : '';

        let excerpt = typeof meta.description === 'string' ? meta.description : '';
        if (!excerpt) {
            const plain = body.replace(/```[\s\S]*?```/g, '');
            const candidate = plain.split('\n').find(line => {
                const l = line.trim();
                return l && !/^(#|>|[-*+]\s|\d+[.)]\s|\||!\[|---)/.test(l);
            });
            excerpt = candidate ? stripMd(candidate) : '';
        }
        if (excerpt.length > 180) excerpt = excerpt.slice(0, 177).trimEnd() + '…';

        const haystack = normalize([
            id, title, excerpt, tags.join(' '), body, meta.severity || '', cvss
        ].join('\n'));

        return {
            id, title, body, meta, tags, excerpt,
            level: level || 'unknown',
            badge,
            date: String(meta.published || meta.date || ''),
            updated: String(meta.updated || meta.published || meta.date || ''),
            updatedAt: '',
            haystack
        };
    }

    function inlineMd(text) {
        let out = escapeHtml(text);
        const codes = [];
        out = out.replace(/`([^`]+)`/g, (_, code) => {
            codes.push(code);
            return `\u0000${codes.length - 1}\u0000`;
        });
        out = out.replace(/!\[([^\]]*)\]\([^)\s]+\)/g, '$1');
        out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
            const target = url.replace(/&amp;/g, '&').trim();
            if (!/^(https?:|mailto:|#|\.|\/(?!\/))/i.test(target)) return label;
            const external = /^https?:/i.test(target);
            return `<a href="${url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
        });
        out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
        out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
        out = out.replace(/(^|[\s(])_([^_\n]+)_/g, '$1<em>$2</em>');
        return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
    }

    // shortcut: headings, lists, code, quotes, links and emphasis; no tables or nested lists — extend if entries need them.
    function renderMarkdown(markdown) {
        const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
        let html = '';
        let para = [];
        let list = null;

        const flushPara = () => {
            if (para.length) {
                html += `<p>${inlineMd(para.join(' '))}</p>`;
                para = [];
            }
        };
        const closeList = () => {
            if (list) {
                html += `</${list}>`;
                list = null;
            }
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (/^```/.test(line)) {
                flushPara(); closeList();
                const code = [];
                i++;
                while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
                html += `<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`;
                continue;
            }
            const heading = line.match(/^(#{1,6})\s+(.*)$/);
            if (heading) {
                flushPara(); closeList();
                const level = Math.min(heading[1].length, 6);
                html += `<h${level}>${inlineMd(heading[2])}</h${level}>`;
                continue;
            }
            if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
                flushPara(); closeList();
                html += '<hr>';
                continue;
            }
            if (/^>\s?/.test(line)) {
                flushPara(); closeList();
                const quote = [];
                while (i < lines.length && /^>\s?/.test(lines[i])) {
                    quote.push(lines[i].replace(/^>\s?/, ''));
                    i++;
                }
                i--;
                html += `<blockquote><p>${inlineMd(quote.join(' '))}</p></blockquote>`;
                continue;
            }
            const ul = line.match(/^\s*[-*+]\s+(.*)$/);
            const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
            if (ul || ol) {
                flushPara();
                const type = ul ? 'ul' : 'ol';
                if (list !== type) {
                    closeList();
                    html += `<${type}>`;
                    list = type;
                }
                html += `<li>${inlineMd((ul || ol)[1])}</li>`;
                continue;
            }
            if (!line.trim()) {
                flushPara(); closeList();
                continue;
            }
            para.push(line.trim());
        }
        flushPara(); closeList();
        return html;
    }

    function matchesQuery(item, query) {
        const tokens = normalize(query).trim().split(/\s+/).filter(Boolean);
        return tokens.every(token => item.haystack.includes(token));
    }

    function pad2(value) {
        return String(value).padStart(2, '0');
    }

    // Precise last-update time when known (git commit), else the front matter date.
    function formatStamp(value, withTime) {
        const text = String(value || '').trim();
        if (!text) return '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
        const date = new Date(text);
        if (Number.isNaN(date.getTime())) return text;
        const day = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
        return withTime ? `${day} ${pad2(date.getHours())}:${pad2(date.getMinutes())}` : day;
    }

    function updatedStamp(item) {
        return item.updatedAt || item.updated || item.date || '';
    }

    function updatedTime(item) {
        const value = updatedStamp(item);
        if (!value) return 0;
        if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return Date.parse(value + 'T00:00:00Z');
        const time = Date.parse(value);
        return Number.isFinite(time) ? time : 0;
    }

    function matchesDate(item, from, to) {
        if (!from && !to) return true;
        const day = formatStamp(updatedStamp(item), false);
        if (!day) return false;
        return (!from || day >= from) && (!to || day <= to);
    }

    function sortItems(items) {
        return items.sort((a, b) =>
            updatedTime(b) - updatedTime(a) ||
            b.id.localeCompare(a.id, undefined, { numeric: true, sensitivity: 'base' })
        );
    }

    function isEntryName(name) {
        return /\.md$/i.test(name) && !/^readme\.md$/i.test(name);
    }

    function decodePart(value) {
        try { return decodeURIComponent(value); } catch (e) { return value; }
    }

    // Entry id requested by a pretty path (/vulnerabilities/<id>) or by the
    // query the 404 fallback uses (?cve=<id>).
    function requestedId(pathname, search) {
        const query = String(search || '').match(/[?&]cve=([^&]*)/);
        if (query) return decodePart(query[1].replace(/\+/g, ' ')).trim();
        const match = String(pathname || '').match(/\/vulnerabilities\/([^/]+)\/?$/i);
        if (!match) return '';
        const id = decodePart(match[1]).trim();
        return /^index(\.html)?$/i.test(id) ? '' : id;
    }

    async function listFiles() {
        const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
        if (local) {
            try {
                // dev.sh writes this listing; the live site has no directory index.
                const res = await fetch('index.json', { cache: 'no-store' });
                if (res.ok) {
                    const names = await res.json();
                    if (Array.isArray(names)) {
                        return names
                            .map(entry => typeof entry === 'string' ? { name: entry } : entry)
                            .filter(entry => entry && isEntryName(entry.name))
                            .map(entry => ({
                                name: entry.name,
                                url: './' + encodeURIComponent(entry.name),
                                updatedAt: entry.updatedAt || ''
                            }));
                    }
                }
            } catch (e) {}
        }
        const api = `https://api.github.com/repos/${REPO}/contents/${DIR}?ref=${BRANCH}`;
        const res = await fetch(api, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
        const payload = await res.json();
        if (!Array.isArray(payload)) throw new Error('Unexpected GitHub API response');
        return payload
            .filter(entry => entry.type === 'file' && isEntryName(entry.name))
            .map(entry => ({
                name: entry.name,
                url: entry.download_url || `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${DIR}/${encodeURIComponent(entry.name)}`,
                sha: entry.sha || ''
            }));
    }

    function readTimeCache() {
        try { return JSON.parse(localStorage.getItem('vuln-updated') || '{}') || {}; } catch { return {}; }
    }

    function writeTimeCache(cache) {
        try { localStorage.setItem('vuln-updated', JSON.stringify(cache)); } catch {}
    }

    // shortcut: one commits API call per uncached file (cached by blob sha in localStorage); move to a build step if rate limits bite.
    async function resolveUpdatedAt(file, cache) {
        if (file.updatedAt) return file.updatedAt;
        if (file.sha && cache[file.sha]) return cache[file.sha];
        const path = encodeURIComponent(`${DIR}/${file.name}`);
        const res = await fetch(`https://api.github.com/repos/${REPO}/commits?path=${path}&per_page=1`, {
            headers: { Accept: 'application/vnd.github+json' }
        });
        if (!res.ok) throw new Error(`GitHub API commits: ${res.status}`);
        const payload = await res.json();
        const commit = Array.isArray(payload) && payload[0] && payload[0].commit;
        const stamp = commit ? (commit.committer?.date || commit.author?.date || '') : '';
        if (!stamp) throw new Error(`No commit for ${file.name}`);
        if (file.sha) cache[file.sha] = stamp;
        return stamp;
    }

    async function loadEntries() {
        const files = await listFiles();
        const cache = readTimeCache();
        const settled = await Promise.allSettled(files.map(async file => {
            const [res, stamp] = await Promise.all([
                fetch(file.url, { cache: 'no-cache' }),
                resolveUpdatedAt(file, cache).catch(err => {
                    console.error('Updated time skipped:', err);
                    return '';
                })
            ]);
            if (!res.ok) throw new Error(`${file.name}: ${res.status}`);
            const entry = parseDoc(file.name, await res.text());
            if (stamp) entry.updatedAt = stamp;
            return entry;
        }));
        writeTimeCache(cache);
        const entries = [];
        settled.forEach(result => {
            if (result.status === 'fulfilled') entries.push(result.value);
            else console.warn('Vulnerability skipped:', result.reason);
        });
        if (files.length && !entries.length) throw new Error('No entries could be loaded');
        return entries;
    }

    function initTheme() {
        const button = document.getElementById('theme-toggle');
        if (!button) return;
        const sync = () => {
            const dark = document.documentElement.dataset.theme === 'dark';
            button.textContent = dark ? '☀' : '☾';
            button.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
            button.title = button.getAttribute('aria-label');
        };
        button.addEventListener('click', () => {
            const dark = document.documentElement.dataset.theme !== 'dark';
            document.documentElement.dataset.theme = dark ? 'dark' : 'light';
            try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
            sync();
        });
        sync();
        matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
            let saved = null;
            try { saved = localStorage.getItem('theme'); } catch (e) {}
            if (saved) return;
            document.documentElement.dataset.theme = event.matches ? 'dark' : 'light';
            sync();
        });
    }

    function initSearch() {
        const list = document.getElementById('vuln-list');
        const input = document.getElementById('vuln-query');
        const status = document.getElementById('vuln-status');
        const retry = document.getElementById('vuln-retry');
        const form = document.getElementById('vuln-search-form');
        const fromInput = document.getElementById('vuln-from');
        const toInput = document.getElementById('vuln-to');
        const back = document.getElementById('vuln-back');
        if (!list || !input || !status || !retry) return;

        let items = [];
        const requested = requestedId(location.pathname, location.search);

        function entryMeta(item) {
            const top = document.createElement('span');
            top.className = 'vuln-top';
            const id = document.createElement('span');
            id.className = 'vuln-id';
            id.textContent = item.id;
            top.append(id);
            if (item.badge) {
                const badge = document.createElement('span');
                badge.className = 'vuln-badge';
                badge.dataset.level = item.level;
                badge.textContent = item.badge;
                top.append(badge);
            }
            const stamp = updatedStamp(item);
            if (stamp) {
                const date = document.createElement('span');
                date.className = 'vuln-date';
                date.textContent = formatStamp(stamp, true);
                date.title = 'Última actualización';
                top.append(date);
            }
            return top;
        }

        function entryTags(item) {
            const tags = document.createElement('span');
            tags.className = 'vuln-tags';
            item.tags.forEach(tag => {
                const chip = document.createElement('span');
                chip.textContent = tag;
                tags.append(chip);
            });
            return tags;
        }

        function renderList() {
            list.replaceChildren();
            items.forEach(item => {
                const card = document.createElement('a');
                card.className = 'vuln-card';
                card.href = './?cve=' + encodeURIComponent(item.id);

                const title = document.createElement('span');
                title.className = 'vuln-title';
                title.textContent = item.title;

                card.append(entryMeta(item), title);
                if (item.excerpt) {
                    const excerpt = document.createElement('span');
                    excerpt.className = 'vuln-excerpt';
                    excerpt.textContent = item.excerpt;
                    card.append(excerpt);
                }
                if (item.tags.length) card.append(entryTags(item));
                item.el = card;
                list.append(card);
            });
        }

        function renderDetail(item) {
            const article = document.createElement('article');
            article.className = 'vuln-detail';
            const head = document.createElement('header');
            head.className = 'vuln-detail-head';
            const title = document.createElement('h2');
            title.className = 'vuln-detail-title';
            title.textContent = item.title;
            head.append(entryMeta(item), title);
            if (item.tags.length) head.append(entryTags(item));
            const body = document.createElement('div');
            body.className = 'vuln-body';
            // renderMarkdown escapes raw HTML and rejects unsafe link schemes.
            body.innerHTML = renderMarkdown(item.body);
            article.append(head, body);
            list.replaceChildren(article);
        }

        function applyFilter() {
            const query = input.value;
            const from = fromInput ? fromInput.value : '';
            const to = toInput ? toInput.value : '';
            const filtering = Boolean(query.trim() || from || to);
            let visible = 0;
            items.forEach(item => {
                const show = matchesQuery(item, query) && matchesDate(item, from, to);
                item.el.hidden = !show;
                if (show) visible++;
            });
            const total = items.length;
            if (!total) return;
            if (!filtering) {
                status.textContent = `${total} vulnerabilidad${total === 1 ? '' : 'es'} en el repositorio.`;
            } else if (!visible) {
                status.textContent = 'Sin resultados para los filtros.';
            } else {
                status.textContent = `Mostrando ${visible} de ${total} vulnerabilidad${total === 1 ? '' : 'es'}.`;
            }
        }

        async function load() {
            retry.hidden = true;
            status.textContent = 'Cargando vulnerabilidades…';
            list.replaceChildren();
            try {
                items = sortItems(await loadEntries());
                if (requested) {
                    if (back) back.hidden = false;
                    if (form) form.hidden = true;
                    const item = items.find(entry => normalize(entry.id) === normalize(requested));
                    if (!item) {
                        status.textContent = `No se encontró la vulnerabilidad «${requested}».`;
                        return;
                    }
                    renderDetail(item);
                    document.title = `${item.id} — Vulnerabilidades — 0x360x36`;
                    status.textContent = '';
                    // Give the entry its clean URL once it resolves.
                    try { history.replaceState(null, '', './' + encodeURIComponent(item.id)); } catch (e) {}
                    return;
                }
                renderList();
                if (!items.length) {
                    status.textContent = 'Todavía no hay vulnerabilidades en el repositorio.';
                    return;
                }
                applyFilter();
            } catch (err) {
                console.error(err);
                items = [];
                status.textContent = 'No se pudo cargar la lista de vulnerabilidades.';
                retry.hidden = false;
            }
        }

        input.addEventListener('input', applyFilter);
        if (fromInput) fromInput.addEventListener('input', applyFilter);
        if (toInput) toInput.addEventListener('input', applyFilter);
        if (form) form.addEventListener('submit', event => event.preventDefault());
        retry.addEventListener('click', load);
        document.addEventListener('keydown', event => {
            const tag = document.activeElement?.tagName || '';
            if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) {
                event.preventDefault();
                input.focus();
            }
        });
        load();
    }

    root.VulnSearch = { normalize, parseDoc, renderMarkdown, matchesQuery, matchesDate, sortItems, isEntryName, requestedId, formatStamp, updatedTime };

    if (typeof document !== 'undefined') {
        document.addEventListener('DOMContentLoaded', () => {
            initTheme();
            initSearch();
        });
    }
})(typeof window !== 'undefined' ? window : globalThis);
