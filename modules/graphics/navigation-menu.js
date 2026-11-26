/* Carnet de navigation : papier, encre et instruments gravés au pixel. */
(() => {
    'use strict';
    const sheets = new Map();
    function icon(ctx, name, x, y, size, color = '#344d55') {
        const patterns = {
            anchor: [ '000001100000','000011110000','000010010000','000011110000','000001100000','001111111100','000001100000','110001100011','110001100011','011001100110','001111111100','000011110000' ],
            quill: [ '000000001111','000000011111','000000111110','000001111100','000011101100','000111011000','001110110000','001101100000','001011000000','000110000000','001100000000','011000000000' ],
            compass: [ '000001100000','000001100000','000011110000','000011110000','001111111100','111111111111','111111111111','001111111100','000011110000','000011110000','000001100000','000001100000' ],
            ink: [ '000111111000','000111111000','000011110000','000011110000','001111111100','011111111110','011100001110','011100001110','011111111110','011111111110','011111111110','001111111100' ]
        };
        const pattern = patterns[name] || patterns.compass;
        const unit = size / 12;
        ctx.save(); ctx.fillStyle = color;
        for (let row = 0; row < 12; row++) for (let col = 0; col < 12; col++) {
            if (pattern[row][col] === '1') ctx.fillRect(Math.round(x + col * unit), Math.round(y + row * unit), Math.ceil(unit), Math.ceil(unit));
        }
        if (name === 'compass') {
            ctx.fillStyle = '#b25342';
            ctx.fillRect(Math.round(x + 5 * unit), Math.round(y + 2 * unit), Math.ceil(2 * unit), Math.ceil(4 * unit));
            ctx.fillStyle = '#ecd9ad';
            ctx.fillRect(Math.round(x + 5 * unit), Math.round(y + 6 * unit), Math.ceil(2 * unit), Math.ceil(4 * unit));
        }
        ctx.restore();
    }
    const flagCache = new Map();
    function flag(ctx, code, centerX, centerY, width = 28) {
        if (!flagCache.has(code)) {
            const canvas = document.createElement('canvas'); canvas.width = 24; canvas.height = 16;
            const g = canvas.getContext('2d');
            const paint = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
            const horizontal = colors => colors.forEach((c, i) => paint(c, 0, Math.floor(i * 16 / colors.length), 24, Math.ceil(16 / colors.length)));
            const vertical = colors => colors.forEach((c, i) => paint(c, i * 8, 0, 8, 16));
            const star = (x, y, c) => { paint(c, x, y - 1, 1, 3); paint(c, x - 1, y, 3, 1); };
            switch (code) {
                case 'fr': vertical(['#254a9b','#ffffff','#e44149']); break;
                case 'it': vertical(['#279861','#ffffff','#e44149']); break;
                case 'de': horizontal(['#24252c','#d63e44','#f3cc55']); break;
                case 'ru': horizontal(['#ffffff','#3864b7','#d94148']); break;
                case 'uk': horizontal(['#3981d3','#f5d54f']); break;
                case 'es': horizontal(['#bd3442','#f2c64f','#bd3442']); paint('#bb4241',6,7,2,4); break;
                case 'pt': paint('#289359',0,0,9,16);paint('#d94343',9,0,15,16);paint('#f3cf63',7,5,5,6);paint('#e9e8d8',9,7,2,3);break;
                case 'jp': paint('#ffffff',0,0,24,16);paint('#d34354',9,4,6,8);paint('#d34354',8,6,8,4);break;
                case 'zh': paint('#d63e43',0,0,24,16);star(5,5,'#ffe078');for(const [x,y] of [[9,2],[11,5],[11,8],[9,10]])paint('#ffe078',x,y,1,1);break;
                case 'en':
                    paint('#293e84',0,0,24,16);
                    for(let x=0;x<24;x++){const y=Math.round(x*15/23);paint('#ffffff',x,y-1,1,3);paint('#ffffff',x,14-y,1,3);}
                    paint('#ffffff',9,0,6,16);paint('#ffffff',0,5,24,6);paint('#d8404c',11,0,2,16);paint('#d8404c',0,7,24,2);break;
                case 'ko':
                    paint('#ffffff',0,0,24,16);paint('#d95761',9,5,6,3);paint('#416aaf',9,8,6,3);
                    for(const [x,y] of [[3,3],[18,3],[3,11],[18,11]]){paint('#293543',x,y,3,1);paint('#293543',x,y+2,3,1);}break;
                case 'ar': paint('#258658',0,0,24,16);paint('#ffffff',5,6,14,2);paint('#ffffff',7,10,12,1);paint('#258658',8,6,1,1);paint('#258658',14,7,1,1);break;
                case 'he':
                    paint('#ffffff',0,0,24,16);paint('#4480bd',0,2,24,2);paint('#4480bd',0,12,24,2);
                    for(const [x,y] of [[11,5],[10,6],[12,6],[9,7],[13,7],[9,8],[13,8],[10,9],[12,9],[11,10]])paint('#4480bd',x,y,1,1);break;
                case 'lg':
                    paint('#469fd6',0,0,24,16);
                    for(let x=0;x<24;x++){const y=15-Math.round(x*15/23);paint('#f5cf55',x,y-3,1,7);paint('#d84347',x,y-1,1,3);}star(4,3,'#f5cf55');break;
                case 'rc':
                    paint('#4389cc',0,0,24,16);paint('#f3d263',0,0,24,1);
                    for(let y=5;y<16;y++){const half=Math.floor((y-4)*1.1);paint('#df4e45',12-half,y,half*2+1,1);}
                    for(const x of [4,8,12,16,20])paint('#f3d263',x,2,1,2);break;
                default: horizontal(['#5997b0','#d7ece8','#5997b0']);
            }
            flagCache.set(code, canvas);
        }
        ctx.save(); ctx.imageSmoothingEnabled = false;
        const h = Math.round(width * 2 / 3), x = Math.round(centerX - width / 2), y = Math.round(centerY - h / 2);
        ctx.fillStyle = '#344d55'; ctx.fillRect(x-1,y-1,width+2,h+2);
        ctx.drawImage(flagCache.get(code), x, y, width, h); ctx.restore();
    }
    function paper(ctx, x, y, width, height) {
        const w = Math.ceil(width), h = Math.ceil(height), key = `${w}:${h}`;
        if (!sheets.has(key)) {
            const sheet = document.createElement('canvas'); sheet.width = w; sheet.height = h;
            const g = sheet.getContext('2d');
            g.fillStyle = '#f2e5c9'; g.fillRect(0, 0, w, h);
            // Fibres et petites inclusions stables : aucun bruit animé.
            for (let yy = 0; yy < h; yy += 3) for (let xx = 0; xx < w; xx += 3) {
                const n = (xx * 73 + yy * 137 + xx * yy) % 97;
                g.fillStyle = n < 22 ? 'rgba(120,88,48,.06)' : 'rgba(255,252,224,.16)';
                g.fillRect(xx, yy, n < 12 ? 2 : 1, 1);
            }
            g.strokeStyle = '#b69a70'; g.lineWidth = 1;
            g.strokeRect(2.5, 2.5, w - 5, h - 5);
            g.strokeStyle = 'rgba(137,108,69,.4)'; g.strokeRect(7.5, 7.5, w - 15, h - 15);
            for (let yy = 84; yy < h - 25; yy += 27) {
                g.fillStyle = 'rgba(75,105,112,.065)'; g.fillRect(15, yy, w - 30, 1);
            }
            g.globalAlpha = .07;
            icon(g, 'compass', w - 126, h - 162, 96);
            g.globalAlpha = .16;
            icon(g, 'anchor', 19, h - 40, 21);
            icon(g, 'quill', w - 42, h - 42, 23);
            if (sheets.size >= 4) sheets.clear();
            sheets.set(key, sheet);
        }
        ctx.save();
        ctx.shadowColor = 'rgba(20,32,37,.4)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
        ctx.drawImage(sheets.get(key), x, y, width, height);
        ctx.restore();
    }
    let exitFullscreenButton = null;
    let resetButton = null;
    let resetLayout = '';
    function hideReset() {
        if (resetButton) resetButton.hidden = true;
        if (exitFullscreenButton) exitFullscreenButton.hidden = true;
    }
    function showReset(canvas, C, bounds, onReset, label) {
        if (!resetButton) {
            resetButton = document.createElement('button');
            resetButton.type = 'button';
            resetButton.className = 'navigation-reset';
            resetButton.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M9 2h6v2H9zM5 5h14v2H5zM3 7h18v2H3zM5 10h2v10h10V10h2v12H5zM9 11h2v7H9zM13 11h2v7h-2z"/></svg>';
            document.body.appendChild(resetButton);
        }
        resetButton.onclick = onReset;
        resetButton.setAttribute('aria-label', label);
        const key = [C.W, C.H, bounds.x, bounds.y, window.innerWidth, window.innerHeight].join(':');
        if (key !== resetLayout) {
            const rect = canvas.getBoundingClientRect();
            resetButton.style.left = (rect.left + bounds.x * rect.width / C.W) + 'px';
            resetButton.style.top = (rect.top + bounds.y * rect.height / C.H) + 'px';
            resetButton.style.width = (44 * rect.width / C.W) + 'px';
            resetButton.style.height = (44 * rect.height / C.H) + 'px';
            resetLayout = key;
        }
        resetButton.hidden = false;
        if (!exitFullscreenButton) {
            exitFullscreenButton = document.createElement('button');
            exitFullscreenButton.type = 'button';
            exitFullscreenButton.className = 'navigation-reset navigation-exit-fullscreen';
            exitFullscreenButton.onclick = async () => {
                const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
                window.pleinEcranAutoDesactive = active;
                try {
                    if (active) {
                        const exit = document.exitFullscreen || document.webkitExitFullscreen;
                        if (exit) await exit.call(document);
                    } else {
                        const root = document.documentElement;
                        const enter = root.requestFullscreen || root.webkitRequestFullscreen;
                        if (enter) await enter.call(root);
                    }
                } catch (_) {}
            };
            document.body.appendChild(exitFullscreenButton);
        }
        const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        const supported = Boolean(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
        exitFullscreenButton.hidden = !supported;
        const state = active ? 'exit' : 'enter';
        if (exitFullscreenButton.dataset.state !== state) {
            exitFullscreenButton.dataset.state = state;
            exitFullscreenButton.setAttribute('aria-label', active ? 'Quitter le plein écran' : 'Passer en plein écran');
            exitFullscreenButton.setAttribute('aria-pressed', String(active));
            // Une flèche par coin, orientée selon l'action disponible.
            const path = active
                ? 'M4 2l5 5V4h2v7H4V9h3L2 4z'
                : 'M2 2h7v2H6l5 5-2 2-5-5v3H2z';
            const fleches = [0, 90, 180, 270].map(angle =>
                '<path fill="currentColor" transform="rotate(' + angle + ' 12 12)" d="' + path + '"/>'
            ).join('');
            exitFullscreenButton.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">' + fleches + '</svg>';
        }
        if (supported) {
            const rect = canvas.getBoundingClientRect();
            exitFullscreenButton.style.left = (rect.left + (bounds.x - 52) * rect.width / C.W) + 'px';
            exitFullscreenButton.style.top = (rect.top + bounds.y * rect.height / C.H) + 'px';
            exitFullscreenButton.style.width = (44 * rect.width / C.W) + 'px';
            exitFullscreenButton.style.height = (44 * rect.height / C.H) + 'px';
        }
    }
    window.NavigationMenu = { paper, icon, flag, showReset, hideReset };
})();
