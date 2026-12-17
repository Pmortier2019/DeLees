// Kerstversiering: verdwijnt vanzelf na tweede kerstdag.
(function () {
    if (new Date() >= new Date(2026, 11, 27)) return;

    const home = document.getElementById('home');
    const versiering = document.createElement('div');
    versiering.className = 'kerst';
    versiering.setAttribute('aria-hidden', 'true');
    home.prepend(versiering);

    // Ophangpunten als deel van de breedte; bewust ongelijk, zoals een snoer echt hangt
    const BREED = [
        { x: -0.02, y: 6 }, { x: 0.21, y: 12, zak: 46 }, { x: 0.52, y: 5, zak: 58 },
        { x: 0.81, y: 14, zak: 50 }, { x: 1.02, y: 4, zak: 36 },
    ];
    const SMAL = [{ x: -0.03, y: 4 }, { x: 0.17, y: 9, zak: 12 }, { x: 0.74, y: 6, zak: 26 }, { x: 1.04, y: 10, zak: 14 }];

    // Bovenwerk met neus naar links; de schaats en de schoen in de slee delen het
    const BOVENWERK = `
        <path class="schoen-tong" d="M22 8C16 4 15-3 19-6q6 0 11 5z"/>
        <path class="kerst-leer" d="M20 2c7-3 17-3 24 0-1 12 0 23 3 32 1 5 1 10 0 15H0c-2-8 1-14 8-16 8-3 12-10 12-19z"/>
        <path class="schoen-donker" d="M12 49c2-7 0-12-4-16-7 2-10 8-8 16zM35 49c0-8 4-14 11-17 2 6 2 12 1 17zM19.5 1c8-4 18-4 25 0l-.5 6c-7-3-17-3-24 0z"/>
        <path class="schoen-glans" d="M3 41q1-4 4-5M24 33q6-5 7-13"/>
        <path class="kerst-stik" d="M15 49c1-8-1-13-5-17M33 49c0-9 4-16 12-19M29 9c0 10-3 19-10 24"/>
        <path class="kerst-veter" d="M20 11l8 2M20 16l8 2M19 21l8 3M16 26l7 4M20 9q-9-5-8 1t8-1q-7 5-4 8"/>`;
    const SCHAATS = `<path class="kerst-ijzer" d="M8 51v8M38 51v8M-9 53q1 6 8 6h52"/>${BOVENWERK}<path class="kerst-zool" d="M-2 49h51v3H-1z"/>`;
    const SCHOEN = `${BOVENWERK}<path class="kerst-zool" d="M-2 49h51v10H35l-1-5H0q-3-2-2-5z"/><path class="schoen-rand" d="M-1 50h49"/>`;

    function teken() {
        const breedte = home.clientWidth;
        const smal = breedte <= 800;
        const punten = (smal ? SMAL : BREED).map(p => ({ ...p, x: p.x * breedte }));
        const afstand = smal ? 25 : 37;
        let snoer = `M${punten[0].x} ${punten[0].y}`;
        let lampjes = '';
        let nr = 0;

        for (let i = 1; i < punten.length; i++) {
            const a = punten[i - 1], b = punten[i];
            const aantal = Math.round((b.x - a.x) / afstand);
            snoer += ` Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 2 * b.zak} ${b.x} ${b.y}`;
            for (let j = 0; j < aantal; j++) {
                const t = (j + 0.5) / aantal;
                const x = a.x + (b.x - a.x) * t;
                const y = a.y + (b.y - a.y) * t + 4 * b.zak * t * (1 - t);
                const draai = (nr * 47) % 29 - 14;
                const flikkert = nr % 7 === 3 ? ` kerst-lamp--flikkert" style="animation-delay:-${nr % 5}s` : '';
                lampjes += `<g class="kerst-lamp${flikkert}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${draai})">
                    <circle class="kerst-gloed" cy="9" r="17" fill="url(#kerst-gloed)"/>
                    <path class="kerst-fitting" d="M-2-1h4v5h-4z"/>
                    <path class="kerst-glas" d="M-2 4h4c2 3 1.5 7-2 10-3.5-3-4-7-2-10z"/>
                </g>`;
                nr++;
            }
        }

        const haak = punten[smal ? 1 : 3];
        const schaal = smal ? 0.62 : 1;
        const schaatsen = `<g transform="translate(${haak.x} ${haak.y}) scale(${schaal})">
            <path class="kerst-veter" d="M0 0C-3 25-12 45-15 70M0 0C4 35 12 62 17 92"/>
            <g transform="translate(-15 70) rotate(-13) translate(-21 -2)">${SCHAATS}</g>
            <g transform="translate(17 92) rotate(-5) translate(-21 -2)">${SCHAATS}</g>
            <circle class="kerst-haak" r="2.5"/>
        </g>`;

        versiering.innerHTML = `<svg width="${breedte}" height="180">
            <defs><radialGradient id="kerst-gloed">
                <stop offset="0" stop-color="#ffc766" stop-opacity=".5"/>
                <stop offset="1" stop-color="#ffb040" stop-opacity="0"/>
            </radialGradient></defs>
            <path class="kerst-snoer" d="${snoer}"/>${lampjes}${schaatsen}
        </svg>`;
    }

    teken();
    window.addEventListener('resize', teken);

    // ── Hulpjes voor het tekenwerk ──
    // Vaste reeks in plaats van Math.random, zodat de tekening bij elke hertekening gelijk blijft
    function reeks(zaad) {
        return (van, tot) => {
            zaad = (zaad * 16807) % 2147483647;
            return van + (zaad / 2147483647) * (tot - van);
        };
    }

    const svgLaag = (klasse, inhoud = '') => {
        const laag = document.createElement('div');
        laag.className = klasse;
        laag.setAttribute('aria-hidden', 'true');
        laag.innerHTML = inhoud;
        return laag;
    };

    // ── Lichtknop: trekkoord, of klik op een lampje ──
    const koord = document.createElement('button');
    koord.className = 'kerst-koord';
    versiering.after(koord);
    const schakel = () => document.documentElement.classList.toggle('lampjes-uit');
    koord.addEventListener('click', schakel);
    versiering.addEventListener('click', schakel);

    // ── Kerstgroet ──
    const groet = document.createElement('p');
    groet.className = 'kerst-groet';
    home.querySelector('h2').after(groet);

    function vertaalKerst() {
        groet.textContent = t('Fijne kerst namens Jane, Koen en Yuki');
        koord.setAttribute('aria-label', t('Lampjes aan of uit'));
    }
    vertaalKerst();
    document.addEventListener('taalwissel', vertaalKerst);

    // ── Dennentakken met schoenmakersspullen ──
    const SPULLEN = {
        hamer: '<path d="M0-1v19" stroke="#c99a5b" stroke-width="3" stroke-linecap="round"/><path d="M-9-5q5-3 10-2h6v6H1Q-4-1-9-5z" fill="#b4b8b8"/>',
        sleutel: '<g fill="none" stroke="#d9a441" stroke-width="2.4"><circle cy="-2" r="4.5"/><path d="M0 3v15M0 12h5M0 17h4"/></g>',
        garen: '<path d="M-5-2H5v13H-5z" fill="#a3302a"/><path d="M-5 1l10 2M-5 5l10 2M-5 9l10 1" stroke="#7c2320"/><path d="M-7-5H7v3H-7zM-7 11H7v3H-7z" fill="#c99a5b"/>',
        leest: '<path d="M-7-6h8c0 8 3 11 10 14 4 2 3 6 0 6H-8C-10 8-8 1-7-6z" fill="#c08a4e"/><circle cx="-3.5" cy="-2" r="1.3" fill="#5d3818"/><path d="M-7 10h16" stroke="#9a6a36"/>',
    };
    const hang = (ding, x, y, schaal = 1, draai = 0) =>
        `<g transform="translate(${x} ${y}) rotate(${draai}) scale(${schaal})">${SPULLEN[ding]}</g>`;
    const bes = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#a3302a"/><circle cx="${x - 1}" cy="${y - 1}" r=".9" fill="#e9a79c"/>`;

    // punt(t) geeft [x, y] langs de tak, voor t van 0 tot 1
    function tak(punt, naalden, lengte, zaad) {
        const r = reeks(zaad);
        const lagen = ['', '', ''];
        for (let i = 0; i < naalden; i++) {
            const s = i / naalden;
            const [x, y] = punt(s);
            const [x2, y2] = punt(s + 0.01);
            const richting = Math.atan2(y2 - y, x2 - x) + (i % 2 ? 1 : -1) * r(0.3, 1.05);
            const l = lengte * r(0.65, 1.1) * (1 - 0.5 * s);
            lagen[Math.floor(r(0, 2.99))] +=
                `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(richting) * l).toFixed(1)} ${(Math.sin(richting) * l).toFixed(1)}`;
        }
        return lagen.map((d, i) => `<path class="kerst-naald kerst-naald--${i}" d="${d}"/>`).join('');
    }

    const foto = home.querySelector('.hero-photo');
    const krans = document.createElement('div');
    krans.className = 'kerst-krans';
    foto.replaceWith(krans);
    const boog = (van, tot) => s => {
        const hoek = (van + (tot - van) * s) * Math.PI / 180;
        return [100 + 72 * Math.cos(hoek), 100 + 72 * Math.sin(hoek)];
    };
    krans.append(foto, svgLaag('kerst-krans__tak', `<svg viewBox="0 0 200 200">
        ${tak(boog(105, 232), 190, 17, 7)}${tak(boog(105, 15), 130, 16, 11)}
        ${bes(88, 173)}${bes(96, 178)}${bes(35, 135)}${bes(160, 140)}
        ${hang('hamer', 62, 157, 1.1, 28)}${hang('garen', 117, 166, 0.95, -12)}${hang('sleutel', 30, 104, 1, 12)}
    </svg>`));

    [['#OverOns h1', 'leest'], ['#faq h2', 'sleutel'], ['#contact h1', 'garen']].forEach(([kop, ding], i) => {
        const links = s => [112 - 88 * s, 16 + 13 * Math.sin(s * 2.4)];
        const rechts = s => [108 + 88 * s, 16 + 13 * Math.sin(s * 2.4)];
        document.querySelector(kop).before(svgLaag('kerst-tak', `<svg viewBox="0 0 220 62">
            ${tak(links, 120, 15, 21 + i)}${tak(rechts, 120, 15, 41 + i)}
            <path class="kerst-veter" d="M110 16v14"/>${hang(ding, 110, 36, 1.15)}
            ${bes(102, 18)}${bes(118, 17)}${bes(110, 12)}
        </svg>`));
    });

    // ── Sneeuw op de kaders ──
    document.querySelectorAll('.tabel-box, #service .center, .over-ons-box, .faq-lijst').forEach((kader, nr) => {
        const laag = svgLaag('kerst-sneeuw');
        kader.classList.add('kerst-kader');
        kader.append(laag);

        new ResizeObserver(() => {
            const r = reeks(301 + nr * 97);
            const b = kader.offsetWidth;
            let boven = 'M3 34C2 24 8 17 18 16';
            let x = 18, y = 16;
            while (x < b - 110) {
                const stap = r(34, 78), y2 = r(9, 17);
                boven += ` C${x + stap * 0.35} ${y - r(0, 4)} ${x + stap * 0.65} ${y2 - r(0, 4)} ${x + stap} ${y2}`;
                x += stap;
                y = y2;
            }
            boven += ` C${x + 12} ${y - 2} ${b - 24} 15 ${b - 18} 16 C${b - 8} 17 ${b - 2} 24 ${b - 3} 32`;

            let onder = '', pegels = '';
            x = b - 3;
            while (x > 50) {
                const stap = r(18, 46);
                onder += ` Q${x - stap / 2} ${r(19, 30)} ${x - stap} ${r(22, 26)}`;
                x -= stap;
                if (r(0, 1) > 0.62) {
                    const l = r(9, 20);
                    pegels += `M${x - 2.5} 22h5l-2 ${l}q-.5 2-1 0z`;
                }
            }
            laag.innerHTML = `<svg width="${b}" height="50">
                <path class="kerst-pegel" d="${pegels}"/>
                <path class="kerst-vlok" d="${boven}${onder} Q14 22 3 34z"/>
            </svg>`;
        }).observe(kader);
    });

    // ── Etalage: gloed van binnen en ijsbloemen in de hoeken ──
    const etalage = svgLaag('kerst-etalage', '<canvas></canvas>');
    document.querySelector('.container').prepend(etalage);

    function ijsbloemen() {
        const doek = etalage.firstChild;
        const b = etalage.clientWidth, h = etalage.clientHeight, dichtheid = window.devicePixelRatio;
        doek.width = b * dichtheid;
        doek.height = h * dichtheid;
        const pen = doek.getContext('2d');
        pen.scale(dichtheid, dichtheid);
        pen.strokeStyle = '#eaf2f5';
        pen.lineCap = 'round';
        const r = reeks(77);

        function veer(x, y, hoek, lengte, diepte) {
            const stappen = Math.max(4, Math.round(lengte / 7));
            const bocht = r(-0.035, 0.035);
            for (let i = 0; i < stappen; i++) {
                const rest = 1 - i / stappen;
                const x2 = x + Math.cos(hoek) * lengte / stappen, y2 = y + Math.sin(hoek) * lengte / stappen;
                pen.globalAlpha = 0.12 + 0.3 * rest;
                pen.lineWidth = 0.4 + diepte * 0.45 * rest;
                pen.beginPath();
                pen.moveTo(x, y);
                pen.lineTo(x2, y2);
                pen.stroke();
                if (diepte > 0 && i > 0) {
                    [-1, 1].forEach(kant => veer(x2, y2, hoek + kant * r(0.8, 1.1), lengte * 0.34 * rest * r(0.6, 1), diepte - 1));
                }
                x = x2;
                y = y2;
                hoek += bocht;
            }
        }

        const maat = Math.min(b * 0.3, 270);
        [[0, h, -90, 1], [b, h, -180, 1], [0, 0, 0, 0.6], [b, 0, 90, 0.6]].forEach(([x, y, van, schaal]) => {
            for (let i = 0; i < 7; i++) {
                veer(x, y, (van + 6 + i * 13) * Math.PI / 180, maat * schaal * r(0.6, 1.05), 2);
            }
        });
    }
    ijsbloemen();
    window.addEventListener('resize', ijsbloemen);

    // ── Besneeuwde stoep met Yuki's pootafdrukken ──
    const contact = document.getElementById('contact');
    const stoep = svgLaag('kerst-stoep');
    contact.append(stoep);
    const POOT = '<ellipse cy="3" rx="4.6" ry="3.8"/><ellipse cx="-5" cy="-2.5" rx="1.7" ry="2.4"/><ellipse cx="-1.8" cy="-5" rx="1.7" ry="2.5"/><ellipse cx="1.8" cy="-5" rx="1.7" ry="2.5"/><ellipse cx="5" cy="-2.5" rx="1.7" ry="2.4"/>';

    function tekenStoep() {
        const b = contact.clientWidth;
        const aantal = Math.round(b / 46);
        let poten = '';
        for (let i = 0; i < aantal; i++) {
            const x = (i + 0.5) * 46;
            const y = 44 + 7 * Math.sin(x / 120) + (i % 2 ? 8 : -5);
            poten += `<g transform="translate(${x} ${y.toFixed(1)}) rotate(${84 + (i % 2 ? 8 : -6)}) scale(1 .85)"><g class="kerst-poot" style="transition-delay:${(i * 0.13).toFixed(2)}s">${POOT}</g></g>`;
        }
        stoep.innerHTML = `<svg width="${b}" height="160">
            <path class="kerst-vlok" d="M0 26C${b * 0.14} 6 ${b * 0.3} 14 ${b * 0.47} 20S${b * 0.82} 2 ${b} 18V160H0z"/>${poten}
        </svg>`;
    }
    tekenStoep();
    window.addEventListener('resize', tekenStoep);
    new IntersectionObserver(([zicht]) => stoep.classList.toggle('kerst-stoep--gezien', zicht.isIntersecting), { threshold: 0.6 })
        .observe(contact);

    // ── Yuki Express ──
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // De slee neemt het tot en met de kerst over van de gewone hond-mascotte
    document.getElementById('hond-mascotte').hidden = true;

    const slee = document.createElement('div');
    slee.className = 'slee';
    slee.setAttribute('aria-hidden', 'true');
    slee.innerHTML = `<svg viewBox="0 0 300 215">
        <defs><clipPath id="slee-bak"><path d="M0-60h300v225H0z"/></clipPath></defs>
        <g class="slee-sneeuw">
            <circle cx="34" cy="203" r="5"/><circle cx="26" cy="206" r="3.5"/>
            <circle cx="38" cy="199" r="3"/><circle cx="30" cy="204" r="4"/>
        </g>
        <g class="slee-wieg">
            <g clip-path="url(#slee-bak)">
                <g transform="translate(194 60) rotate(7) scale(.98)">${SCHOEN}</g>
                <g transform="translate(-149 -2) rotate(-7 222 100)">
                    <path class="slee-pakje" d="M202 84h40v50h-40z"/>
                    <path class="kerst-veter" d="M222 84v50M202 102h40M222 84c-12-13-17-2 0 0 12-13 17-2 0 0"/>
                </g>
                <g class="slee-yuki">
                    <image href="hond.webp" x="22" y="-128" width="277" height="415.5"/>
                    <g class="slee-bril"><g transform="translate(162 27) scale(.86) translate(-162 -27)">
                        <path class="bril-band bril-band--l" d="M142 22l-8-2v7l8 5z"/>
                        <path class="bril-band bril-band--r" d="M182 22l8-2v7l-8 5z"/>
                        <path class="bril-leer" fill-rule="evenodd" d="M149 16c7-1 10 2 13 5 3-3 6-6 13-5 7 0 11 4 11 11s-5 11-11 11-9-3-13-8c-4 5-7 8-13 8s-11-4-11-11 4-11 11-11zM141 27a8.5 8 0 0 0 17 0 8.5 8 0 0 0-17 0zM166 26.5a8.5 8 0 0 0 17 0 8.5 8 0 0 0-17 0z"/>
                        <ellipse class="bril-glas" cx="149.5" cy="27" rx="8.5" ry="8"/>
                        <ellipse class="bril-glas" cx="174.5" cy="26.5" rx="8.5" ry="8"/>
                        <path class="bril-glans" d="M144.5 26q1-4 5-5M169.5 25.5q1-4 5-5"/>
                    </g></g>
                    <path class="slee-sjaal--punt"/>
                    <path class="slee-streep"/>
                    <path class="slee-franje"/>
                    <path class="slee-sjaal" d="M135 67q22 10 44-1 4 9 0 19-22 11-44 0-4-9 0-18z"/>
                    <path class="slee-plooi" d="M135 74q22 10 45-1M137 81q21 8 41-1"/>
                    <path class="slee-sjaal slee-knoop" d="M137 76q8-3 13 2 2 8-3 12-9 1-12-4-1-6 2-10z"/>
                </g>
            </g>
            <path class="slee-poot" d="M82 170l-8 30M206 170l8 30"/>
            <path class="slee-ijzer" d="M36 201h198c34 0 52-18 47-40-4-14-21-10-17 2"/>
            <path class="slee-hout" d="M30 88c-8-12 8-20 14-8 8 18 12 34 36 36h128c24 0 34-8 40-24 5-13 21-6 17 8-7 32-17 73-51 73H76c-32 0-38-50-46-85z"/>
            <path class="slee-bies" d="M50 110c8 10 18 14 32 14h124c18 0 30-4 40-14M62 151c4 8 9 13 18 13h132c10 0 17-5 22-13"/>
            <text class="slee-naam" x="146" y="151" text-anchor="middle" textLength="138" lengthAdjust="spacingAndGlyphs">Yuki Express</text>
        </g>
    </svg>`;
    document.body.append(slee);

    // De punt van de sjaal is een touwtje van losse punten: zwaartekracht trekt omlaag, rijwind naar achteren
    const SCHAKELS = 9, SCHAKEL = 5.5, KNOOP = { x: 140, y: 83 };
    const [punt, streep, franje] = ['.slee-sjaal--punt', '.slee-streep', '.slee-franje'].map(k => slee.querySelector(k));
    let touw;

    function stapSjaal(wind, tijd) {
        touw.forEach((p, i) => {
            if (i === 0) return;
            const vlaag = Math.abs(wind) * 0.5 * Math.sin(tijd * 13 - i * 0.95);
            const vx = (p.x - p.vorigeX) * 0.93, vy = (p.y - p.vorigeY) * 0.93;
            p.vorigeX = p.x;
            p.vorigeY = p.y;
            p.x += vx - wind;
            p.y += vy + 0.16 + vlaag;
        });
        for (let ronde = 0; ronde < 12; ronde++) {
            for (let i = 1; i < touw.length; i++) {
                const a = touw[i - 1], b = touw[i];
                const dx = b.x - a.x, dy = b.y - a.y;
                const fout = (Math.hypot(dx, dy) - SCHAKEL) / Math.hypot(dx, dy);
                const deel = i === 1 ? 0 : 0.5;
                a.x += dx * fout * deel;
                a.y += dy * fout * deel;
                b.x -= dx * fout * (1 - deel);
                b.y -= dy * fout * (1 - deel);
            }
        }
    }

    function tekenSjaal() {
        const randen = touw.map((p, i) => {
            const a = touw[Math.max(i - 1, 0)], b = touw[Math.min(i + 1, touw.length - 1)];
            const l = Math.hypot(b.x - a.x, b.y - a.y), breed = 4 + i * 0.22;
            const nx = -(b.y - a.y) / l * breed, ny = (b.x - a.x) / l * breed;
            return { l: [p.x + nx, p.y + ny], r: [p.x - nx, p.y - ny], dx: (b.x - a.x) / l, dy: (b.y - a.y) / l };
        });
        const f = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
        // Vloeiende lijn: elk punt stuurt de bocht, de middens liggen op de lijn
        const lijn = p => p.slice(1, -1).map((q, i) => {
            const v = p[i + 2];
            return `Q${f(q)} ${i === p.length - 3 ? f(v) : f([(q[0] + v[0]) / 2, (q[1] + v[1]) / 2])}`;
        }).join('');
        const links = randen.map(q => q.l), rechts = randen.map(q => q.r).reverse();
        punt.setAttribute('d', `M${f(links[0])}${lijn(links)}L${f(rechts[0])}${lijn(rechts)}z`);

        const band = (i, j) => `M${f(randen[i].l)}L${f(randen[j].l)} ${f(randen[j].r)} ${f(randen[i].r)}z`;
        streep.setAttribute('d', band(SCHAKELS - 2, SCHAKELS - 1));
        const eind = randen[SCHAKELS];
        franje.setAttribute('d', [0.08, 0.36, 0.64, 0.92].map(s => {
            const x = eind.l[0] + (eind.r[0] - eind.l[0]) * s, y = eind.l[1] + (eind.r[1] - eind.l[1]) * s;
            return `M${f([x, y])}l${f([eind.dx * 5, eind.dy * 5])}`;
        }).join(''));
    }

    function wapper(rit) {
        touw = Array.from({ length: SCHAKELS + 1 }, (_, i) => {
            const x = KNOOP.x - i * SCHAKEL;
            return { x, y: KNOOP.y, vorigeX: x, vorigeY: KNOOP.y };
        });
        const plek = () => new DOMMatrix(getComputedStyle(slee).transform).e;
        let vorige = performance.now(), vorigePlek = plek(), tijd = 0, rest = 0, wind = 0;

        requestAnimationFrame(function beeld(nu) {
            if (rit.playState !== 'running') return;
            const duur = Math.min(Math.max((nu - vorige) / 1000, 0), 0.1);
            const x = plek();
            if (duur > 0) {
                const snelheid = (x - vorigePlek) / duur / slee.offsetWidth;
                wind += (Math.max(-0.12, Math.min(snelheid * 0.5, 0.62)) - wind) * 0.15;
            }
            vorige = nu;
            vorigePlek = x;
            // Vaste stap, zodat de sjaal op elk scherm even snel beweegt
            for (rest += duur; rest > 1 / 60; rest -= 1 / 60) {
                tijd += 1 / 60;
                stapSjaal(wind, tijd);
            }
            tekenSjaal();
            requestAnimationFrame(beeld);
        });
    }

    const RIT = 9500, OM_DE = 40000;

    function rijd() {
        const breedte = slee.offsetWidth;
        const einde = window.innerWidth + 1.2 * breedte;
        // Op een breed scherm naast de knoppen stoppen, niet ervoor
        const stop = (window.innerWidth - breedte) * (window.innerWidth > 800 ? 0.86 : 0.62);
        const op = (x, hoek) => `translateX(${x}px) rotate(${hoek}deg)`;

        // Aanglijden, remmen, even staan (Yuki springt op), een aanloopje en ervandoor
        const rit = slee.animate([
            { transform: op(-1.2 * breedte, 0), easing: 'cubic-bezier(.2,.6,.35,1)' },
            { transform: op(stop, 0), offset: 0.48, easing: 'ease-out' },
            { transform: op(stop + 5, 2.5), offset: 0.52, easing: 'ease-in-out' },
            { transform: op(stop, 0), offset: 0.56 },
            { transform: op(stop, 0), offset: 0.72, easing: 'ease-in-out' },
            { transform: op(stop - 22, -3), offset: 0.79, easing: 'cubic-bezier(.55,0,.8,.5)' },
            { transform: op(einde, -4) },
        ], RIT);
        slee.querySelector('.slee-yuki').animate([
            { transform: 'none', offset: 0 },
            { transform: 'none', offset: 0.1, easing: 'cubic-bezier(.2,.7,.4,1)' },
            { transform: 'translateY(-15px) rotate(-3deg)', offset: 0.3, easing: 'ease-in' },
            { transform: 'none', offset: 0.5, easing: 'cubic-bezier(.2,.7,.4,1)' },
            { transform: 'translateY(-11px) rotate(3deg)', offset: 0.7, easing: 'ease-in' },
            { transform: 'none', offset: 0.9 },
            { transform: 'none', offset: 1 },
        ], { duration: 1400, delay: 5400 });

        // Bril op onder het rijden; bij de stop kantelt hij naar het voorhoofd en wijzen de bandjes naar de oren
        const schuif = (deel, omhoog) => slee.querySelector(deel).animate([
            { transform: 'none', offset: 0 },
            { transform: 'none', offset: 0.5, easing: 'ease-in-out' },
            { transform: omhoog, offset: 0.555 },
            { transform: omhoog, offset: 0.72, easing: 'ease-in-out' },
            { transform: 'none', offset: 0.775 },
            { transform: 'none', offset: 1 },
        ], RIT);
        schuif('.slee-bril', 'translateY(-10.5px) scaleY(0.74)');
        schuif('.bril-band--l', 'rotate(-58deg)');
        schuif('.bril-band--r', 'rotate(58deg)');
        slee.querySelector('.slee-sneeuw').animate([
            { opacity: 1, offset: 0 }, { opacity: 1, offset: 0.36 }, { opacity: 0, offset: 0.46 },
            { opacity: 0, offset: 0.79 }, { opacity: 1, offset: 0.82 }, { opacity: 1, offset: 1 },
        ], RIT);

        slee.classList.add('rijdt');
        wapper(rit);
        rit.onfinish = () => {
            slee.classList.remove('rijdt');
            setTimeout(rijd, OM_DE - RIT);
        };
    }

    setTimeout(rijd, 6000);
})();
