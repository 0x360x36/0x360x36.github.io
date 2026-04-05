document.addEventListener('DOMContentLoaded', function () {
    const terminal = document.getElementById('terminal');
    terminal.style.display = 'flex';
    terminal.style.flexDirection = 'column';

    const commandInput = document.createElement('input');
    commandInput.id = 'command-input';
    commandInput.setAttribute('aria-label', 'Terminal command input');

    let currentIP = 'unknown';
    let currentPrompt;
    let commandHistory = [];
    let historyIndex = -1;
    const sessionStart = Date.now();

    // ── Helpers ────────────────────────────────────────────────────────────────

    function createPrompt(ip) {
        const promptDiv = document.createElement('div');
        promptDiv.className = 'prompt';
        promptDiv.textContent = ip + '@0x360x36.github.io:~$ ';
        commandInput.placeholder = 'type "help"';
        promptDiv.appendChild(commandInput);
        return promptDiv;
    }

    function appendOutput(outputDiv) {
        terminal.appendChild(outputDiv);
        terminal.scrollTop = terminal.scrollHeight;
        currentPrompt = createPrompt(currentIP);
        terminal.appendChild(currentPrompt);
        commandInput.disabled = false;
        commandInput.focus();
    }

    function loadingLine(text) {
        const div = document.createElement('div');
        div.className = 'output';
        div.textContent = text;
        terminal.appendChild(div);
        return div;
    }

    function getExternalIP(callback) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        fetch('https://api.ipify.org?format=json', { signal: controller.signal })
            .then(r => r.json())
            .then(d => { clearTimeout(timeout); callback(d.ip); })
            .catch(() => { clearTimeout(timeout); callback('unknown'); });
    }

    // ── Command handler ────────────────────────────────────────────────────────

    async function executeCommand(rawCommand) {
        const parts = rawCommand.trim().split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (cmd === 'clear') {
            terminal.innerHTML = '';
            currentPrompt = createPrompt(currentIP);
            terminal.appendChild(currentPrompt);
            commandInput.focus();
            return;
        }

        commandInput.disabled = true;
        const out = document.createElement('div');
        out.className = 'output';

        switch (cmd) {

            // ── System ─────────────────────────────────────────────────────────

            case 'help':
                out.textContent = `
    System
    \t- help                    Display this message.
    \t- clear                   Clear the terminal.
    \t- date                    Current date and time.
    \t- uptime                  Session duration.

    Info
    \t- whoami                  About me.
    \t- cv                      Download CV (PDF).
    \t- socials                 Social links.
    \t- github                  List public repositories.
    \t- open <repo>             Open a repo on GitHub.

    Encoding / Crypto
    \t- base64 encode <text>    Encode text to Base64.
    \t- base64 decode <text>    Decode Base64 text.
    \t- hash <text>             SHA-256 hash (Web Crypto).
    \t- rot13 <text>            ROT13 cipher.

    Network / OSINT
    \t- ip <address>            Geolocation and ASN info.
    \t- nslookup <domain>       DNS A record lookup.
    \t- whois <domain>          RDAP registration info.
    \t- ssl <domain>            Certificate transparency log.
    \t- cve <CVE-ID>            CVE details from NVD.
                `;
                break;

            case '':
                out.textContent = '';
                break;

            case 'date':
                out.textContent = new Date().toString();
                break;

            case 'uptime': {
                const ms = Date.now() - sessionStart;
                const s = Math.floor(ms / 1000) % 60;
                const m = Math.floor(ms / 60000) % 60;
                const h = Math.floor(ms / 3600000);
                out.textContent = `Session uptime: ${h}h ${m}m ${s}s`;
                break;
            }

            // ── Info ───────────────────────────────────────────────────────────

            case 'whoami':
                out.textContent = `Benjamin Sepulveda
Security researcher & developer
Studying at DuocUC — Chile
Interests: reverse engineering, exploit dev, web security`;
                break;

            case 'cv': {
                const link = document.createElement('a');
                link.href = 'assets/CV3.pdf';
                link.download = 'Benjamin_Sepulveda_CV.pdf';
                link.textContent = 'Download CV\nsha256: 2bf5119dd59d0dcda0b37136e077bf17f49509fce9f5763f01e9e8700846d348';
                out.appendChild(link);
                break;
            }

            case 'socials': {
                const items = [
                    { href: 'https://www.linkedin.com/in/nimajnebs/', text: 'LinkedIn', blank: true },
                    { href: 'https://github.com/0x360x36', text: 'GitHub', blank: true },
                    { href: 'mailto:benj.sepulvedas@duocuc.cl', text: 'Mail', blank: false },
                ];
                items.forEach((item, i) => {
                    const a = document.createElement('a');
                    a.href = item.href;
                    a.textContent = item.text;
                    if (item.blank) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
                    out.appendChild(a);
                    if (i < items.length - 1) out.appendChild(document.createTextNode('\n'));
                });
                break;
            }

            case 'github': {
                const loading = loadingLine('Fetching repositories from GitHub...');
                try {
                    const res = await fetch('https://api.github.com/users/0x360x36/repos?sort=updated&per_page=10');
                    const repos = await res.json();
                    loading.remove();
                    if (!Array.isArray(repos) || repos.length === 0) {
                        out.textContent = 'No public repositories found.';
                        break;
                    }
                    const lines = repos.map(r =>
                        `  ${r.name.padEnd(32)} ★ ${String(r.stargazers_count).padStart(3)}  ${r.language ?? 'N/A'}`
                    ).join('\n');
                    out.textContent = `Public repositories (${repos.length}):\n${lines}\n\nUse: open <repo-name> to visit on GitHub`;
                } catch {
                    loading.remove();
                    out.textContent = 'Error: could not fetch GitHub repositories';
                }
                break;
            }

            case 'open': {
                const repo = args[0];
                if (!repo) { out.textContent = 'Usage: open <repo-name>'; break; }
                const url = `https://github.com/0x360x36/${repo}`;
                out.textContent = `Opening ${url}...`;
                window.open(url, '_blank', 'noopener,noreferrer');
                break;
            }

            // ── Encoding / Crypto ──────────────────────────────────────────────

            case 'base64': {
                const sub = args[0];
                const text = args.slice(1).join(' ');
                if (!sub || !text) { out.textContent = 'Usage: base64 encode <text> | base64 decode <text>'; break; }
                if (sub === 'encode') {
                    try { out.textContent = btoa(unescape(encodeURIComponent(text))); }
                    catch { out.textContent = 'Error: could not encode text'; }
                } else if (sub === 'decode') {
                    try { out.textContent = decodeURIComponent(escape(atob(text))); }
                    catch { out.textContent = 'Error: invalid Base64 string'; }
                } else {
                    out.textContent = 'Usage: base64 encode <text> | base64 decode <text>';
                }
                break;
            }

            case 'hash': {
                const text = args.join(' ');
                if (!text) { out.textContent = 'Usage: hash <text>'; break; }
                try {
                    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
                    const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
                    out.textContent = `sha256: ${hex}`;
                } catch {
                    out.textContent = 'Error: Web Crypto API unavailable';
                }
                break;
            }

            case 'rot13': {
                const text = args.join(' ');
                if (!text) { out.textContent = 'Usage: rot13 <text>'; break; }
                out.textContent = text.replace(/[a-zA-Z]/g, c => {
                    const base = c <= 'Z' ? 65 : 97;
                    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
                });
                break;
            }

            // ── Network / OSINT ────────────────────────────────────────────────

            case 'ip': {
                const target = args[0];
                if (!target) { out.textContent = 'Usage: ip <address>'; break; }
                const loading = loadingLine(`Querying ${target}...`);
                try {
                    const res = await fetch(`https://ip-api.com/json/${target}?fields=status,message,country,regionName,city,isp,org,as,query`);
                    const d = await res.json();
                    loading.remove();
                    out.textContent = d.status === 'fail'
                        ? `Error: ${d.message}`
                        : `IP:      ${d.query}\nCountry: ${d.country}\nRegion:  ${d.regionName}\nCity:    ${d.city}\nISP:     ${d.isp}\nOrg:     ${d.org}\nAS:      ${d.as}`;
                } catch {
                    loading.remove();
                    out.textContent = 'Error: could not reach ip-api.com';
                }
                break;
            }

            case 'nslookup': {
                const domain = args[0];
                if (!domain) { out.textContent = 'Usage: nslookup <domain>'; break; }
                const loading = loadingLine(`Resolving ${domain}...`);
                try {
                    const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`);
                    const d = await res.json();
                    loading.remove();
                    if (!d.Answer?.length) {
                        out.textContent = `No A records found for ${domain}`;
                    } else {
                        const records = d.Answer.map(r => `  ${r.data.padEnd(18)} TTL: ${r.TTL}`).join('\n');
                        out.textContent = `A records for ${domain}:\n${records}`;
                    }
                } catch {
                    loading.remove();
                    out.textContent = 'Error: DNS lookup failed';
                }
                break;
            }

            case 'whois': {
                const domain = args[0];
                if (!domain) { out.textContent = 'Usage: whois <domain>'; break; }
                const loading = loadingLine(`Fetching WHOIS for ${domain}...`);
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
                    out.textContent = `Error: RDAP lookup failed for ${domain}`;
                }
                break;
            }

            case 'ssl': {
                const domain = args[0];
                if (!domain) { out.textContent = 'Usage: ssl <domain>'; break; }
                const loading = loadingLine(`Checking certificates for ${domain}...`);
                try {
                    const res = await fetch(`https://crt.sh/?q=${encodeURIComponent(domain)}&output=json`);
                    const d = await res.json();
                    loading.remove();
                    if (!d?.length) { out.textContent = `No certificates found for ${domain}`; break; }
                    const lines = d.slice(0, 5).map(c => {
                        const ca = c.issuer_name?.match(/O=([^,]+)/)?.[1]?.trim() ?? 'Unknown CA';
                        return `  [${c.not_before?.slice(0, 10)} → ${c.not_after?.slice(0, 10)}]  ${ca}`;
                    }).join('\n');
                    out.textContent = `Latest 5 certificates for ${domain}:\n${lines}`;
                } catch {
                    loading.remove();
                    out.textContent = `Error: certificate lookup failed for ${domain}`;
                }
                break;
            }

            case 'cve': {
                const cveId = args[0]?.toUpperCase();
                if (!cveId) { out.textContent = 'Usage: cve <CVE-ID>  (e.g. cve CVE-2021-44228)'; break; }
                const loading = loadingLine(`Fetching ${cveId} from NVD...`);
                try {
                    const res = await fetch(`https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${cveId}`);
                    const data = await res.json();
                    loading.remove();
                    const vuln = data.vulnerabilities?.[0]?.cve;
                    if (!vuln) { out.textContent = `CVE not found: ${cveId}`; break; }
                    const desc = vuln.descriptions?.find(e => e.lang === 'en')?.value ?? 'No description';
                    const m = vuln.metrics;
                    const cvss = m?.cvssMetricV31?.[0]?.cvssData ?? m?.cvssMetricV30?.[0]?.cvssData ?? m?.cvssMetricV2?.[0]?.cvssData;
                    const score = cvss ? `${cvss.baseScore} ${cvss.baseSeverity ?? ''}`.trim() : 'N/A';
                    out.textContent = `ID:          ${vuln.id}
Published:   ${vuln.published?.slice(0, 10) ?? 'N/A'}
CVSS Score:  ${score}
Description: ${desc}`;
                } catch {
                    loading.remove();
                    out.textContent = `Error: could not fetch ${cveId} from NVD`;
                }
                break;
            }

            default:
                out.textContent = `Command not found: ${cmd}. Type "help" for available commands.`;
        }

        appendOutput(out);
    }

    // ── Init ───────────────────────────────────────────────────────────────────

    getExternalIP(ip => {
        currentIP = ip;
        currentPrompt = createPrompt(ip);
        terminal.appendChild(currentPrompt);
        commandInput.focus();
    });

    commandInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const command = commandInput.value;
            commandInput.value = '';
            if (command.trim()) commandHistory.push(command);
            historyIndex = commandHistory.length;
            executeCommand(command);
        } else if (event.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                commandInput.value = commandHistory[historyIndex];
            }
        } else if (event.key === 'ArrowDown') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                commandInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                commandInput.value = '';
            }
        }
    });

    document.body.addEventListener('click', function () {
        commandInput.focus();
    });
});
