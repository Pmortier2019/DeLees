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

    const SCHAATS = `
        <path class="kerst-ijzer" d="M8 51v8M38 51v8M-9 53q1 6 8 6h52"/>
        <path class="kerst-leer" d="M21 1q12-3 24 0c-1 12 0 19 2 27 2 8 2 15 1 21H-1c-4-5-2-11 5-14 9-4 15-8 16-16z"/>
        <path class="kerst-zool" d="M-2 49h51v3H-1z"/>
        <path class="kerst-stik" d="M34 4c-1 14-3 24-12 32M34 36q7-3 13-2"/>
        <path class="kerst-veter" d="M20 8l7 2M20 14l7 2M19 20l7 3M15 25l6 5M10 29l5 6"/>`;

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
                    <circle cy="9" r="17" fill="url(#kerst-gloed)"/>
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
})();
