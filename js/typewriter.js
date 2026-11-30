// Types the description under the name, character by character, right after
// load. That paragraph is the page's one piece of prose; everything else stays
// instant. Skipped entirely when motion is off.
document.addEventListener('DOMContentLoaded', function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Print and no-JS crawlers get the finished paragraph, never a half-typed one.
    if (matchMedia('print').matches) return;

    const el = document.querySelector('main .hero .lead');
    if (!el) return;

    // Reveals the first `progress` (0..1) of the copy across its text nodes.
    function reveal(nodes, progress) {
        let budget = Math.floor(nodes.reduce((sum, n) => sum + n.text.length, 0) * progress);
        nodes.forEach(n => {
            const shown = Math.max(0, Math.min(n.text.length, budget));
            budget -= shown;
            n.node.nodeValue = n.text.slice(0, shown);
        });
    }

    // Self-check: 0 shows nothing, 1 shows all, half stops mid-copy.
    (function () {
        const nodes = [{ text: 'ab', node: {} }, { text: 'cd', node: {} }];
        const joined = () => nodes.map(n => n.node.nodeValue).join('');
        reveal(nodes, 0);
        console.assert(joined() === '', 'typewriter: progress 0');
        reveal(nodes, 0.5);
        console.assert(joined() === 'ab', 'typewriter: progress 0.5');
        reveal(nodes, 1);
        console.assert(joined() === 'abcd', 'typewriter: progress 1');
    })();

    // Text nodes are rewritten in place, so <strong>, <code> and links inside the
    // paragraph keep working.
    function collect() {
        const nodes = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.nodeValue.trim()) nodes.push({ node: node, text: node.nodeValue });
        }
        return nodes;
    }

    let run = 0;
    let active = [];

    function finish() {
        run++;
        active.forEach(n => { n.node.nodeValue = n.text; });
        active = [];
        el.style.minHeight = '';
    }

    function type() {
        finish();
        active = collect();
        if (!active.length) return;

        const gen = run;
        const total = active.reduce((sum, n) => sum + n.text.length, 0);
        // ~12 ms a character: reads as typing, done in about five seconds.
        const duration = Math.min(6000, total * 12);
        const start = performance.now();

        // Reserve the final height so the buttons underneath don't jump.
        el.style.minHeight = Math.round(el.getBoundingClientRect().height) + 'px';
        reveal(active, 0);

        requestAnimationFrame(function frame() {
            if (gen !== run) return;
            const progress = Math.min(1, (performance.now() - start) / duration);
            if (progress < 1) { reveal(active, progress); requestAnimationFrame(frame); return; }
            finish();
        });
    }

    type();

    // i18n rewrites the copy on a language switch; type the new copy again.
    document.addEventListener('langchange', type);

    // A print caught mid-type would ship half the paragraph.
    window.addEventListener('beforeprint', finish);
});
