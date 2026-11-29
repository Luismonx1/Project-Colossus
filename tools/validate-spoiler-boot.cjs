const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'Scripts/spoiler-boot.js'), 'utf8');

function run(mode, unavailable = false) {
    const handlers = new Map();
    function element() {
        return { style: {}, children: [], isConnected: false,
            append(...items) { this.children.push(...items); items.forEach(item => { item.isConnected = true; }); },
            remove() { this.isConnected = false; },
            addEventListener() {}, focus() {} };
    }
    const document = { head: element(), body: element(), createElement: element,
        addEventListener(name, handler) { handlers.set(name, handler); } };
    document.body.append(element());
    vm.runInNewContext(source, { document, localStorage: { getItem() {
        if (unavailable) throw new Error('Storage unavailable');
        return mode;
    } }, location: { reload() {} } });
    return { document, handlers };
}

for (const mode of ['off', null]) assert.equal(run(mode).document.head.children.length, 0);
assert.equal(run('on', true).document.head.children.length, 0);
const protectedPage = run('on');
assert.equal(protectedPage.document.head.children[0].isConnected, true);
protectedPage.handlers.get('colossus:ready')();
protectedPage.handlers.get('DOMContentLoaded')();
assert.equal(protectedPage.document.head.children[0].isConnected, false);
assert.equal(protectedPage.document.body.children.length, 1);
const failedPage = run('on');
failedPage.handlers.get('DOMContentLoaded')();
assert.equal(failedPage.document.head.children[0].isConnected, true);
assert.equal(failedPage.document.body.children[0].inert, true);
assert.equal(failedPage.document.body.children.length, 2);

const pages = fs.readdirSync(path.join(root, 'Pages')).filter(name => /^(Colosso\d+|Wander|Mono|Dormin|Emon|HomePage|mapa)\.html$/.test(name));
assert.equal(pages.length, 22);
for (const page of pages) {
    const html = fs.readFileSync(path.join(root, 'Pages', page), 'utf8');
    assert.match(html, /<head><script src="\.\.\/Scripts\/spoiler-boot\.js"><\/script>/, page);
}
console.log('Proteção inicial: 22 páginas, preferência desligada, armazenamento indisponível, liberação e falha segura validados.');
