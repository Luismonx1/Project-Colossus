// Runs before the HTML is painted; deferred page scripts release the curtain.
(() => {
    try {
        if (localStorage.getItem('colossus-spoiler-mode-v1') !== 'on') return;
    } catch { return; }
    const curtain = document.createElement('style');
    curtain.textContent = 'body { visibility: hidden !important; }';
    document.head.append(curtain);
    document.addEventListener('colossus:ready', () => curtain.remove(), { once: true });
    document.addEventListener('DOMContentLoaded', () => {
        if (!curtain.isConnected) return;
        // A failed page script must not expose the story or leave a blank screen.
        const notice = document.createElement('section');
        notice.style.cssText = 'visibility:visible;position:fixed;inset:0;z-index:99999;background:#101713;color:#eeeadd;display:grid;place-content:center;gap:24px;padding:24px;font:18px/1.6 sans-serif';
        const message = document.createElement('p');
        message.textContent = 'Não foi possível carregar a proteção contra spoilers. Recarregue a página para tentar novamente.';
        const reload = document.createElement('button');
        reload.textContent = 'Tentar novamente';
        reload.style.cssText = 'min-height:44px;font:inherit;cursor:pointer';
        reload.addEventListener('click', () => location.reload());
        notice.append(message, reload);
        [...document.body.children].forEach(element => { element.inert = true; });
        document.body.append(notice);
        reload.focus();
    }, { once: true });
})();
