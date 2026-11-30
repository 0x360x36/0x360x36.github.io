document.addEventListener('DOMContentLoaded', function () {
    const terminal = document.getElementById('terminal');
    // Output goes in the log (the only live region); the prompt sits outside it so
    // a screen reader announces the results, not every keystroke.
    const log = document.getElementById('terminal-log');
    const commandInput = document.createElement('input');
    commandInput.id = 'command-input';
    commandInput.setAttribute('aria-label', 'Terminal command input');
    commandInput.setAttribute('autocomplete', 'off');
    commandInput.spellcheck = false;

    // i18n.js runs first; fall back to Spanish if it ever goes missing.
    let t = window.I18N?.[document.documentElement.lang] ?? window.I18N?.es;
    if (!t) return;
    commandInput.setAttribute('aria-label', t.termInputLabel);

    let currentPrompt = null;
    let commandHistory = [];
    let historyIndex = 0;
    const sessionStart = Date.now();

    // Shipped products with their own domain; "open arphy" should leave the
    // portfolio, not land on a GitHub 404.
    const LIVE_SITES = {
        arphy: 'https://arphy.cl',
        'arphy.cl': 'https://arphy.cl',
        'www.arphy.cl': 'https://arphy.cl',
        myconova: 'https://myconova.cl',
        'myconova.cl': 'https://myconova.cl',
        aurora: 'https://aurorasys.cl',
        aurorasys: 'https://aurorasys.cl',
        'aurorasys.cl': 'https://aurorasys.cl',
    };

    // ── Helpers ────────────────────────────────────────────────────────────────

    function newPrompt(focus = true) {
        const prompt = document.createElement('div');
        prompt.className = 'prompt';
        const label = document.createElement('span');
        label.className = 'prompt-label';
        label.textContent = 'guest@0x360x36:~$ ';
        // Appending the input moves it out of the previous prompt, which is then dropped.
        prompt.append(label, commandInput);
        if (currentPrompt) currentPrompt.remove();
        currentPrompt = prompt;
        terminal.appendChild(prompt);
        commandInput.value = '';
        commandInput.disabled = false;
        commandInput.placeholder = t.termPlaceholder;
        scroll();
        if (focus) commandInput.focus();
    }

    function scroll() {
        terminal.scrollTop = terminal.scrollHeight;
    }

    // Output must land above the live prompt, never below it. The log is the
    // prompt's previous sibling, so appending to it is enough.
    function append(el) {
        log.appendChild(el);
        scroll();
        return el;
    }

    function print(text) {
        const div = document.createElement('div');
        div.className = 'output';
        div.textContent = text;
        return append(div);
    }

    function loadingLine(text) {
        return print(text);
    }

    function linkLine(items) {
        const div = document.createElement('div');
        div.className = 'output';
        items.forEach((item, i) => {
            if (i) div.appendChild(document.createTextNode('\n'));
            const a = document.createElement('a');
            a.href = item.href;
            a.textContent = item.text;
            if (item.blank) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            div.appendChild(a);
        });
        return append(div);
    }

    // Splits on whitespace but keeps "quoted arguments" together.
    function tokenize(input) {
        const out = input.match(/"([^"]*)"|'([^']*)'|\S+/g) || [];
        return out.map(t => t.replace(/^["']|["']$/g, ''));
    }

    // ── Command handler ────────────────────────────────────────────────────────

    async function executeCommand(rawCommand) {
        const parts = tokenize(rawCommand.trim());
        const cmd = (parts[0] || '').toLowerCase();
        const args = parts.slice(1);

        if (cmd === 'clear') {
            log.replaceChildren();
            newPrompt();
            return;
        }

        commandInput.disabled = true;
        const out = document.createElement('div');
        out.className = 'output';
        let isError = false;

        switch (cmd) {

            // ── Navigation ─────────────────────────────────────────────────────

            case 'projects':
            case 'work':
                out.textContent = t.tProjects;
                break;

            case 'stack':
                out.textContent = t.tStack;
                break;

            case 'experience':
                out.textContent = t.tExperience;
                break;

            case 'contact':
                linkLine([
                    { href: 'mailto:alonsso008@gmail.com', text: 'mailto:alonsso008@gmail.com' },
                    { href: 'https://www.linkedin.com/in/nimajnebs/', text: 'linkedin.com/in/nimajnebs', blank: true },
                    { href: 'https://github.com/0x360x36', text: 'github.com/0x360x36', blank: true },
                ]);
                break;

            case 'help':
            case 'man':
            case 'ayuda':
                out.textContent = t.tHelp;
                break;

            case '':
                out.textContent = '';
                break;

            case 'date':
                out.textContent = new Date().toLocaleString(document.documentElement.lang === 'es' ? 'es-CL' : 'en-US');
                break;

            case 'uptime': {
                const ms = Date.now() - sessionStart;
                const s = Math.floor(ms / 1000) % 60;
                const m = Math.floor(ms / 60000) % 60;
                const h = Math.floor(ms / 3600000);
                out.textContent = t.tSessionUptime(h, m, s);
                break;
            }

            // ── Info ───────────────────────────────────────────────────────────

            case 'whoami':
                out.textContent = t.tWhoami;
                break;

            case 'cv': {
                const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
                const link = document.createElement('a');
                link.href = `assets/Benjamin_Sepulveda_CV_${lang}.pdf`;
                link.download = `Benjamin_Sepulveda_CV_${lang}.pdf`;
                link.textContent = t.heroCv;
                out.appendChild(link);
                break;
            }

            case 'socials':
                linkLine([
                    { href: 'https://www.linkedin.com/in/nimajnebs/', text: 'LinkedIn', blank: true },
                    { href: 'https://github.com/0x360x36', text: 'GitHub', blank: true },
                    { href: 'mailto:alonsso008@gmail.com', text: 'Mail' },
                ]);
                break;

            case 'github': {
                const loading = loadingLine(t.tFetchingRepos);
                try {
                    const res = await fetch('https://api.github.com/users/0x360x36/repos?sort=updated&per_page=10');
                    const repos = await res.json();
                    loading.remove();
                    if (!Array.isArray(repos) || repos.length === 0) {
                        out.textContent = t.tNoRepos;
                        break;
                    }
                    const lines = repos.map(r =>
                        `  ${r.name.padEnd(32)} ★ ${String(r.stargazers_count).padStart(3)}  ${r.language ?? 'N/A'}`
                    ).join('\n');
                    out.textContent = `${t.tRepos(repos.length)}\n${lines}\n\n${t.tOpenTip}`;
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tReposError;
                }
                break;
            }

            case 'open': {
                const repo = args[0];
                if (!repo) { isError = true; out.textContent = t.tUsage('open <repo>'); break; }
                // Live products resolve to their own domain, anything else to GitHub;
                // bare domains and full URLs both work.
                const key = repo.toLowerCase();
                const url = /^https?:\/\//.test(repo)
                    ? repo
                    : LIVE_SITES[key] || `https://github.com/0x360x36/${encodeURIComponent(repo)}`;
                out.textContent = t.tOpening(url);
                window.open(url, '_blank', 'noopener,noreferrer');
                break;
            }

            // ── Encoding / Crypto ──────────────────────────────────────────────

            case 'base64': {
                const sub = args[0];
                const text = args.slice(1).join(' ');
                const usage = 'base64 encode <texto> | base64 decode <texto>';
                if (!sub || !text) { isError = true; out.textContent = t.tUsage(usage); break; }
                if (sub === 'encode') {
                    try { out.textContent = btoa(unescape(encodeURIComponent(text))); }
                    catch { isError = true; out.textContent = t.tEncodeError; }
                } else if (sub === 'decode') {
                    try { out.textContent = decodeURIComponent(escape(atob(text))); }
                    catch { isError = true; out.textContent = t.tBase64Error; }
                } else {
                    isError = true;
                    out.textContent = t.tUsage(usage);
                }
                break;
            }

            case 'hash': {
                const text = args.join(' ');
                if (!text) { isError = true; out.textContent = t.tUsage('hash <texto>'); break; }
                try {
                    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
                    const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
                    out.textContent = `sha256: ${hex}`;
                } catch {
                    isError = true;
                    out.textContent = t.tCryptoError;
                }
                break;
            }

            case 'rot13': {
                const text = args.join(' ');
                if (!text) { isError = true; out.textContent = t.tUsage('rot13 <texto>'); break; }
                out.textContent = text.replace(/[a-zA-Z]/g, c => {
                    const base = c <= 'Z' ? 65 : 97;
                    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
                });
                break;
            }

            // ── Network / OSINT ────────────────────────────────────────────────

            case 'ip': {
                const target = args[0];
                if (!target) { isError = true; out.textContent = t.tUsage('ip <dirección>'); break; }
                const loading = loadingLine(t.tQuerying(target));
                try {
                    const res = await fetch(`https://ip-api.com/json/${encodeURIComponent(target)}?fields=status,message,country,regionName,city,isp,org,as,query`);
                    const d = await res.json();
                    loading.remove();
                    if (d.status === 'fail') {
                        isError = true;
                        out.textContent = `Error: ${d.message}`;
                    } else {
                        out.textContent = `IP:      ${d.query}\nCountry: ${d.country}\nRegion:  ${d.regionName}\nCity:    ${d.city}\nISP:     ${d.isp}\nOrg:     ${d.org}\nAS:      ${d.as}`;
                    }
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tIpError;
                }
                break;
            }

            case 'nslookup': {
                const domain = args[0];
                if (!domain) { isError = true; out.textContent = t.tUsage('nslookup <dominio>'); break; }
                const loading = loadingLine(t.tResolving(domain));
                try {
                    const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`);
                    const d = await res.json();
                    loading.remove();
                    if (!d.Answer?.length) {
                        out.textContent = t.tNoARecords(domain);
                    } else {
                        const records = d.Answer.map(r => `  ${r.data.padEnd(18)} TTL: ${r.TTL}`).join('\n');
                        out.textContent = `${t.tARecords(domain)}\n${records}`;
                    }
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tDnsError;
                }
                break;
            }

            case 'whois': {
                const domain = args[0];
                if (!domain) { isError = true; out.textContent = t.tUsage('whois <dominio>'); break; }
                const loading = loadingLine(t.tFetchingWhois(domain));
                try {
                    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`);
                    const d = await res.json();
                    loading.remove();
                    const getEvent = action => d.events?.find(e => e.eventAction === action)?.eventDate?.slice(0, 10) ?? 'N/A';
                    const ns = d.nameservers?.map(n => `  ${n.ldhName}`).join('\n') ?? '  N/A';
                    out.textContent = `Domain:      ${d.ldhName ?? domain}
Status:      ${d.status?.join(', ') ?? 'N/A'}
Registered:  ${getEvent('registration')}
Updated:     ${getEvent('last changed')}
Expiry:      ${getEvent('expiration')}
Nameservers:\n${ns}`;
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tWhoisError(domain);
                }
                break;
            }

            case 'ssl': {
                const domain = args[0];
                if (!domain) { isError = true; out.textContent = t.tUsage('ssl <dominio>'); break; }
                const loading = loadingLine(t.tCheckingCerts(domain));
                try {
                    const res = await fetch(`https://crt.sh/?q=${encodeURIComponent(domain)}&output=json`);
                    const d = await res.json();
                    loading.remove();
                    if (!d?.length) { out.textContent = t.tNoCerts(domain); break; }
                    const lines = d.slice(0, 5).map(c => {
                        const ca = c.issuer_name?.match(/O=([^,]+)/)?.[1]?.trim() ?? 'Unknown CA';
                        return `  [${c.not_before?.slice(0, 10)} → ${c.not_after?.slice(0, 10)}]  ${ca}`;
                    }).join('\n');
                    out.textContent = `${t.tLatestCerts(domain)}\n${lines}`;
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tCertError(domain);
                }
                break;
            }

            case 'cve': {
                const cveId = args[0]?.toUpperCase();
                if (!cveId) { isError = true; out.textContent = t.tUsage('cve <CVE-ID>  (ej: cve CVE-2021-44228)'); break; }
                const loading = loadingLine(t.tFetchingCve(cveId));
                try {
                    const res = await fetch(`https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${encodeURIComponent(cveId)}`);
                    const data = await res.json();
                    loading.remove();
                    const vuln = data.vulnerabilities?.[0]?.cve;
                    if (!vuln) { out.textContent = t.tCveNotFound(cveId); break; }
                    const desc = vuln.descriptions?.find(e => e.lang === 'en')?.value ?? t.tNoDescription;
                    const m = vuln.metrics;
                    const cvss = m?.cvssMetricV31?.[0]?.cvssData ?? m?.cvssMetricV30?.[0]?.cvssData ?? m?.cvssMetricV2?.[0]?.cvssData;
                    const score = cvss ? `${cvss.baseScore} ${cvss.baseSeverity ?? ''}`.trim() : 'N/A';
                    out.textContent = `ID:          ${vuln.id}
Published:   ${vuln.published?.slice(0, 10) ?? 'N/A'}
CVSS Score:  ${score}
Description: ${desc}`;
                } catch {
                    loading.remove();
                    isError = true;
                    out.textContent = t.tCveError(cveId);
                }
                break;
            }

            default:
                isError = true;
                out.textContent = t.tCmdNotFound(cmd);
        }

        if (isError) out.classList.add('error');
        if (out.textContent || out.childNodes.length) append(out);
        newPrompt();
    }

    // ── Init ───────────────────────────────────────────────────────────────────

    function boot() {
        log.replaceChildren();
        currentPrompt = null;
        print('Last login: ' + new Date().toLocaleDateString(document.documentElement.lang === 'es' ? 'es-CL' : 'en-US') + ' from 0x360x36.github.io');
        print(t.termWelcome);
        newPrompt(false);
    }

    boot();

    // Language switch re-renders the log; no focus so the page doesn't jump to the shell.
    document.addEventListener('langchange', function (event) {
        t = event.detail.t;
        commandInput.setAttribute('aria-label', t.termInputLabel);
        boot();
    });

    commandInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const command = commandInput.value;
            if (command.trim()) {
                commandHistory.push(command);
                // Echo the submitted line so the log stays readable after submitting.
                const echo = document.createElement('div');
                echo.className = 'output';
                echo.textContent = 'guest@0x360x36:~$ ' + command;
                append(echo);
            }
            historyIndex = commandHistory.length;
            executeCommand(command);
        } else if (event.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                commandInput.value = commandHistory[historyIndex];
                event.preventDefault();
            }
        } else if (event.key === 'ArrowDown') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                commandInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                commandInput.value = '';
            }
            event.preventDefault();
        } else if (event.key === 'l' && event.ctrlKey) {
            event.preventDefault();
            log.replaceChildren();
            newPrompt();
        }
    });

    // Clicking anywhere in the console focuses the prompt, not the whole page.
    terminal.addEventListener('click', () => commandInput.focus());
});
