// ==UserScript==
// @name         Shell Mod Menu
// @namespace    http://tampermonkey.net/
// @version      3.4.0
// @description  Menú desplegable estilo Mega Hack (tecla H) con módulos en ventanas aparte. Módulos: Chick'n Winner (tier del premio según la wiki, historial y ajustes), UI suave (esquinas redondeadas, sombras y transiciones), Emojis en nombres (&#...) con revisión continua de la lista de jugadores, Contador de inventario (n/total), Sonidos (reemplazar sonidos del juego), Recolor de armas (paleta y colores predeterminados), Colores de nombres (plateado, dorado VIP y RGB propio con brillo) e Inventario de faltantes (el parche del juego va incluido; desactiva Skin Hacks). ES/EN.
// @match        *://shellshock.io/*
// @match        *://*.shellshock.io/*
// @match        *://*.geometry.monster/*
// @include      /^https?:\/\/(?:[^\/]*\.)?shellshockers\.[^\/]+\/.*$/
// @match        *://*.eggcombat.com/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      shellshockers.fandom.com
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    // ---------- Configuración fija ----------
    // Con @grant el script corre en un sandbox: las variables del juego se leen desde unsafeWindow
    const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;

    // ---------- Parche del juego (antes llamado "Ownership Bridge") ----------
    // Este script corre en document-start para poder modificar shellshock.js antes de que cargue.
    // Parchea la misma comprobación de "¿tienes este item?" que Skin Hacks, pero sin desbloquear nada por sí solo:
    //  - guarda una referencia a tu inventario real (window.__smmInv)
    //  - devuelve true para lo que tienes y, para el resto, lo que diga window.__smmOwnAll (solo true en el modo faltantes)
    // IMPORTANTE: desactiva "Shell Shockers | Skin Hacks" (si no, se pisan entre sí).
    (function installOwnershipPatch() {
        const KEY = 'idk_ran_out_of_names';   // misma clave que Skin Hacks: los parches se encadenan
        W.__smmBridge = W.__smmBridge || { v: 2, patched: false };
        W.__smmOwnAll = false;
        const state = W[KEY] || (W[KEY] = { transforms: [], installed: false });
        state.transforms.push((src) => {
            const re = /if\(this\.inventory\[(\w+)\]&&this\.inventory\[\1\]\.id===(\w+)\.id\)return!0;return!1/g;
            let out = src.replace(re, 'if((window.__smmInv=this.inventory),this.inventory[$1]&&this.inventory[$1].id===$2.id)return!0;return!!window.__smmOwnAll');
            if (out !== src) W.__smmBridge.patched = true;
            // además guarda cada escena 3D (Babylon) que cree el juego: el módulo de recolor las usa
            let nScenes = 0;
            out = out.replace(/new (\w+)\.Scene\(([^()]*)\)/g, (m, ns, a) => {
                nScenes++;
                return '(function(s){(window.__smmScenes=window.__smmScenes||[]).push(s);return s})(new ' + ns + '.Scene(' + a + '))';
            });
            // Babylon va dentro del bundle del juego (no hay BABYLON global): se captura el objeto que crea su lista de mallas
            let nMesh = 0;
            out = out.replace(/this\.meshes\s*=\s*(?:\[\]|new Array(?:\(\))?)/g, (m) => {
                nMesh++;
                return '(' + m + ',(window.__smmCand||(window.__smmCand=[])).push(this),this.meshes)';
            });
            W.__smmBridge.scenes = nScenes;
            W.__smmBridge.meshHooks = nMesh;
            console.log('[Shell Mod Menu] scene hooks:', nScenes);
            console.log(out !== src ? '[Shell Mod Menu] ownership patch applied' : '[Shell Mod Menu] ownership pattern not found (is Skin Hacks running too?)');
            return out;
        });
        if (state.installed) return;
        state.installed = true;
        const original = W.Node.prototype.appendChild;
        W.Node.prototype.appendChild = function (node) {
            const sc = node;
            if (sc && sc.tagName === 'SCRIPT' && sc.src && /\/js\/shellshock\.js(\?|$)/.test(sc.src)) {
                try {
                    const xhr = new W.XMLHttpRequest();
                    xhr.open('GET', sc.src, false);
                    xhr.send();
                    if (xhr.status === 200) {
                        let src = xhr.responseText;
                        for (const tr of state.transforms) { try { src = tr(src); } catch (e) { console.error('[patcher] transform failed:', e); } }
                        sc.src = W.URL.createObjectURL(new W.Blob([src], { type: 'text/javascript' }));
                    }
                } catch (e) { console.error('[patcher] failed:', e); }
            }
            return original.call(this, node);
        };
    })();

    const DEFAULT_POPUP_SELECTOR = '#chicknWinner';  // ventana original de Chick'n Winner (editable en Settings)
    const HISTORY_KEY      = 'chwTierLog_v1';
    const SETTINGS_KEY     = 'chwTierSettings_v2';
    const OLD_SETTINGS_KEY = 'chwTierSettings_v1';  // versión anterior (su idioma se ignora)

    // ---------- Tiers (fuente: wiki de Shell Shockers) ----------
    const TIERS = {
        1: { name: 'Fresh',    eggs: 50,     rate: '25.3%', color: '#9aa4ad' },
        2: { name: 'Limited',  eggs: 100,    rate: '46.2%', color: '#4cc46a' },
        3: { name: 'Precious', eggs: 200,    rate: '23.2%', color: '#4a9eff' },
        4: { name: 'Clutch',   eggs: 500,    rate: '3.6%',  color: '#a86bff' },
        5: { name: 'Souvenir', eggs: 1000,   rate: '1.5%',  color: '#ff5fc8' },
        6: { name: 'Leggacy',  eggs: 10000,  rate: '0.13%', color: '#ff9f2e' },
        7: { name: 'Mythical', eggs: 100000, rate: '0.08%', color: '#ff4040' }
    };
    const EGGS_TO_TIER = { 50: 1, 100: 2, 200: 3, 500: 4, 1000: 5, 10000: 6, 100000: 7 };

    // ---------- Idiomas ----------
    const I18N = {
        es: {
            title: "Tiers de Chick'n Winner",
            hotkey: '[H] mostrar/ocultar',
            modSound: 'Sonidos',
            sndOn: 'Activar reemplazo de sonidos',
            sndHead: 'Sonido de disparo de cada arma',
            sndWeapon: (n) => 'Sonido de ' + n,
            sndOriginal: 'Original',
            sndMute: 'Silencio',
            sndGrpWeapons: 'Sonido de otra arma',
            sndGrpFiles: 'Mis audios',
            sndGrpPremium: 'Sonidos premium',
            sndAddFile: '＋ Añadir mi audio…',
            sndPlay: 'Probar',
            sndVol: 'Volumen de los sonidos cambiados',
            sndMapMissing: 'El mapa de sonidos aún no se cargó. Si no carga solo, abre «Avanzado».',
            sndAdvanced: 'Avanzado',
            sndPremiumNote: 'Los sonidos premium solo suenan si llevas esa skin equipada.',
            sndPremiumOf: 'Premium',
            sndOtherRules: 'Otras reglas activas',
            sndHidden: (n) => '+ ' + n + ' regla(s) avanzada(s) activa(s)',
            sndDiag: 'Diagnóstico',
            sndMap: 'Mapa de sonidos',
            sndLoaded: 'cargado',
            sndNotLoaded: 'no cargado',
            sndDetected: 'detectados',
            sndLast: 'Últimos sonidos detectados',
            sndOther: 'otros jugadores',
            sndNone: 'Dispara o juega algo para ver aquí lo que suena.',
            sndMapUrl: 'Dirección del mapa de sonidos (JSON)',
            sndReload: 'Recargar',
            sndNoPreview: 'Para oír el sonido original, antes tiene que sonar algo en el juego.',
            sndFileBig: 'Archivo muy grande (máx. 4 MB).',
            sndFileLong: 'Audio muy largo (máx. 20 s).',
            sndFileBad: 'No se pudo leer ese audio.',
            sndNote: 'Solo cambia lo que oyes tú, y el volumen máximo es 100%. Los sonidos con efecto de posición (otros jugadores) no se tocan.',
            emojiList: 'Decodificar lista de jugadores y otros textos (revisión continua)',
            modCount: 'Contador de inventario',
            countOn: 'Mostrar contador junto al nombre del inventario',
            countTotal: 'Mostrar total de la wiki (n/total)',
            countHint: 'Se aplica al instante',
            modEmoji: 'Emojis en nombres',
            emojiOn: 'Mostrar emojis en lugar de &#...',
            emojiPreview: 'Vista previa en el campo del nombre',
            emojiCanvas: 'Decodificar también el texto dibujado (nombres en partida)',
            emojiPreviewLabel: 'Vista previa',
            emojiTool: 'Convertidor a código',
            emojiPlaceholder: 'Escribe o pega emojis…',
            emojiCopy: 'Copiar',
            emojiCopied: '¡Copiado!',
            emojiChars: 'caracteres',
            emojiNote: 'Cada emoji ocupa unos 9 caracteres en código y el juego puede limitar el largo del nombre.',
            catUi: 'Interfaz',
            modSoft: 'UI suave',
            softOn: 'Activar UI suave',
            softRadius: 'Curvatura de esquinas',
            softButtons: 'Botones suaves (brillo y bisel suave)',
            softShadows: 'Sombras suaves',
            softMotion: 'Transiciones y aparición suave de ventanas',
            softScroll: 'Barras de desplazamiento redondeadas',
            softOwn: 'Redondear también las ventanas de Shell Mod',
            softFit: 'Ajustar fondos internos a las esquinas',
            softClip: 'Recortar lo que sobresalga de las esquinas',
            softReset: 'Restablecer',
            softHint: 'Se aplica al instante',
            menuTitle: 'Shell Mod Menu',
            catChw: "Chick'n Winner",
            modChw: 'Tiers y registro',
            close: 'Cerrar',
            autoShow: 'Abrir la ventana al ganar un premio',
            maxHistory: 'Registros por historial',
            debug: 'Modo depuración (consola)',
            popupSel: 'Selector de la ventana del juego',
            selHint: 'Cámbialo solo si el juego modifica su HTML',
            resetSel: 'Restablecer',
            resetAll: 'Restablecer ajustes',
            secAdvanced: 'Avanzado',
            items: 'Objetos',
            eggs: 'Huevos',
            saveEggs: 'Guardar huevos en el historial',
            hideTier: 'Ocultar tier hasta abrir el huevo',
            hiddenTier: 'Tier oculto',
            hiddenInfo: 'Se mostrará al abrir el huevo o al cerrar con la X',
            tabMain: 'Principal',
            lastPrize: 'Último premio',
            noneYet: 'Aún no has ganado nada',
            rateInfo: (rate, eggs) => 'Probabilidad aprox. del tier: ' + rate + ' · Equivale a ' + eggs + ' huevos',
            eggPrize: 'Premio en huevos (también sale si ya tenías el objeto)',
            unknownTier: 'Tier desconocido',
            unknownInfo: 'Este objeto no está en la lista de la wiki',
            settings: 'Configuración',
            language: 'Idioma',
            showInGame: "Mostrar tier dentro de Chick'n Winner",
            tiersToShow: 'Tiers a mostrar',
            history: 'Historial',
            noRecords: 'Sin registros',
            clear: 'Limpiar historial',
            records: 'registros',
            chance: 'Probabilidad',
            eggsUnit: 'huevos'
        },
        en: {
            title: "Chick'n Winner Tiers",
            hotkey: '[H] show/hide',
            modSound: 'Sounds',
            sndOn: 'Enable sound replacement',
            sndHead: 'Firing sound of each weapon',
            sndWeapon: (n) => n + ' sound',
            sndOriginal: 'Original',
            sndMute: 'Silence',
            sndGrpWeapons: 'Another weapon’s sound',
            sndGrpFiles: 'My audio files',
            sndGrpPremium: 'Premium sounds',
            sndAddFile: '＋ Add my audio…',
            sndPlay: 'Preview',
            sndVol: 'Volume of changed sounds',
            sndMapMissing: 'The sound map hasn’t loaded yet. If it doesn’t load by itself, open “Advanced”.',
            sndAdvanced: 'Advanced',
            sndPremiumNote: 'Premium sounds only play if you have that skin equipped.',
            sndPremiumOf: 'Premium',
            sndOtherRules: 'Other active rules',
            sndHidden: (n) => '+ ' + n + ' advanced rule(s) active',
            sndDiag: 'Diagnostics',
            sndMap: 'Sound map',
            sndLoaded: 'loaded',
            sndNotLoaded: 'not loaded',
            sndDetected: 'detected',
            sndLast: 'Last detected sounds',
            sndOther: 'other players',
            sndNone: 'Shoot or play something to see what sounds here.',
            sndMapUrl: 'Sound map URL (JSON)',
            sndReload: 'Reload',
            sndNoPreview: 'To hear the original sound, something has to play in the game first.',
            sndFileBig: 'File too big (max 4 MB).',
            sndFileLong: 'Audio too long (max 20 s).',
            sndFileBad: 'Could not read that audio.',
            sndNote: 'Only changes what you hear, and max volume is 100%. Sounds with a positional effect (other players) are left alone.',
            emojiList: 'Decode player list & other text (continuous check)',
            modCount: 'Inventory counter',
            countOn: 'Show counter next to the inventory title',
            countTotal: 'Show wiki total (n/total)',
            countHint: 'Applies instantly',
            modEmoji: 'Emoji names',
            emojiOn: 'Show emojis instead of &#...',
            emojiPreview: 'Preview on the name field',
            emojiCanvas: 'Also decode drawn text (in-game names)',
            emojiPreviewLabel: 'Preview',
            emojiTool: 'Code converter',
            emojiPlaceholder: 'Type or paste emojis…',
            emojiCopy: 'Copy',
            emojiCopied: 'Copied!',
            emojiChars: 'characters',
            emojiNote: 'Each emoji takes about 9 characters as code, and the game may limit the name length.',
            catUi: 'Interface',
            modSoft: 'Soft UI',
            softOn: 'Enable soft UI',
            softRadius: 'Corner radius',
            softButtons: 'Soft buttons (hover glow, softer bevel)',
            softShadows: 'Soft shadows',
            softMotion: 'Smooth transitions & window fade-in',
            softScroll: 'Rounded scrollbars',
            softOwn: 'Also round Shell Mod windows',
            softFit: 'Fit inner backgrounds to the corners',
            softClip: 'Clip anything poking out of the corners',
            softReset: 'Reset',
            softHint: 'Applies instantly',
            menuTitle: 'Shell Mod Menu',
            catChw: "Chick'n Winner",
            modChw: 'Tier viewer & log',
            close: 'Close',
            autoShow: 'Open the window when a prize is won',
            maxHistory: 'Entries per history',
            debug: 'Debug mode (console)',
            popupSel: 'Game window selector',
            selHint: 'Change it only if the game changes its HTML',
            resetSel: 'Reset',
            resetAll: 'Reset settings',
            secAdvanced: 'Advanced',
            items: 'Items',
            eggs: 'Eggs',
            saveEggs: 'Save egg prizes in history',
            hideTier: 'Hide tier until the egg is opened',
            hiddenTier: 'Tier hidden',
            hiddenInfo: 'Shown once the egg is opened or when you close with the X',
            tabMain: 'Main',
            lastPrize: 'Last prize',
            noneYet: "You haven't won anything yet",
            rateInfo: (rate, eggs) => 'Approx. tier chance: ' + rate + ' · Worth ' + eggs + ' eggs',
            eggPrize: 'Egg prize (also given if you already own the item)',
            unknownTier: 'Unknown tier',
            unknownInfo: "This item isn't in the wiki list",
            settings: 'Settings',
            language: 'Language',
            showInGame: "Show tier inside Chick'n Winner",
            tiersToShow: 'Tiers to show',
            history: 'History',
            noRecords: 'No records',
            clear: 'Clear history',
            records: 'records',
            chance: 'Chance',
            eggsUnit: 'eggs'
        }
    };

    // ---------- Ajustes guardados ----------
    const defaultEmoji = () => ({ on: true, preview: true, canvas: true, list: true });
    const defaultCount = () => ({ on: true, total: true });
    const defaultSound = () => ({ on: true, rules: [], files: [], mapUrl: '', vol: 100, adv: false });
    const defaultSoft = () => ({ on: true, radius: 14, buttons: true, shadows: true, motion: true, scrollbars: true, own: true, fit: true, clip: true });
    const defaultRecolor = () => ({ on: true, target: 'auto', colors: {}, match: {}, adv: false });
    const defaultMiss = () => ({ on: true, hideOwned: true, autoExit: true });
    const defaultEmote = () => ({
        on: true, direct: false, menuKey: '|', secs: 3,
        slots: [{ key: '1', emoji: '🤑' }, { key: '2', emoji: '💀' }, { key: '3', emoji: '👍' }, { key: '4', emoji: '🤡' }, { key: '5', emoji: '👀' }]
    });
    const defaultNames = () => ({
        on: true, silver: true, gold: true, shine: true, me: true, adv: false, rgb: { r: 80, g: 200, b: 255 },
        rowSel: '.playerSlot',
        nameSel: '.playerSlot--name, [class*="playerSlot--name"]',
        vipSel: '[class*="vip" i], img[src*="vip" i], img[src*="egg" i]',
        meSel: '[class*="playerSlot--me"], [class*="is-me"]'
    });

    function loadSettings() {
        const s = { lang: 'en', corner: true, hideTier: true, saveEggs: true, histView: 'items', autoShow: true, maxHistory: 20, debug: false,
                    popupSelector: DEFAULT_POPUP_SELECTOR, tiers: {}, histOpen: true,
                    menu: { open: true, x: 20, y: 120, collapsed: {}, mods: { chw: false, soft: false, emoji: false, count: false, sound: false, recolor: false }, pos: {} },
                    soft: defaultSoft(), emoji: defaultEmoji(), count: defaultCount(), sound: defaultSound(), recolor: defaultRecolor(), names: defaultNames(), miss: defaultMiss(), emote: defaultEmote() };
        for (let i = 1; i <= 7; i++) s.tiers[i] = true;
        try {
            let raw = localStorage.getItem(SETTINGS_KEY);
            let migrated = false;
            if (!raw) { raw = localStorage.getItem(OLD_SETTINGS_KEY); migrated = true; }
            const r = JSON.parse(raw);
            if (r && typeof r === 'object') {
                // Al migrar de la versión anterior se descarta el idioma guardado (inglés por defecto)
                if (!migrated && (r.lang === 'es' || r.lang === 'en')) s.lang = r.lang;
                if (typeof r.corner === 'boolean') s.corner = r.corner;
                if (typeof r.hideTier === 'boolean') s.hideTier = r.hideTier;
                if (typeof r.saveEggs === 'boolean') s.saveEggs = r.saveEggs;
                if (r.histView === 'items' || r.histView === 'eggs') s.histView = r.histView;
                if (typeof r.autoShow === 'boolean') s.autoShow = r.autoShow;
                if (typeof r.debug === 'boolean') s.debug = r.debug;
                if (typeof r.maxHistory === 'number' && r.maxHistory >= 5 && r.maxHistory <= 100) s.maxHistory = Math.round(r.maxHistory);
                if (typeof r.popupSelector === 'string' && r.popupSelector.trim()) s.popupSelector = r.popupSelector.trim();
                if (typeof r.histOpen === 'boolean') s.histOpen = r.histOpen;
                if (r.emoji && typeof r.emoji === 'object') {
                    ['on', 'preview', 'canvas', 'list'].forEach((k) => {
                        if (typeof r.emoji[k] === 'boolean') s.emoji[k] = r.emoji[k];
                    });
                }
                if (r.sound && typeof r.sound === 'object') {
                    if (typeof r.sound.on === 'boolean') s.sound.on = r.sound.on;
                    if (typeof r.sound.mapUrl === 'string') s.sound.mapUrl = r.sound.mapUrl.slice(0, 300);
                    if (typeof r.sound.adv === 'boolean') s.sound.adv = r.sound.adv;
                    if (typeof r.sound.vol === 'number' && r.sound.vol >= 0 && r.sound.vol <= 100) s.sound.vol = Math.round(r.sound.vol);
                    if (Array.isArray(r.sound.files)) {
                        s.sound.files = r.sound.files.filter((f) => f && typeof f.id === 'string' && typeof f.name === 'string').slice(0, 20);
                    }
                    if (Array.isArray(r.sound.rules)) {
                        s.sound.rules = r.sound.rules.filter((x) => x && typeof x.from === 'string' && typeof x.to === 'string'
                            && (x.kind === 'game' || x.kind === 'file' || x.kind === 'mute')).slice(0, 60).map((x) => ({
                            id: String(x.id || x.from), from: x.from, kind: x.kind, to: x.to,
                            vol: (typeof x.vol === 'number' && x.vol >= 0 && x.vol <= 1) ? x.vol : 1
                        }));
                    }
                }
                if (r.count && typeof r.count === 'object') {
                    ['on', 'total'].forEach((k) => {
                        if (typeof r.count[k] === 'boolean') s.count[k] = r.count[k];
                    });
                }
                if (r.recolor && typeof r.recolor === 'object') {
                    const rc = r.recolor;
                    if (typeof rc.on === 'boolean') s.recolor.on = rc.on;
                    if (typeof rc.adv === 'boolean') s.recolor.adv = rc.adv;
                    if (typeof rc.target === 'string') s.recolor.target = rc.target.slice(0, 20);
                    if (rc.colors && typeof rc.colors === 'object') {
                        Object.keys(rc.colors).slice(0, 20).forEach((k) => {
                            const c = rc.colors[k];
                            if (c && /^#[0-9a-fA-F]{6}$/.test(c.hex)) s.recolor.colors[k] = { hex: c.hex, mode: c.mode === 'solid' ? 'solid' : 'tint' };
                        });
                    }
                    if (rc.match && typeof rc.match === 'object') {
                        Object.keys(rc.match).slice(0, 20).forEach((k) => { if (typeof rc.match[k] === 'string') s.recolor.match[k] = rc.match[k].slice(0, 80); });
                    }
                }
                if (r.emote && typeof r.emote === 'object') {
                    const re = r.emote;
                    ['on', 'direct'].forEach((k) => { if (typeof re[k] === 'boolean') s.emote[k] = re[k]; });
                    if (typeof re.menuKey === 'string' && re.menuKey.length >= 1 && re.menuKey.length <= 12) s.emote.menuKey = re.menuKey;
                    if (typeof re.secs === 'number' && re.secs >= 1 && re.secs <= 10) s.emote.secs = Math.round(re.secs);
                    if (Array.isArray(re.slots)) {
                        s.emote.slots = re.slots.filter((x) => x && typeof x.key === 'string' && typeof x.emoji === 'string').slice(0, 9)
                            .map((x) => ({ key: x.key.slice(0, 12), emoji: x.emoji.slice(0, 12) }));
                    }
                }
                if (r.miss && typeof r.miss === 'object') {
                    ['on', 'hideOwned', 'autoExit'].forEach((k) => { if (typeof r.miss[k] === 'boolean') s.miss[k] = r.miss[k]; });
                }
                if (r.names && typeof r.names === 'object') {
                    const rn = r.names;
                    ['on', 'silver', 'gold', 'shine', 'me', 'adv'].forEach((k) => { if (typeof rn[k] === 'boolean') s.names[k] = rn[k]; });
                    if (rn.rgb && typeof rn.rgb === 'object') {
                        ['r', 'g', 'b'].forEach((k) => { const v = rn.rgb[k]; if (typeof v === 'number' && v >= 0 && v <= 255) s.names.rgb[k] = Math.round(v); });
                    }
                    ['rowSel', 'nameSel', 'vipSel', 'meSel'].forEach((k) => { if (typeof rn[k] === 'string' && rn[k].trim()) s.names[k] = rn[k].trim().slice(0, 200); });
                }
                if (r.soft && typeof r.soft === 'object') {
                    ['on', 'buttons', 'shadows', 'motion', 'scrollbars', 'own', 'fit', 'clip'].forEach((k) => {
                        if (typeof r.soft[k] === 'boolean') s.soft[k] = r.soft[k];
                    });
                    if (typeof r.soft.radius === 'number' && r.soft.radius >= 0 && r.soft.radius <= 28) s.soft.radius = Math.round(r.soft.radius);
                }
                if (r.menu && typeof r.menu === 'object') {
                    if (r.menu.pos && typeof r.menu.pos === 'object') s.menu.pos = r.menu.pos;
                    if (typeof r.menu.open === 'boolean') s.menu.open = r.menu.open;
                    if (typeof r.menu.x === 'number') s.menu.x = r.menu.x;
                    if (typeof r.menu.y === 'number') s.menu.y = r.menu.y;
                    if (r.menu.collapsed && typeof r.menu.collapsed === 'object') s.menu.collapsed = r.menu.collapsed;
                    if (r.menu.mods && typeof r.menu.mods === 'object') s.menu.mods = Object.assign(s.menu.mods, r.menu.mods);
                }
                if (r.tiers) for (let i = 1; i <= 7; i++) if (typeof r.tiers[i] === 'boolean') s.tiers[i] = r.tiers[i];
            }
        } catch (e) {}
        return s;
    }
    let settings = loadSettings();
    function saveSettings() {
        try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
    }
    const t = (k) => I18N[settings.lang][k];

    // Registro de módulos del menú (cada módulo = una ventana que se abre desde el menú)
    const MODULES = [];
    function registerModule(m) { MODULES.push(m); }

    // ---------- Pool actual (Wave 2). Formato: "Nombre|tier" ----------
    const ITEM_LIST = [
        // Sombreros / accesorios
        'Sandcastle Hat|1','Scary Balloon Hat|1','Glasses|1','Golden Egg Trophy|1','30/30 Hat|1',
        'Train Conductor|2','Skull Hat|3','Blue & Yellow Toque|3','Orange Toxic Bandana|2','Gravy Hat|2',
        'Beret|2','JWBerry 3D Glasses|3','Tactical Vest|4','Drenched Bros|1','Photobooth Crown|2',
        'Bugs Hair|3','Star Bandana|2','Beehive Hat|1','Happy Bear Hat|1','Piano Hat|4',
        'Bronze Skull Hat|4','BBEgg Hat|5','Wero Viking Hair|3','Silver Chicken Skull Hat|5','Android Hat|3',
        'Surgical Mask Smile|4','Gold Skull Hat|6','Frisbee Damage Hat|4','Bronze Chicken Skull Hat|4',
        'Silver Skull Hat|5','Gelatinous Cube Hat|4','Dollar Sign Glasses|4','Scavenger Hunt Hat|6',
        'Slashy Camp Mask|5','The Cybercluck|5','Gold Chicken Skull Hat|6','Albino Book Hat|6',
        'Pigtails Hair|2','Discord Dev Day Crown|6','Jason Mask|6','Mmm Donut Hat|6','Chef Hat|6',
        'Definitely not Egg|6',
        // Stamps
        "Nate's Noodly Appendages Stamp|1",'Bacon Bacon Stamp|1','Tyrant Stamp|2','Trophy #1 Stamp|3',
        'GoE Sigil - Squid Stamp|3','Mecha-Nate Suckerguy Stamp|3','Pixel Heart Stamp|5',
        'Mecha-Nate Bottle Stamp|2','Polarized Moon Stamp|2','Mecha-Nate Squaree Stamp|4','Cut Diamond Stamp|1',
        'Griffin Chin Stamp|5','RAWR Stamp|3','Pixel Deal With It Sunglasses Stamp|4','Hazmatt POG Stamp|4',
        'Game Of The Year Stamp|3','Mecha-Nate Down Stamp|3','Ganbaru Okan Stamp|5','The Jaw Stamp|5',
        'Mecha-Nate Moai Stamp|7','Biggest Mouth Stamp|5','No Trying Stamp|6','Mecha-Nate Up Stamp|6',
        'Mecha-Nate Gurfield Stamp|6','Mecha-Nate Creep Stamp|7',
        // Armas
        'Mecha-Eggk-47|2','Flame Eggk-47|7','Albino Eggk-47|7',
        'BWD Fan-art Scrambler|3','Mecha-Scrambler|4','Green Snake Scrambler|6',
        'Mecha-Free Ranger|3','Rainbow Free Ranger|2','lifeofnurse Free Ranger|5','Flame Free Ranger|7','Buck Rogers Free Ranger|7',
        'Eggpire RPEGG|4','Buck Rogers RPEGG|7','Flame RPEGG|7',
        'Car Whipper|2','Flame Whipper|7',
        'Farm Crackshot|2','Wooden Grove Crackshot|5',
        'Pencil Tri-Hard|3','Albino Snake Tri-Hard|7','Buck Rogers Tri-Hard|7',
        'Mecha-Cluck 9mm|1','Steampunk Cluck 9mm|1','Raid Land Cluck 9mm|6','Buck Rogers Cluck 9mm|6',
        'Apple Grenade|1','Nuke Zone Grenade|1','Country Singer Grenade|4','Red Shell Grenade|4','Buck Rogers Grenade|7',
        'Eggflation Whisk|5','Mecha-Hammer|5','Medieval Key Melee|5','Buck Rogers Melee|7','Albino Snake Melee|7'
    ];

    const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
    const ITEM_TIERS = {};
    ITEM_LIST.forEach((e) => {
        const i = e.lastIndexOf('|');
        ITEM_TIERS[norm(e.slice(0, i))] = parseInt(e.slice(i + 1), 10);
    });

    function lookupTier(name) {
        const key = norm(name);
        if (ITEM_TIERS[key]) return ITEM_TIERS[key];
        if (key.length >= 6) {
            for (const k in ITEM_TIERS) {
                if (k.includes(key) || key.includes(k)) return ITEM_TIERS[k];
            }
        }
        return null;
    }

    function nameForItem(id) {
        try {
            const item = W.extern.catalog.findItemById(id);
            if (item) {
                const n = item.name || item.item_name || item.itemName || item.title;
                if (n) return n;
            }
        } catch (e) {}
        return 'Item #' + id;
    }

    const log = (...a) => settings.debug && console.log('[CHW Tier]', ...a);

    // Ventana original de Chick'n Winner (el selector se puede cambiar en Settings)
    function getPopup() {
        try { return document.querySelector(settings.popupSelector || DEFAULT_POPUP_SELECTOR); } catch (e) { return null; }
    }

    // ---------- Historial ----------
    function loadHistory() {
        try {
            const r = JSON.parse(localStorage.getItem(HISTORY_KEY));
            if (Array.isArray(r)) { r.forEach((e) => { e.pending = false; }); return r; }
        } catch (e) {}
        return [];
    }
    let history = loadHistory();
    function saveHistory() {
        let nItems = 0, nEggs = 0;
        const kept = [];
        for (let i = history.length - 1; i >= 0; i--) {
            const e = history[i];
            if (e.kind === 'egg') { if (nEggs++ < settings.maxHistory) kept.push(e); }
            else { if (nItems++ < settings.maxHistory) kept.push(e); }
        }
        history = kept.reverse();
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) {}
    }

    // ¿Hay que ocultar el tier de este premio todavía?
    const isHidden = (e) => !!(e && e.pending && settings.hideTier);

    // Texto del premio según idioma (los premios en huevos se traducen)
    function entryLabel(e) {
        // Mientras el premio está oculto no se revela ni el nombre ni la cantidad
        if (isHidden(e)) return '???';
        if (e.kind === 'egg' && typeof e.eggs === 'number') return e.eggs.toLocaleString() + ' ' + t('eggsUnit');
        return e.label;
    }

    // ---------- Estilos ----------
    const style = document.createElement('style');
    style.textContent = `
        #cwt-win * { box-sizing:border-box; margin:0; padding:0; }
        #cwt-win {
            position:fixed; top:120px; right:20px; z-index:2147483646; width:290px;
            font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd;
            border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333;
            user-select:none; display:block; overflow:hidden;
        }
        #cwt-win .cwt-title {
            background:#2a2a2a; padding:6px 10px; display:flex; align-items:center;
            justify-content:space-between; cursor:move; border-bottom:1px solid #111;
            font-size:12px; font-weight:700; letter-spacing:.5px;
        }
        #cwt-win .cwt-title small { color:#666; font-size:10px; font-weight:600; }
        #cwt-win .cwt-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; }
        #cwt-win .cwt-x:hover { color:#ff5f57; }
        #cwt-win .cwt-tabs { display:flex; background:#222; border-bottom:1px solid #111; }
        #cwt-win .cwt-tab {
            flex:1; padding:6px 0; text-align:center; font-size:10px; font-weight:700;
            letter-spacing:.8px; text-transform:uppercase; color:#666; background:transparent;
            border:none; border-bottom:2px solid transparent; cursor:pointer;
        }
        #cwt-win .cwt-tab.active { color:#fff; border-bottom-color:#4a9eff; }
        #cwt-win .cwt-tab:hover:not(.active) { color:#aaa; }
        #cwt-win .cwt-section {
            padding:4px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111;
            font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase;
            display:flex; align-items:center; justify-content:space-between;
        }
        #cwt-win .cwt-section.click { cursor:pointer; }
        #cwt-win .cwt-section.click:hover { background:#2d2d2d; }
        #cwt-win .cwt-section .cwt-count { color:#555; font-weight:600; }
        #cwt-win .cwt-last { padding:12px 10px; text-align:center; }
        #cwt-win .cwt-last-empty { color:#555; font-size:11px; letter-spacing:1px; text-transform:uppercase; padding:6px 0; }
        #cwt-win .cwt-name { font-size:15px; font-weight:700; color:#fff; word-break:break-word; }
        #cwt-win .cwt-badge {
            display:inline-block; margin-top:8px; padding:3px 12px; border-radius:2px;
            font-size:12px; font-weight:800; letter-spacing:.8px; text-transform:uppercase; color:#111;
        }
        #cwt-win .cwt-info { margin-top:7px; font-size:10px; color:#888; }
        #cwt-win .cwt-hist { max-height:180px; overflow-y:auto; }
        #cwt-win .cwt-scroll { max-height:340px; overflow-y:auto; }
        #cwt-win .cwt-scroll::-webkit-scrollbar { width:3px; }
        #cwt-win .cwt-scroll::-webkit-scrollbar-thumb { background:#4a9eff; }
        #cwt-win .cwt-input {
            width:100%; margin-top:4px; background:#141414; color:#ddd; border:1px solid #444;
            padding:4px 6px; font-size:11px; border-radius:2px; user-select:text; outline:none;
        }
        #cwt-win .cwt-input:focus { border-color:#4a9eff; }
        #cwt-win .cwt-hist::-webkit-scrollbar { width:3px; }
        #cwt-win .cwt-hist::-webkit-scrollbar-thumb { background:#4a9eff; }
        #cwt-win .cwt-row {
            display:flex; align-items:center; justify-content:space-between; gap:6px;
            padding:4px 10px; border-bottom:1px solid #1e1e1e; font-size:11px;
        }
        #cwt-win .cwt-hist .cwt-row:nth-child(even) { background:#1e1e1e; }
        #cwt-win .cwt-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        #cwt-win .cwt-row-tier { font-size:10px; font-weight:800; white-space:nowrap; }
        #cwt-win .cwt-footer {
            display:flex; align-items:center; justify-content:space-between;
            padding:5px 8px; background:#222; border-top:1px solid #111;
        }
        #cwt-win .cwt-btn {
            background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px;
            border-radius:2px; font-size:9px; font-weight:700; cursor:pointer;
            letter-spacing:.5px; text-transform:uppercase;
        }
        #cwt-win .cwt-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; }
        #cwt-win .cwt-btn.active { background:#4a9eff; color:#fff; border-color:#4a9eff; }
        #cwt-win .cwt-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; }
        #cwt-win .cwt-label { font-size:11px; color:#bbb; }
        #cwt-win .cwt-cfg-row { cursor:default; }
        #cwt-win .cwt-btns { display:flex; gap:4px; }
        #cwt-win .cwt-check {
            width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px;
            cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;
        }
        #cwt-win .cwt-check.on { background:#4a9eff; border-color:#4a9eff; }
        #cwt-win .cwt-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; }
        #cwt-win .cwt-chips { display:flex; gap:4px; padding:4px 10px 8px; }
        #cwt-win .cwt-chips.disabled { opacity:.35; pointer-events:none; }
        #cwt-win .cwt-chip {
            flex:1; text-align:center; padding:4px 0; font-size:11px; font-weight:800;
            border:1px solid #444; border-radius:2px; cursor:pointer; color:#555; background:#1b1b1b;
        }
        #cwt-win .cwt-chip.on { color:#111; }
        #cwt-win .cwt-chips-label { padding:4px 10px 0; font-size:10px; color:#777; text-transform:uppercase; letter-spacing:.5px; }

        #cwt-corner {
            position:fixed; left:16px; bottom:16px; z-index:2147483645;
            font-family:'Segoe UI',Arial,sans-serif; pointer-events:none;
            padding:8px 14px; background:rgba(20,20,20,.88);
            border:1px solid #333; border-left:4px solid #4a9eff;
            box-shadow:0 4px 16px rgba(0,0,0,.6);
            display:none; max-width:320px;
        }
        #cwt-corner .cwt-c-name { font-size:12px; font-weight:600; color:#ddd; word-break:break-word; }
        #cwt-corner .cwt-c-tier { font-size:18px; font-weight:800; letter-spacing:.6px; text-transform:uppercase; margin-top:2px; }
        #cwt-corner .cwt-c-q { font-size:40px; font-weight:900; color:#fff; line-height:1; text-align:center; padding:0 8px; }
        #cwt-corner .cwt-c-rate { font-size:12px; font-weight:600; color:#bbb; margin-top:2px; }
    `;
    (document.head || document.documentElement).appendChild(style);

    // ---------- Ventana ----------
    let win = null, titleName = null, titleHint = null, body = null;
    let visible = true;
    let currentEntry = null;   // premio del que se muestra el texto en la esquina
    let currentTab = 'main';   // 'main' | 'settings'

    // Abre/cierra la ventana del módulo (y recuerda el estado)
    function setVisible(v) {
        visible = v;
        if (win) win.style.display = v ? 'block' : 'none';
        settings.menu.mods.chw = v;
        saveSettings();
        renderMenu();
    }

    const el = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    };

    function sectionHeader(label, openKey, countText) {
        const h = el('div', 'cwt-section');
        const left = el('span', '', (settings[openKey] ? '▾ ' : '▸ ') + label);
        h.appendChild(left);
        if (countText) h.appendChild(el('span', 'cwt-count', countText));
        h.classList.add('click');
        h.onclick = () => { settings[openKey] = !settings[openKey]; saveSettings(); renderAll(); };
        return h;
    }

    function tierBadge(tier) {
        const b = el('div', 'cwt-badge', 'Tier ' + tier + ' · ' + TIERS[tier].name);
        b.style.background = TIERS[tier].color;
        return b;
    }

    function buildWindow() {
        if (win || !document.body) return;
        win = el('div');
        win.id = 'cwt-win';

        const title = el('div', 'cwt-title');
        titleName = el('span');
        titleHint = el('button', 'cwt-x', '✕');
        titleHint.onmousedown = (e) => e.stopPropagation();
        titleHint.onclick = () => setVisible(false);
        title.appendChild(titleName);
        title.appendChild(titleHint);
        win.appendChild(title);

        body = el('div');
        win.appendChild(body);
        document.body.appendChild(win);

        // arrastrar
        let drag = null;
        title.addEventListener('mousedown', (e) => {
            const r = win.getBoundingClientRect();
            drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
            e.preventDefault();
        });
        document.addEventListener('mousemove', (e) => {
            if (!drag) return;
            win.style.left = (e.clientX - drag.dx) + 'px';
            win.style.top = (e.clientY - drag.dy) + 'px';
            win.style.right = 'auto';
        });
        document.addEventListener('mouseup', () => { drag = null; });

        renderAll();
    }

    function fillLast(box, last) {
        box.innerHTML = '';
        if (!last) {
            box.appendChild(el('div', 'cwt-last-empty', t('noneYet')));
            return;
        }
        box.appendChild(el('div', 'cwt-name', (isHidden(last) ? '🎁 ' : (last.kind === 'egg' ? '🥚 ' : '🎩 ')) + entryLabel(last)));
        if (isHidden(last)) {
            const b = el('div', 'cwt-badge', t('hiddenTier'));
            b.style.background = '#555';
            b.style.color = '#ddd';
            box.appendChild(b);
            box.appendChild(el('div', 'cwt-info', t('hiddenInfo')));
            return;
        }
        if (last.tier) {
            const tr = TIERS[last.tier];
            box.appendChild(tierBadge(last.tier));
            box.appendChild(el('div', 'cwt-info', t('rateInfo')(tr.rate, tr.eggs.toLocaleString())));
        } else {
            const b = el('div', 'cwt-badge', t('unknownTier'));
            b.style.background = '#555';
            b.style.color = '#ddd';
            box.appendChild(b);
            box.appendChild(el('div', 'cwt-info', t('unknownInfo')));
        }
        if (last.kind === 'egg') box.appendChild(el('div', 'cwt-info', t('eggPrize')));
    }

    function renderSettings() {
        const wrap = el('div', 'cwt-scroll');

        // Idioma
        const langRow = el('div', 'cwt-row cwt-cfg-row');
        langRow.appendChild(el('span', 'cwt-label', t('language')));
        const btns = el('div', 'cwt-btns');
        [['es', 'ES'], ['en', 'EN']].forEach(([code, txt]) => {
            const b = el('button', 'cwt-btn' + (settings.lang === code ? ' active' : ''), txt);
            b.onclick = () => {
                settings.lang = code; saveSettings();
                renderAll(); renderCorner(); renderModules();
            };
            btns.appendChild(b);
        });
        langRow.appendChild(btns);
        wrap.appendChild(langRow);

        // Mostrar tier dentro de Chick'n Winner
        const cornerRow = el('div', 'cwt-row cwt-cfg-row');
        cornerRow.style.cursor = 'pointer';
        cornerRow.appendChild(el('span', 'cwt-label', t('showInGame')));
        cornerRow.appendChild(el('div', 'cwt-check' + (settings.corner ? ' on' : '')));
        cornerRow.onclick = () => { settings.corner = !settings.corner; saveSettings(); renderAll(); };
        wrap.appendChild(cornerRow);

        // Ocultar tier hasta abrir el huevo
        const hideRow = el('div', 'cwt-row cwt-cfg-row');
        hideRow.style.cursor = 'pointer';
        hideRow.appendChild(el('span', 'cwt-label', t('hideTier')));
        hideRow.appendChild(el('div', 'cwt-check' + (settings.hideTier ? ' on' : '')));
        hideRow.onclick = () => {
            settings.hideTier = !settings.hideTier; saveSettings();
            if (!settings.hideTier) revealAll();   // al apagarlo se revela lo pendiente
            renderAll(); renderCorner();
        };
        wrap.appendChild(hideRow);

        // Guardar premios de huevos en el historial
        const eggRow = el('div', 'cwt-row cwt-cfg-row');
        eggRow.style.cursor = 'pointer';
        eggRow.appendChild(el('span', 'cwt-label', t('saveEggs')));
        eggRow.appendChild(el('div', 'cwt-check' + (settings.saveEggs ? ' on' : '')));
        eggRow.onclick = () => { settings.saveEggs = !settings.saveEggs; saveSettings(); renderAll(); };
        wrap.appendChild(eggRow);

        // Abrir la ventana automáticamente al ganar
        const autoRow = el('div', 'cwt-row cwt-cfg-row');
        autoRow.style.cursor = 'pointer';
        autoRow.appendChild(el('span', 'cwt-label', t('autoShow')));
        autoRow.appendChild(el('div', 'cwt-check' + (settings.autoShow ? ' on' : '')));
        autoRow.onclick = () => { settings.autoShow = !settings.autoShow; saveSettings(); renderAll(); };
        wrap.appendChild(autoRow);

        // Registros por historial (de 5 en 5)
        const maxRow = el('div', 'cwt-row cwt-cfg-row');
        maxRow.appendChild(el('span', 'cwt-label', t('maxHistory')));
        const stepper = el('div', 'cwt-btns');
        const minus = el('button', 'cwt-btn', '−');
        const val = el('span', 'cwt-label', String(settings.maxHistory));
        val.style.minWidth = '24px'; val.style.textAlign = 'center'; val.style.alignSelf = 'center';
        const plus = el('button', 'cwt-btn', '+');
        const stepMax = (d) => {
            settings.maxHistory = Math.max(5, Math.min(100, settings.maxHistory + d));
            saveSettings(); saveHistory(); renderAll();
        };
        minus.onclick = () => stepMax(-5);
        plus.onclick = () => stepMax(5);
        stepper.appendChild(minus); stepper.appendChild(val); stepper.appendChild(plus);
        maxRow.appendChild(stepper);
        wrap.appendChild(maxRow);

        // Tiers a mostrar
        wrap.appendChild(el('div', 'cwt-chips-label', t('tiersToShow')));
        const chips = el('div', 'cwt-chips' + (settings.corner ? '' : ' disabled'));
        for (let i = 1; i <= 7; i++) {
            const on = settings.tiers[i];
            const c = el('div', 'cwt-chip' + (on ? ' on' : ''), String(i));
            c.title = 'Tier ' + i + ' · ' + TIERS[i].name + ' (' + TIERS[i].rate + ')';
            if (on) { c.style.background = TIERS[i].color; c.style.borderColor = TIERS[i].color; }
            c.onclick = () => { settings.tiers[i] = !settings.tiers[i]; saveSettings(); renderAll(); };
            chips.appendChild(c);
        }
        wrap.appendChild(chips);

        // ---- Avanzado ----
        wrap.appendChild(el('div', 'cwt-section', t('secAdvanced')));

        const dbgRow = el('div', 'cwt-row cwt-cfg-row');
        dbgRow.style.cursor = 'pointer';
        dbgRow.appendChild(el('span', 'cwt-label', t('debug')));
        dbgRow.appendChild(el('div', 'cwt-check' + (settings.debug ? ' on' : '')));
        dbgRow.onclick = () => { settings.debug = !settings.debug; saveSettings(); renderAll(); };
        wrap.appendChild(dbgRow);

        const selBox = el('div');
        selBox.style.padding = '6px 10px';
        selBox.appendChild(el('div', 'cwt-label', t('popupSel')));
        const input = el('input', 'cwt-input');
        input.type = 'text';
        input.value = settings.popupSelector;
        input.spellcheck = false;
        input.onchange = () => {
            const v = input.value.trim() || DEFAULT_POPUP_SELECTOR;
            try { document.querySelector(v); } catch (err) { input.style.borderColor = '#ff4040'; return; }  // selector inválido
            input.style.borderColor = '';
            settings.popupSelector = v; saveSettings();
        };
        selBox.appendChild(input);
        const selFoot = el('div');
        selFoot.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:4px;gap:6px';
        selFoot.appendChild(el('span', 'cwt-hint', t('selHint')));
        const resetSel = el('button', 'cwt-btn', t('resetSel'));
        resetSel.onclick = () => { settings.popupSelector = DEFAULT_POPUP_SELECTOR; saveSettings(); renderAll(); };
        selFoot.appendChild(resetSel);
        selBox.appendChild(selFoot);
        wrap.appendChild(selBox);

        const resetBox = el('div', 'cwt-footer');
        const resetAll = el('button', 'cwt-btn', t('resetAll'));
        resetAll.onclick = () => {
            try { localStorage.removeItem(SETTINGS_KEY); localStorage.removeItem(OLD_SETTINGS_KEY); } catch (err) {}
            const wasOpen = visible, softWas = softWin.isOpen(), emojiWas = emojiWin.isOpen(), countWas = countWin.isOpen(), soundWas = soundWin.isOpen();
            settings = loadSettings();
            settings.menu.mods.chw = wasOpen;
            settings.menu.mods.soft = softWas;
            settings.menu.mods.emoji = emojiWas;
            settings.menu.mods.count = countWas;
            settings.menu.mods.sound = soundWas;
            settings.menu.mods.recolor = recolorWin.isOpen();
            settings.menu.mods.names = namesWin.isOpen();
            settings.menu.mods.miss = missWin.isOpen();
            settings.menu.mods.emote = emoteWin.isOpen();
            saveSettings(); saveHistory();
            renderAll(); renderCorner();
            applyMenuPos(); setMenuDisplay(); renderMenu();
            applySoft(); renderModules(); startEmoji(); rebuildSoundRules();
        };
        resetBox.appendChild(resetAll);
        wrap.appendChild(resetBox);
        return wrap;
    }

    function renderHistory() {
        const wrap = el('div');
        const isEggView = settings.histView === 'eggs';
        const shown = history.filter((e) => (e.kind === 'egg') === isEggView);

        const sw = el('div', 'cwt-btns');
        sw.style.padding = '5px 10px';
        [['items', t('items')], ['eggs', t('eggs')]].forEach(([id, label]) => {
            const n = history.filter((e) => (e.kind === 'egg') === (id === 'eggs')).length;
            const b = el('button', 'cwt-btn' + (settings.histView === id ? ' active' : ''), label + ' (' + n + ')');
            b.style.flex = '1';
            b.onclick = () => { settings.histView = id; saveSettings(); renderAll(); };
            sw.appendChild(b);
        });
        wrap.appendChild(sw);

        const list = el('div', 'cwt-hist');
        if (!shown.length) {
            const e = el('div', 'cwt-row', t('noRecords'));
            e.style.color = '#555';
            list.appendChild(e);
        } else {
            shown.slice().reverse().forEach((h) => {
                const row = el('div', 'cwt-row');
                row.appendChild(el('span', 'cwt-row-name', entryLabel(h)));
                const tr = el('span', 'cwt-row-tier');
                if (isHidden(h)) {
                    tr.textContent = '…';
                    tr.style.color = '#777';
                } else if (h.tier) {
                    tr.textContent = 'T' + h.tier + ' ' + TIERS[h.tier].name;
                    tr.style.color = TIERS[h.tier].color;
                } else {
                    tr.textContent = '?';
                    tr.style.color = '#777';
                }
                row.appendChild(tr);
                list.appendChild(row);
            });
        }
        wrap.appendChild(list);

        const foot = el('div', 'cwt-footer');
        const clear = el('button', 'cwt-btn', t('clear'));
        clear.onclick = () => { history = history.filter((e) => (e.kind === 'egg') !== isEggView); saveHistory(); renderAll(); };
        foot.appendChild(clear);
        foot.appendChild(el('span', 'cwt-hint', shown.length + ' ' + t('records')));
        wrap.appendChild(foot);
        return wrap;
    }

    function renderAll() {
        if (!win) return;
        renderMenu();
        titleName.textContent = t('title');
        titleHint.title = t('close');
        body.innerHTML = '';

        // Pestañas
        const tabs = el('div', 'cwt-tabs');
        [['main', t('tabMain')], ['settings', t('settings')]].forEach(([id, label]) => {
            const b = el('button', 'cwt-tab' + (currentTab === id ? ' active' : ''), label);
            b.onclick = () => { currentTab = id; renderAll(); };
            tabs.appendChild(b);
        });
        body.appendChild(tabs);

        if (currentTab === 'settings') {
            body.appendChild(el('div', 'cwt-section', t('settings')));
            body.appendChild(renderSettings());
            return;
        }

        // Pestaña principal: último premio
        body.appendChild(el('div', 'cwt-section', t('lastPrize')));
        const lastBox = el('div', 'cwt-last');
        fillLast(lastBox, currentEntry || (history.length ? history[history.length - 1] : null));
        body.appendChild(lastBox);

        // Historial (minimizable)
        body.appendChild(sectionHeader(t('history'), 'histOpen', String(history.length)));
        if (settings.histOpen) body.appendChild(renderHistory());
    }

    // ---------- Texto dentro de la ventana original de Chick'n Winner ----------
    let corner = null, cornerActive = false;

    function ensureCorner() {
        if (corner || !document.body) return;
        corner = el('div');
        corner.id = 'cwt-corner';
        document.body.appendChild(corner);
    }

    function renderCorner() {
        ensureCorner();
        if (!corner) return;
        corner.innerHTML = '';
        if (!currentEntry) return;
        if (isHidden(currentEntry)) {
            corner.style.borderLeftColor = '#fff';
            corner.appendChild(el('div', 'cwt-c-q', '?'));
            return;
        }
        const tier = currentEntry.tier;

        corner.appendChild(el('div', 'cwt-c-name', entryLabel(currentEntry)));
        const tierEl = el('div', 'cwt-c-tier');
        const rateEl = el('div', 'cwt-c-rate');
        if (tier) {
            const tr = TIERS[tier];
            tierEl.textContent = 'Tier ' + tier + ' · ' + tr.name;
            tierEl.style.color = tr.color;
            corner.style.borderLeftColor = tr.color;
            rateEl.textContent = t('chance') + ': ' + tr.rate;
        } else {
            tierEl.textContent = t('unknownTier');
            tierEl.style.color = '#888';
            corner.style.borderLeftColor = '#555';
            rateEl.textContent = t('chance') + ': ?';
        }
        corner.appendChild(tierEl);
        corner.appendChild(rateEl);
    }

    function cornerShouldShow() {
        if (!cornerActive || !settings.corner || !currentEntry) return false;
        // Mientras está oculto siempre se muestra el "?" (filtrar por tier delataría el premio)
        if (isHidden(currentEntry)) return true;
        // Si el tier es desconocido, se muestra siempre que el texto esté activado
        return currentEntry.tier ? !!settings.tiers[currentEntry.tier] : true;
    }

    // Mantiene el texto pegado a la esquina inferior izquierda de la ventana original
    setInterval(() => {
        if (!corner) return;
        if (!cornerShouldShow()) { corner.style.display = 'none'; return; }
        const popup = getPopup();
        if (popup) {
            const r = popup.getBoundingClientRect();
            if (r.width === 0 || r.height === 0 || getComputedStyle(popup).display === 'none') {
                corner.style.display = 'none'; // la ventana está cerrada
                return;
            }
            corner.style.left = (r.left + 12) + 'px';
            corner.style.bottom = (window.innerHeight - r.bottom + 12) + 'px';
        } else {
            corner.style.left = '16px';   // plan B: esquina de la pantalla
            corner.style.bottom = '16px';
        }
        corner.style.display = 'block';
    }, 100);

    // ---------- Revelar el tier (huevo abierto o botón X) ----------
    function visibleEl(e) {
        if (!e) return false;
        const r = e.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        const cs = getComputedStyle(e);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }

    function isPrizeRevealed(entry) {
        const popup = getPopup();
        if (!popup || !visibleEl(popup)) return false;
        const wrap = popup.querySelector('#chickn-winner-wrapper') || popup;

        if (entry.kind === 'item') {
            const key = norm(entry.label);
            // El juego muestra el nombre del objeto cuando el huevo ya se abrió por completo
            const names = wrap.querySelectorAll('h4');
            for (const h of names) {
                if (visibleEl(h) && key && norm(h.textContent).includes(key)) return true;
            }
            // Plan B: el icono del objeto ya es visible
            const icon = wrap.querySelector('.grid-item canvas.equip_icon');
            return !!(icon && visibleEl(icon));
        }

        // Premio en huevos: aparece el número en algún título, o el huevo ya se rompió
        const digits = String(entry.eggs);
        const heads = wrap.querySelectorAll('h2, h3, h4, h5');
        for (const h of heads) {
            if (visibleEl(h) && h.textContent.replace(/\D/g, '') === digits) return true;
        }
        return ['eggOne', 'eggTwo', 'eggThree'].some((id) => {
            const x = document.getElementById(id);
            return !!(x && x.classList.contains('visibility-hidden'));
        });
    }

    let pendingEntries = [];   // premios aún sin revelar (todavía no están en el historial)

    function commitEntry(entry) {
        if (entry.kind !== 'egg' || settings.saveEggs) {
            history.push(entry);
            saveHistory();
        }
    }

    function revealAll() {
        let changed = false;
        pendingEntries.forEach((e) => { e.pending = false; commitEntry(e); changed = true; });
        pendingEntries = [];
        if (currentEntry && currentEntry.pending) { currentEntry.pending = false; changed = true; }
        if (changed) {
            renderAll();
            renderCorner();
            log('Tier revelado');
        }
    }

    setInterval(() => {
        if (!currentEntry || !currentEntry.pending) return;
        if (isPrizeRevealed(currentEntry)) revealAll();
    }, 150);

    // Botón X de la ventana de Chick'n Winner (no la tecla)
    document.addEventListener('click', (e) => {
        let x = null;
        try { x = e.target && e.target.closest && e.target.closest((settings.popupSelector || DEFAULT_POPUP_SELECTOR) + ' .popup_close'); } catch (err) {}
        if (x) revealAll();
    }, true);

    // ---------- Detección de premios ----------
    let lastSig = '';

    function addWin(entry) {
        entry.ts = Date.now();
        // Con el ocultamiento activado, el premio no entra al historial (ni se revela el tier)
        // hasta que el huevo se abre o se cierra la ventana con la X
        entry.pending = settings.hideTier;
        if (entry.pending) pendingEntries.push(entry);
        else commitEntry(entry);
        currentEntry = entry;
        cornerActive = true;
        renderAll();
        renderCorner();
        if (settings.autoShow) setVisible(true);
        log('Premio:', entry);
    }

    setInterval(() => {
        const app = W.vueApp;
        if (!app || !app.chw || !app.chw.reward) return;
        const r = app.chw.reward;
        const ids = Array.isArray(r.itemIds) ? r.itemIds.slice() : [];
        const eggs = typeof r.eggs === 'number' ? r.eggs : 0;

        if (!ids.length && !eggs) { lastSig = ''; cornerActive = false; revealAll(); return; }
        const sig = eggs + '|' + ids.join(',');
        if (sig === lastSig) return;
        lastSig = sig;

        if (eggs) {
            addWin({ kind: 'egg', eggs: eggs, label: eggs.toLocaleString() + ' eggs', tier: EGGS_TO_TIER[eggs] || null });
        }
        ids.forEach((id) => {
            const name = nameForItem(id);
            addWin({ kind: 'item', label: name, tier: lookupTier(name) });
        });
    }, 200);

    // ---------- Menú principal (estilo Mega Hack) ----------
    const MENU_VERSION = '3.4.0';
    let menuEl = null, menuBody = null, menuTitleEl = null, menuHintEl = null, menuLangBox = null;

    const menuStyle = document.createElement('style');
    menuStyle.textContent = `
        #smm * { box-sizing:border-box; margin:0; padding:0; }
        #smm {
            position:fixed; top:120px; left:20px; z-index:2147483647; width:220px;
            font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd;
            border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333;
            user-select:none; display:block; overflow:hidden;
        }
        #smm .smm-title {
            background:#2a2a2a; padding:6px 10px; display:flex; align-items:center;
            justify-content:space-between; cursor:move; border-bottom:1px solid #111;
            font-size:12px; font-weight:700; letter-spacing:.5px;
        }
        #smm .smm-ver { color:#555; font-size:9px; font-weight:600; margin-left:6px; }
        #smm .smm-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; }
        #smm .smm-x:hover { color:#ff5f57; }
        #smm .smm-cat {
            display:flex; align-items:center; justify-content:space-between; cursor:pointer;
            padding:5px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111;
            font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase;
        }
        #smm .smm-cat:hover { background:#2d2d2d; }
        #smm .smm-count { color:#555; font-weight:600; }
        #smm .smm-row {
            display:flex; align-items:center; justify-content:space-between; cursor:pointer;
            padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:12px; color:#ccc;
        }
        #smm .smm-row:hover { background:#222; color:#fff; }
        #smm .smm-check {
            width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px;
            display:flex; align-items:center; justify-content:center; flex-shrink:0;
        }
        #smm .smm-check.on { background:#4a9eff; border-color:#4a9eff; }
        #smm .smm-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; }
        #smm .smm-foot {
            display:flex; align-items:center; justify-content:space-between;
            padding:5px 8px; background:#222; border-top:1px solid #111;
        }
        #smm .smm-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; }
        #smm .smm-langs { display:flex; gap:4px; }
        #smm .smm-lang {
            background:#2a2a2a; color:#bbb; border:1px solid #444; padding:2px 7px; border-radius:2px;
            font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px;
        }
        #smm .smm-lang:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; }
        #smm .smm-lang.active { background:#4a9eff; color:#fff; border-color:#4a9eff; }
    `;
    (document.head || document.documentElement).appendChild(menuStyle);

    // Módulo 1: Chick'n Winner
    registerModule({
        id: 'chw',
        category: { id: 'chw', label: () => t('catChw') },
        name: () => t('modChw'),
        isOpen: () => visible,
        toggle: () => setVisible(!visible)
    });

    function applyMenuPos() {
        if (!menuEl) return;
        const m = settings.menu;
        const x = Math.max(0, Math.min(window.innerWidth - 60, m.x));
        const y = Math.max(0, Math.min(window.innerHeight - 30, m.y));
        menuEl.style.left = x + 'px';
        menuEl.style.top = y + 'px';
    }

    function setMenuDisplay() {
        if (menuEl) menuEl.style.display = settings.menu.open ? 'block' : 'none';
    }

    function setMenuOpen(v) {
        settings.menu.open = v;
        saveSettings();
        setMenuDisplay();
    }

    function renderMenu() {
        if (!menuBody) return;
        menuTitleEl.textContent = t('menuTitle');
        menuHintEl.textContent = t('hotkey');

        // Idioma
        menuLangBox.innerHTML = '';
        ['en', 'es'].forEach((code) => {
            const b = el('button', 'smm-lang' + (settings.lang === code ? ' active' : ''), code.toUpperCase());
            b.onclick = () => {
                settings.lang = code; saveSettings();
                renderAll(); renderCorner(); renderMenu(); renderModules();
            };
            menuLangBox.appendChild(b);
        });

        // Categorías desplegables con sus módulos
        menuBody.innerHTML = '';
        const cats = [];
        MODULES.forEach((m) => {
            let c = cats.find((x) => x.id === m.category.id);
            if (!c) { c = { id: m.category.id, label: m.category.label, mods: [] }; cats.push(c); }
            c.mods.push(m);
        });
        cats.forEach((c) => {
            const collapsed = !!settings.menu.collapsed[c.id];
            const head = el('div', 'smm-cat');
            head.appendChild(el('span', '', (collapsed ? '▸ ' : '▾ ') + c.label()));
            head.appendChild(el('span', 'smm-count', String(c.mods.length)));
            head.onclick = () => { settings.menu.collapsed[c.id] = !collapsed; saveSettings(); renderMenu(); };
            menuBody.appendChild(head);
            if (collapsed) return;
            c.mods.forEach((m) => {
                const row = el('div', 'smm-row');
                row.appendChild(el('span', '', m.name()));
                row.appendChild(el('div', 'smm-check' + (m.isOpen() ? ' on' : '')));
                row.onclick = () => m.toggle();
                menuBody.appendChild(row);
            });
        });
    }

    function buildMenu() {
        if (menuEl || !document.body) return;
        menuEl = el('div');
        menuEl.id = 'smm';

        const title = el('div', 'smm-title');
        const left = el('span');
        menuTitleEl = el('span');
        left.appendChild(menuTitleEl);
        left.appendChild(el('span', 'smm-ver', 'v' + MENU_VERSION));
        const x = el('button', 'smm-x', '✕');
        x.onmousedown = (e) => e.stopPropagation();
        x.onclick = () => setMenuOpen(false);
        title.appendChild(left);
        title.appendChild(x);
        menuEl.appendChild(title);

        menuBody = el('div');
        menuEl.appendChild(menuBody);

        const foot = el('div', 'smm-foot');
        menuHintEl = el('span', 'smm-hint');
        menuLangBox = el('div', 'smm-langs');
        foot.appendChild(menuHintEl);
        foot.appendChild(menuLangBox);
        menuEl.appendChild(foot);

        document.body.appendChild(menuEl);
        applyMenuPos();
        setMenuDisplay();

        // arrastrar el menú (la posición se recuerda)
        let drag = null;
        title.addEventListener('mousedown', (e) => {
            const r = menuEl.getBoundingClientRect();
            drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
            e.preventDefault();
        });
        document.addEventListener('mousemove', (e) => {
            if (!drag) return;
            settings.menu.x = e.clientX - drag.dx;
            settings.menu.y = e.clientY - drag.dy;
            applyMenuPos();
        });
        document.addEventListener('mouseup', () => {
            if (drag) { drag = null; saveSettings(); }
        });

        renderMenu();
    }

    // Tecla H: muestra u oculta el menú (no actúa si escribes en un campo de texto)
    document.addEventListener('keydown', (e) => {
        if (!e.key || e.key.toLowerCase() !== 'h') return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        const tg = e.target;
        if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
        setMenuOpen(!settings.menu.open);
    });

    // ---------- Ventanas de módulos (genérico) ----------
    const winStyle = document.createElement('style');
    winStyle.textContent = `
        .smm-win * { box-sizing:border-box; margin:0; padding:0; }
        .smm-win {
            position:fixed; top:140px; left:260px; z-index:2147483646; width:300px;
            font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd;
            border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333;
            user-select:none; display:block; overflow:hidden;
        }
        .smm-win .sw-title {
            background:#2a2a2a; padding:6px 10px; display:flex; align-items:center;
            justify-content:space-between; cursor:move; border-bottom:1px solid #111;
            font-size:12px; font-weight:700; letter-spacing:.5px;
        }
        .smm-win .sw-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; }
        .smm-win .sw-x:hover { color:#ff5f57; }
        .smm-win .sw-row {
            display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer;
            padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:11px; color:#bbb;
        }
        .smm-win .sw-row:hover { background:#222; }
        .smm-win .sw-row.static { cursor:default; }
        .smm-win .sw-row.static:hover { background:transparent; }
        .smm-win .sw-check {
            width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px;
            display:flex; align-items:center; justify-content:center; flex-shrink:0;
        }
        .smm-win .sw-check.on { background:#4a9eff; border-color:#4a9eff; }
        .smm-win .sw-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; }
        .smm-win .sw-range { padding:6px 12px 10px; border-bottom:1px solid #1e1e1e; }
        .smm-win .sw-range-head { display:flex; justify-content:space-between; font-size:11px; color:#bbb; margin-bottom:5px; }
        .smm-win .sw-range-head b { color:#fff; }
        .smm-win input[type=range] { width:100%; accent-color:#4a9eff; cursor:pointer; }
        .smm-win .sw-foot {
            display:flex; align-items:center; justify-content:space-between;
            padding:5px 8px; background:#222; border-top:1px solid #111;
        }
        .smm-win .sw-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; }
        .smm-win .sw-btn {
            background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px; border-radius:2px;
            font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; text-transform:uppercase;
        }
        .smm-win .sw-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; }
    `;
    (document.head || document.documentElement).appendChild(winStyle);

    // Crea una ventana de módulo: se abre/cierra desde el menú, se arrastra y recuerda posición y estado
    function createModuleWindow(id, titleKey, buildBody) {
        let w = null, titleEl = null, bodyEl = null;
        let open = !!settings.menu.mods[id];

        function place() {
            const p = settings.menu.pos[id];
            if (p && typeof p.x === 'number' && typeof p.y === 'number') {
                w.style.left = Math.max(0, Math.min(window.innerWidth - 60, p.x)) + 'px';
                w.style.top = Math.max(0, Math.min(window.innerHeight - 30, p.y)) + 'px';
            }
        }

        function ensure() {
            if (w || !document.body) return;
            w = el('div', 'smm-win');
            w.id = 'smm-win-' + id;
            const title = el('div', 'sw-title');
            titleEl = el('span');
            const x = el('button', 'sw-x', '✕');
            x.onmousedown = (e) => e.stopPropagation();
            x.onclick = () => api.set(false);
            title.appendChild(titleEl);
            title.appendChild(x);
            bodyEl = el('div');
            w.appendChild(title);
            w.appendChild(bodyEl);
            document.body.appendChild(w);
            place();

            let drag = null;
            title.addEventListener('mousedown', (e) => {
                const r = w.getBoundingClientRect();
                drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
                e.preventDefault();
            });
            document.addEventListener('mousemove', (e) => {
                if (!drag) return;
                settings.menu.pos[id] = { x: e.clientX - drag.dx, y: e.clientY - drag.dy };
                place();
            });
            document.addEventListener('mouseup', () => { if (drag) { drag = null; saveSettings(); } });
        }

        const api = {
            isOpen: () => open,
            render() {
                if (!w) return;
                titleEl.textContent = t(titleKey);
                bodyEl.innerHTML = '';
                buildBody(bodyEl);
            },
            // aplica el estado "open" a la pantalla
            sync() {
                if (open) { ensure(); api.render(); }
                if (w) w.style.display = open ? 'block' : 'none';
            },
            set(v) {
                open = v;
                settings.menu.mods[id] = v;
                saveSettings();
                api.sync();
                renderMenu();
            },
            toggle() { api.set(!open); }
        };
        return api;
    }

    // Botón "Diagnóstico": muestra un texto que se puede copiar y pegar para depurar
    function diagBox(getText) {
        const box = el('div', 'sw-box');
        const btn = el('button', 'sw-btn', t('sndDiag'));
        const ta = el('textarea', 'sw-input');
        ta.rows = 8; ta.readOnly = true; ta.style.cssText = 'display:none;margin-top:6px;resize:vertical';
        btn.onclick = () => {
            let txt = '';
            try { txt = getText(); } catch (e) { txt = 'error: ' + e; }
            ta.value = txt; ta.style.display = 'block'; ta.focus(); ta.select();
        };
        box.appendChild(btn); box.appendChild(ta);
        return box;
    }
    function softDiagText() {
        const desc = (e, pseudo) => {
            const cs = getComputedStyle(e, pseudo || null);
            const cls = (typeof e.className === 'string' && e.className.trim()) ? '.' + e.className.trim().replace(/\s+/g, '.') : '';
            return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + cls + ' | radius:' + cs.borderRadius + ' | overflow:' + cs.overflow
                + ' | border:' + cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor + ' | outline:' + cs.outlineWidth + ' ' + cs.outlineStyle
                + ' | shadow:' + cs.boxShadow.slice(0, 90) + ' | bg:' + cs.backgroundColor + (cs.backgroundImage !== 'none' ? ' ' + cs.backgroundImage.slice(0, 70) : '')
                + ' | clip:' + cs.clipPath;
        };
        const base = document.querySelector('#chickenNugget') || Array.from(document.querySelectorAll('.popup_window')).find(visibleEl);
        if (!base) return '(abre primero la ventana que falla, por ejemplo Chick\'n Winner, y vuelve a pulsar)';
        const out = ['--- ' + (base.id || base.className) + ' y sus padres ---'];
        let e = base, i = 0;
        while (e && e !== document.body && i++ < 6) { out.push(desc(e)); e = e.parentElement; }
        out.push('--- hijos ---');
        Array.from(base.children).forEach((c) => out.push(desc(c)));
        const w = base.querySelector('#chickn-winner-wrapper');
        if (w) Array.from(w.children).slice(0, 4).forEach((c) => out.push('  ' + desc(c)));
        out.push('--- pseudo-elementos ---');
        [base, base.parentElement].forEach((x) => {
            if (!x) return;
            ['::before', '::after'].forEach((ps) => {
                const cs = getComputedStyle(x, ps);
                if (cs.content && cs.content !== 'none') out.push((x.id || x.className) + ' ' + ps + ' content:' + cs.content + ' radius:' + cs.borderRadius + ' pos:' + cs.position);
            });
        });
        return out.join('\n');
    }

    // ---------- Módulo: UI suave ----------
    function softCss() {
        const o = settings.soft;
        if (!o.on) return '';
        const r = o.radius;
        const R = (k) => Math.round(r * k);
        let c = '';

        if (r > 0) {
            c += `
            .roundme_sm { border-radius:${R(0.55)}px !important; }
            .roundme_md { border-radius:${r}px !important; }
            .roundme_lg { border-radius:${R(1.4)}px !important; }
            .popup_window { border-radius:${R(1.2)}px !important; }
            .box_dark { border-radius:${r}px !important; }
            .ss_button { border-radius:${R(0.8)}px !important; }
            .grid-item { border-radius:${R(0.9)}px !important; }
            .popup_window input:not([type=checkbox]):not([type=radio]), .popup_window select, .popup_window textarea {
                border-radius:${R(0.6)}px !important;
            }`;
            if (o.fit) {
                c += `
                .popup_window > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; }
                .popup_window > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; }
                .popup_window::before, .popup_window::after { border-radius:inherit !important; }
                .box_dark > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; }
                .box_dark > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; }
                #chickenNugget { border-radius:${r}px !important; overflow:hidden !important; }
                #chickenNugget > header, #chickenNugget > footer, #chickenNugget > section { max-width:100%; }`;
            }
            if (o.clip) {
                c += `
                .popup_window { overflow:hidden !important; background-clip:padding-box !important; }`;
            }
        }
        if (o.shadows) {
            c += `
            .popup_window { box-shadow:0 12px 40px rgba(0,0,0,.45) !important; }
            .box_dark { box-shadow:0 4px 18px rgba(0,0,0,.28) !important; }
            .grid-item { box-shadow:0 2px 8px rgba(0,0,0,.25) !important; }
            .popup_window .box_dark, #chickenNugget { box-shadow:none !important; }`;
        }
        if (o.buttons) {
            c += `
            .ss_button { transition:filter .15s ease, box-shadow .15s ease, background-color .15s ease; }
            .ss_button:hover { filter:brightness(1.1); }
            .ss_button:active { filter:brightness(.95); }
            [class*="bevel_"] { box-shadow:0 3px 8px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.2) !important; }`;
        }
        if (o.motion) {
            c += `
            .grid-item, .popup_close { transition:filter .15s ease, box-shadow .15s ease, opacity .15s ease; }
            .grid-item:hover, .popup_close:hover { filter:brightness(1.12); }
            .popup_window { animation:smm-fade .2s ease-out; }
            @keyframes smm-fade { from { opacity:0; } to { opacity:1; } }`;
        }
        if (o.scrollbars) {
            c += `
            *::-webkit-scrollbar { width:8px; height:8px; }
            *::-webkit-scrollbar-track { background:transparent; }
            *::-webkit-scrollbar-thumb { background:rgba(255,255,255,.28); border-radius:8px; }
            *::-webkit-scrollbar-thumb:hover { background:rgba(255,255,255,.45); }`;
        }
        if (o.own) {
            if (r > 0) {
                c += `
                #smm, #cwt-win, .smm-win { border-radius:${R(0.9)}px !important; }
                #cwt-corner { border-radius:${R(0.7)}px !important; }
                #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-badge, #cwt-win .cwt-input,
                #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-input, .smm-win .sw-emo { border-radius:${R(0.5)}px !important; }
                #cwt-win .cwt-check, #smm .smm-check, .smm-win .sw-check { border-radius:${R(0.35)}px !important; }`;
            }
            c += `
            #smm, #cwt-win, .smm-win { box-shadow:0 10px 30px rgba(0,0,0,.5), 0 0 0 1px #333 !important; }
            #smm .smm-row, #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-tab,
            #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-row { transition:background-color .15s ease, color .15s ease, border-color .15s ease; }`;
        }
        return c;
    }

    let softStyleEl = null;
    function applySoft() {
        if (!softStyleEl) {
            softStyleEl = document.createElement('style');
            softStyleEl.id = 'smm-soft-style';
            (document.head || document.documentElement).appendChild(softStyleEl);
        }
        softStyleEl.textContent = softCss();
    }

    const softWin = createModuleWindow('soft', 'modSoft', (body) => {
        const o = settings.soft;

        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => { o[key] = !o[key]; saveSettings(); applySoft(); softWin.render(); };
            return row;
        };

        body.appendChild(toggleRow(t('softOn'), 'on'));

        // Curvatura de esquinas (0 a 28 px)
        const range = el('div', 'sw-range');
        const head = el('div', 'sw-range-head');
        head.appendChild(el('span', '', t('softRadius')));
        const val = el('b', '', o.radius + ' px');
        head.appendChild(val);
        const input = el('input');
        input.type = 'range';
        input.min = '0'; input.max = '28'; input.step = '1';
        input.value = String(o.radius);
        input.oninput = () => { o.radius = parseInt(input.value, 10); val.textContent = o.radius + ' px'; applySoft(); };
        input.onchange = () => saveSettings();
        range.appendChild(head);
        range.appendChild(input);
        body.appendChild(range);

        body.appendChild(toggleRow(t('softButtons'), 'buttons'));
        body.appendChild(toggleRow(t('softShadows'), 'shadows'));
        body.appendChild(toggleRow(t('softMotion'), 'motion'));
        body.appendChild(toggleRow(t('softScroll'), 'scrollbars'));
        body.appendChild(toggleRow(t('softOwn'), 'own'));
        body.appendChild(toggleRow(t('softFit'), 'fit'));
        body.appendChild(toggleRow(t('softClip'), 'clip'));

        body.appendChild(diagBox(softDiagText));

        const foot = el('div', 'sw-foot');
        foot.appendChild(el('span', 'sw-hint', t('softHint')));
        const reset = el('button', 'sw-btn', t('softReset'));
        reset.onclick = () => { settings.soft = defaultSoft(); saveSettings(); applySoft(); softWin.render(); };
        foot.appendChild(reset);
        body.appendChild(foot);
    });

    registerModule({
        id: 'soft',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modSoft'),
        isOpen: () => softWin.isOpen(),
        toggle: () => softWin.toggle()
    });

    // ---------- Módulo: Emojis en nombres (&#128512; -> 😀) ----------
    const emojiStyle = document.createElement('style');
    emojiStyle.textContent = `
        .smm-win .sw-sec {
            padding:4px 12px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111;
            font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase;
        }
        .smm-win .sw-box { padding:8px 12px; border-bottom:1px solid #1e1e1e; }
        .smm-win .sw-input {
            width:100%; background:#141414; color:#ddd; border:1px solid #444; padding:5px 7px;
            font-size:13px; border-radius:2px; user-select:text; outline:none;
        }
        .smm-win .sw-input:focus { border-color:#4a9eff; }
        .smm-win .sw-emos { display:flex; flex-wrap:wrap; gap:3px; margin-top:6px; }
        .smm-win .sw-emo {
            width:28px; height:28px; font-size:16px; line-height:1; background:#222; border:1px solid #333;
            border-radius:2px; cursor:pointer;
        }
        .smm-win .sw-emo:hover { background:#2d2d2d; border-color:#4a9eff; }
        .smm-win .sw-out {
            margin-top:8px; padding:6px 7px; background:#141414; border:1px solid #333; border-radius:2px;
            font:11px/1.4 Consolas, monospace; color:#9fd0ff; word-break:break-all; user-select:text; min-height:26px;
        }
        .smm-win .sw-meta { display:flex; align-items:center; justify-content:space-between; margin-top:6px; }
        .smm-win .sw-note { padding:6px 12px 8px; font-size:10px; color:#777; line-height:1.35; }
        #smm-emoji-preview {
            position:fixed; z-index:2147483646; display:none; pointer-events:none; max-width:360px;
            padding:5px 12px; background:rgba(27,27,27,.95); color:#fff; font:14px 'Segoe UI',Arial,sans-serif;
            border-left:3px solid #4a9eff; border-radius:6px; box-shadow:0 6px 18px rgba(0,0,0,.45);
            white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
        }
        #smm-emoji-preview b { color:#888; font-size:10px; letter-spacing:.6px; text-transform:uppercase; margin-right:8px; }
    `;
    (document.head || document.documentElement).appendChild(emojiStyle);

    // Convierte &#128512; / &#128512 / &#x1F600; en el carácter. Solo caracteres visibles y seguros.
    const ENTITY_RE = /&#(?:[xX]([0-9a-fA-F]{1,6})|(\d{1,7}));?/g;
    function validCodePoint(cp) {
        if (!(cp >= 0x20 && cp <= 0x10FFFF)) return false;
        if (cp >= 0x7F && cp <= 0x9F) return false;                 // controles
        if (cp >= 0xD800 && cp <= 0xDFFF) return false;             // sustitutos
        if (cp === 0x200B || cp === 0x200C || cp === 0x200E || cp === 0x200F) return false;   // invisibles (se permite ZWJ 200D)
        if (cp >= 0x202A && cp <= 0x202E) return false;             // cambios de dirección del texto
        if (cp >= 0x2060 && cp <= 0x2064) return false;
        if (cp >= 0x2066 && cp <= 0x2069) return false;
        if (cp === 0xFEFF) return false;
        return true;
    }
    function decodeEntities(str) {
        if (typeof str !== 'string' || str.indexOf('&#') === -1) return str;
        return str.replace(ENTITY_RE, (m, hex, dec) => {
            const cp = hex ? parseInt(hex, 16) : parseInt(dec, 10);
            return validCodePoint(cp) ? String.fromCodePoint(cp) : m;
        });
    }
    function encodeEmojis(text) {
        return Array.from(text).map((ch) => {
            const cp = ch.codePointAt(0);
            return cp > 127 ? '&#' + cp + ';' : ch;
        }).join('');
    }

    // --- Texto normal de la página ---
    const SKIP_SEL = '#smm, #cwt-win, #cwt-corner, #smm-emoji-preview, .smm-win, script, style, textarea';
    function decodeTextNode(n) {
        const v = n.nodeValue;
        if (!v || v.indexOf('&#') === -1) return;
        const p = n.parentElement;
        if (!p || (p.closest && p.closest(SKIP_SEL))) return;
        const d = decodeEntities(v);
        if (d !== v) n.nodeValue = d;
    }
    function scanTree(root) {
        if (!root) return;
        if (root.nodeType === 3) { decodeTextNode(root); return; }
        if (root.nodeType !== 1) return;
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = w.nextNode())) decodeTextNode(n);
    }

    let emojiObserver = null;
    function startEmoji() {
        if (!document.body) return;
        if (!emojiObserver) {
            emojiObserver = new MutationObserver((records) => {
                if (!settings.emoji.on) return;
                for (const r of records) {
                    if (r.type === 'characterData') decodeTextNode(r.target);
                    else r.addedNodes.forEach((n) => scanTree(n));
                }
            });
            emojiObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
        }
        if (settings.emoji.on) scanTree(document.body);
    }

    // Revisión continua: decodifica la lista de jugadores y atributos (title, aria-label)
    function sweepEmoji() {
        if (!settings.emoji.on || !settings.emoji.list || !document.body) return;
        scanTree(document.body);
        document.body.querySelectorAll('[title*="&#"], [aria-label*="&#"]').forEach((e) => {
            if (e.closest(SKIP_SEL)) return;
            ['title', 'aria-label'].forEach((a) => {
                const v = e.getAttribute(a);
                if (v && v.indexOf('&#') !== -1) e.setAttribute(a, decodeEntities(v));
            });
        });
    }
    setInterval(sweepEmoji, 500);

    // --- Texto dibujado en canvas (por ejemplo, nombres sobre los jugadores) ---
    (function patchCanvas() {
        const proto = W.CanvasRenderingContext2D && W.CanvasRenderingContext2D.prototype;
        if (!proto || proto.__smmEmoji) return;
        ['fillText', 'strokeText', 'measureText'].forEach((fn) => {
            const orig = proto[fn];
            if (typeof orig !== 'function') return;
            proto[fn] = function (text, ...rest) {
                if (settings.emoji.on && settings.emoji.canvas && typeof text === 'string' && text.indexOf('&#') !== -1) {
                    text = decodeEntities(text);
                }
                return orig.call(this, text, ...rest);
            };
        });
        proto.__smmEmoji = true;
    })();

    // --- Vista previa junto al campo del nombre ---
    let previewEl = null;
    const isNameField = (inp) => /nick|name/i.test([inp.id, inp.name, inp.className, inp.placeholder].join(' '));

    function updatePreview() {
        if (!previewEl) {
            if (!document.body) return;
            previewEl = el('div');
            previewEl.id = 'smm-emoji-preview';
            document.body.appendChild(previewEl);
        }
        if (!settings.emoji.on || !settings.emoji.preview) { previewEl.style.display = 'none'; return; }

        const active = document.activeElement;
        const inputs = Array.from(document.querySelectorAll('input[type=text], input:not([type])'));
        const pick = inputs.find((i) => i === active && decodeEntities(i.value) !== i.value)
                  || inputs.find((i) => isNameField(i) && decodeEntities(i.value) !== i.value);
        if (!pick) { previewEl.style.display = 'none'; return; }

        const r = pick.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) { previewEl.style.display = 'none'; return; }
        previewEl.innerHTML = '';
        previewEl.appendChild(el('b', '', t('emojiPreviewLabel')));
        previewEl.appendChild(document.createTextNode(decodeEntities(pick.value)));
        previewEl.style.display = 'block';
        const h = previewEl.offsetHeight;
        const below = r.bottom + 6 + h < window.innerHeight;
        previewEl.style.left = Math.max(4, r.left) + 'px';
        previewEl.style.top = (below ? r.bottom + 6 : Math.max(4, r.top - h - 6)) + 'px';
    }
    setInterval(updatePreview, 300);
    document.addEventListener('input', () => setTimeout(updatePreview, 0), true);

    // --- Ventana del módulo ---
    let emojiToolText = '';
    const QUICK_EMOJIS = ['😀','😂','😎','🥳','😈','💀','👑','🔥','⭐','❤️','🥚','🐔','🐣','🎯','💎','⚡','🌈','🍀','🎮','👻','🤖','🦄','🐱','🍳'];

    async function copyText(txt) {
        try { await navigator.clipboard.writeText(txt); return true; }
        catch (e) {
            try {
                const ta = document.createElement('textarea');
                ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0;left:-999px';
                document.body.appendChild(ta); ta.select();
                const ok = document.execCommand('copy');
                ta.remove();
                return ok;
            } catch (e2) { return false; }
        }
    }

    const emojiWin = createModuleWindow('emoji', 'modEmoji', (body) => {
        const o = settings.emoji;
        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => {
                o[key] = !o[key]; saveSettings();
                if (key === 'on' && o.on) startEmoji();
                emojiWin.render();
            };
            return row;
        };
        body.appendChild(toggleRow(t('emojiOn'), 'on'));
        body.appendChild(toggleRow(t('emojiPreview'), 'preview'));
        body.appendChild(toggleRow(t('emojiCanvas'), 'canvas'));
        body.appendChild(toggleRow(t('emojiList'), 'list'));

        // Convertidor: emoji -> código para pegar en el nombre
        body.appendChild(el('div', 'sw-sec', t('emojiTool')));
        const box = el('div', 'sw-box');
        const input = el('input', 'sw-input');
        input.type = 'text';
        input.placeholder = t('emojiPlaceholder');
        input.value = emojiToolText;
        input.spellcheck = false;
        box.appendChild(input);

        const grid = el('div', 'sw-emos');
        QUICK_EMOJIS.forEach((em) => {
            const b = el('button', 'sw-emo', em);
            b.onclick = () => { input.value += em; refresh(); };
            grid.appendChild(b);
        });
        box.appendChild(grid);

        const out = el('div', 'sw-out');
        box.appendChild(out);
        const meta = el('div', 'sw-meta');
        const count = el('span', 'sw-hint');
        const copy = el('button', 'sw-btn', t('emojiCopy'));
        copy.onclick = async () => {
            const ok = await copyText(out.textContent);
            copy.textContent = ok ? t('emojiCopied') : '✕';
            setTimeout(() => { copy.textContent = t('emojiCopy'); }, 1200);
        };
        meta.appendChild(count);
        meta.appendChild(copy);
        box.appendChild(meta);
        body.appendChild(box);

        function refresh() {
            emojiToolText = input.value;
            const code = encodeEmojis(input.value);
            out.textContent = code;
            count.textContent = Array.from(code).length + ' ' + t('emojiChars');
        }
        input.oninput = refresh;
        refresh();

        body.appendChild(el('div', 'sw-note', t('emojiNote')));
    });

    registerModule({
        id: 'emoji',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modEmoji'),
        isOpen: () => emojiWin.isOpen(),
        toggle: () => emojiWin.toggle()
    });

    // ---------- Módulo: Contador de inventario (n o n/total junto al nombre) ----------
    const CNT_PAGES = {
        'EggK-47': 'EggK-47', 'Scrambler': 'Scrambler', 'Free Ranger': 'Free_Ranger', 'RPEGG': 'RPEGG',
        'Whipper': 'Whipper', 'Crackshot': 'Crackshot', 'Tri-Hard': 'Tri-Hard',
        secondary: 'Cluck_9mm', stamp: 'Stamp', hat: 'Hat', grenade: 'Grenade', melee: 'Melee'
    };
    const CNT_TYPES = ['primary', 'secondary', 'stamp', 'hat', 'grenade', 'melee'];
    const cntWiki = {};   // clave -> lista de nombres, 'cargando' o 'error'
    const cntMine = {};   // clave -> Set de nombres que tienes
    let cntCurrent = null;

    const cntStyle = document.createElement('style');
    cntStyle.textContent = '#equip_panel_right .equip-title[data-contador]::after { content: " (" attr(data-contador) ")"; }';
    (document.head || document.documentElement).appendChild(cntStyle);

    // Lee los nombres de items de la página de la wiki (solo se usan para sacar el total)
    function cntParseWiki(html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const names = new Map();
        const add = (name) => {
            name = (name || '').replace(/\[.*?\]/g, '').trim();
            if (!name || name.length > 60 || names.has(norm(name))) return;
            names.set(norm(name), name);
        };
        doc.querySelectorAll('table').forEach((table) => {
            let colName = -1;
            table.querySelectorAll('tr').forEach((row) => {
                const cells = [...row.children];
                const texts = cells.map((c) => c.textContent.trim().toLowerCase());
                const n = texts.findIndex((x) => x === 'name' || x === 'item name');
                if (n !== -1) { colName = n; return; }
                if (colName === -1 || !cells[colName]) return;
                if (row.querySelector('img')) add(cells[colName].textContent);
            });
        });
        if (!names.size) {
            doc.querySelectorAll('.wikia-gallery-item, .gallerybox').forEach((g) => {
                const c = g.querySelector('.lightbox-caption, .gallerytext');
                add(c && c.textContent);
            });
        }
        return [...names.values()];
    }

    function cntRequest(key) {
        if (!CNT_PAGES[key] || cntWiki[key] || typeof GM_xmlhttpRequest !== 'function') return;
        cntWiki[key] = 'cargando';
        const fail = () => { cntWiki[key] = 'error'; };
        GM_xmlhttpRequest({
            method: 'GET',
            url: 'https://shellshockers.fandom.com/api.php?action=parse&prop=text&format=json&redirects=1&page=' + encodeURIComponent(CNT_PAGES[key]),
            timeout: 15000,
            onerror: fail,
            ontimeout: fail,
            onload: (r) => {
                try {
                    const list = cntParseWiki(JSON.parse(r.responseText).parse.text['*']);
                    cntWiki[key] = list.length ? list : 'error';
                } catch (e) { log('Contador', key, e); fail(); }
            }
        });
    }

    function cntUpdate() {
        const panel = document.querySelector('#equip_panel_right');
        const h3 = panel && panel.querySelector('.equip-title');
        if (!h3) return;
        if (W.__smmOwnAll) return;   // en el modo faltantes la lista incluye items que no tienes: no contar
        if (!settings.count.on) { delete h3.dataset.contador; return; }
        const active = panel.querySelector('.ico_itemtype.selected');
        if (!active) return;

        const type = CNT_TYPES.find((x) => active.classList.contains('type-selector-' + x));
        const title = (h3.firstChild && h3.firstChild.textContent || '').trim();
        cntCurrent = type === 'primary' ? title : type;
        if (!cntCurrent) return;

        // Con una búsqueda activa la lista está filtrada, así que no se vuelve a leer
        const search = panel.querySelector('input[name="item-search"]');
        if (!(search && search.value)) {
            const names = [...panel.querySelectorAll('#equip_grid .tool-tip h4')].map((e) => norm(e.textContent));
            if (names.length) cntMine[cntCurrent] = new Set(names);
        }

        if (settings.count.total) cntRequest(cntCurrent);
        if (!cntMine[cntCurrent]) { delete h3.dataset.contador; return; }
        const n = cntMine[cntCurrent].size;
        const list = cntWiki[cntCurrent];
        if (settings.count.total && Array.isArray(list)) {
            const missing = list.filter((nm) => !cntMine[cntCurrent].has(norm(nm))).length;
            h3.dataset.contador = n + '/' + (n + missing);
        } else {
            h3.dataset.contador = n;
        }
    }
    setInterval(cntUpdate, 300);

    const countWin = createModuleWindow('count', 'modCount', (body) => {
        const o = settings.count;
        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => { o[key] = !o[key]; saveSettings(); cntUpdate(); countWin.render(); };
            return row;
        };
        body.appendChild(toggleRow(t('countOn'), 'on'));
        body.appendChild(toggleRow(t('countTotal'), 'total'));
        const foot = el('div', 'sw-foot');
        foot.appendChild(el('span', 'sw-hint', t('countHint')));
        body.appendChild(foot);
    });

    registerModule({
        id: 'count',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modCount'),
        isOpen: () => countWin.isOpen(),
        toggle: () => countWin.toggle()
    });

    // ---------- Módulo: Sonidos (reemplazar sonidos del juego) ----------
    // El juego guarda todos sus sonidos en un solo audio ("sprite") y reproduce cada uno con
    // AudioBufferSourceNode.start(cuándo, desde, duración). Aquí se detecta cuál suena (por el
    // segundo "desde") y, si hay una regla, se reproduce otro sonido en su lugar.
    const SND = {
        map: null,              // nombre -> { start, end }
        names: [],
        byStart: new Map(),     // milisegundos de inicio -> nombre
        total: 0,               // duración total del audio con todos los sonidos
        buffer: null,           // AudioBuffer del juego que contiene todos los sonidos
        origStart: null,
        files: {},              // id -> AudioBuffer (audios del usuario)
        ruleByName: new Map(),
        detected: 0, log: [], logVer: 0, hook: false, mapTries: 0, pctx: null
    };

    function rebuildSoundRules() {
        SND.ruleByName = new Map(settings.sound.rules.map((r) => [r.from, r]));
    }

    function applySoundMap(sm) {
        const map = {}, by = new Map();
        let total = 0;
        Object.keys(sm).forEach((n) => {
            const e = sm[n];
            if (!e || typeof e.start !== 'number' || typeof e.end !== 'number') return;
            map[n] = { start: e.start, end: e.end };
            by.set(Math.round(e.start * 1000), n);
            if (e.end > total) total = e.end;
        });
        SND.map = map; SND.byStart = by; SND.total = total;
        SND.names = Object.keys(map).sort();
    }

    // Busca el mapa de sonidos (JSON): el que indiques, el que ya cargó el juego o la ruta habitual
    async function loadSoundMap() {
        const urls = [];
        if (settings.sound.mapUrl) urls.push(settings.sound.mapUrl);
        try {
            performance.getEntriesByType('resource').forEach((e) => {
                if (/sound/i.test(e.name) && /\.json(\?|$)/i.test(e.name)) urls.push(e.name);
                const m = e.name.match(/^(.*\/sounds?)\.(webm|ogg|mp3)(\?.*)?$/i);
                if (m) urls.push(m[1] + '.json');
            });
        } catch (e) {}
        urls.push(location.origin + '/sound/sounds.json');
        for (const u of Array.from(new Set(urls))) {
            try {
                const r = await fetch(u);
                if (!r.ok) continue;
                const j = await r.json();
                if (j && j.spritemap) { applySoundMap(j.spritemap); log('Mapa de sonidos:', u, SND.names.length); return true; }
            } catch (e) {}
        }
        return false;
    }

    // ¿El sonido pasa por un nodo de posición 3D? (sonidos de otros jugadores)
    function isSpatial(dest) {
        let n = dest, i = 0;
        while (n && i++ < 6) {
            if (n.constructor && n.constructor.name === 'PannerNode') return true;
            n = n.__smmOut;
        }
        return false;
    }

    function recordSound(name, spatial) {
        SND.detected++;
        SND.log = SND.log.filter((x) => !(x.name === name && x.spatial === spatial));
        SND.log.unshift({ name, spatial, ts: Date.now() });
        if (SND.log.length > 12) SND.log.pop();
        SND.logVer++;
    }

    function applySoundRule(node, rule, when, dest) {
        if (!dest) return;
        let buf = null, off = 0, dur;
        if (rule.kind === 'game') {
            const tg = SND.map && SND.map[rule.to];
            if (!tg || !SND.buffer) return;
            buf = SND.buffer; off = tg.start; dur = tg.end - tg.start;
        } else if (rule.kind === 'file') {
            buf = SND.files[rule.to];
            if (!buf) return;           // todavía no se decodificó: suena el original
        }
        const vol = Math.max(0, Math.min(1, rule.vol));
        try { node.disconnect(); } catch (e) {}              // el original sigue su ciclo pero en silencio
        if (rule.kind === 'mute' || vol === 0) return;
        const ctx = node.context;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        try { src.playbackRate.value = node.playbackRate.value; } catch (e) {}
        let out = dest;
        if (vol < 1) { const g = ctx.createGain(); g.gain.value = vol; g.connect(dest); out = g; }
        src.connect(out);                                    // mismo volumen general del juego
        if (rule.kind === 'game') SND.origStart.call(src, when, off, dur);
        else SND.origStart.call(src, when);
        node.__smmRepl = src;
    }

    function soundHook(node, when, offset) {
        if (!SND.map || typeof offset !== 'number') return;
        const buf = node.buffer;
        if (!buf) return;
        if (SND.buffer !== buf) {
            if (Math.abs(buf.duration - SND.total) > 8) return;   // no es el audio de sonidos del juego
            SND.buffer = buf;
        }
        const k = Math.round(offset * 1000);
        const name = SND.byStart.get(k) || SND.byStart.get(k - 1) || SND.byStart.get(k + 1);
        if (!name) return;
        const dest = node.__smmOut;
        const spatial = isSpatial(dest);
        if (settings.sound.on || soundWin.isOpen()) recordSound(name, spatial);
        if (!settings.sound.on || spatial) return;
        const rule = SND.ruleByName.get(name);
        if (rule) applySoundRule(node, rule, when, dest);
    }

    (function installAudioHook() {
        const P = W.AudioBufferSourceNode && W.AudioBufferSourceNode.prototype;
        const N = W.AudioNode && W.AudioNode.prototype;
        if (!P || !N || P.__smmSnd) return;
        const origConnect = N.connect, origStop = P.stop;
        SND.origStart = P.start;
        N.connect = function (dest, ...rest) {
            if (dest && typeof dest === 'object') { try { this.__smmOut = dest; } catch (e) {} }
            return origConnect.call(this, dest, ...rest);
        };
        P.stop = function (...a) {
            if (this.__smmRepl) { try { origStop.apply(this.__smmRepl, a); } catch (e) {} }
            return origStop.apply(this, a);
        };
        P.start = function (when, offset) {
            try { soundHook(this, when, offset); } catch (e) { log('sonido', e); }
            return SND.origStart.apply(this, arguments);
        };
        P.__smmSnd = true;
        SND.hook = true;
    })();

    // --- Audios del usuario (se guardan en IndexedDB del navegador) ---
    function idbOpen() {
        return new Promise((res, rej) => {
            const rq = indexedDB.open('smm-sounds', 1);
            rq.onupgradeneeded = () => rq.result.createObjectStore('files');
            rq.onsuccess = () => res(rq.result);
            rq.onerror = () => rej(rq.error);
        });
    }
    async function idbPut(id, data) {
        const db = await idbOpen();
        return new Promise((res, rej) => {
            const tx = db.transaction('files', 'readwrite');
            tx.objectStore('files').put(data, id);
            tx.oncomplete = () => res();
            tx.onerror = () => rej(tx.error);
        });
    }
    async function idbGet(id) {
        const db = await idbOpen();
        return new Promise((res, rej) => {
            const rq = db.transaction('files').objectStore('files').get(id);
            rq.onsuccess = () => res(rq.result);
            rq.onerror = () => rej(rq.error);
        });
    }
    async function idbDel(id) {
        const db = await idbOpen();
        return new Promise((res) => {
            const tx = db.transaction('files', 'readwrite');
            tx.objectStore('files').delete(id);
            tx.oncomplete = () => res();
            tx.onerror = () => res();
        });
    }
    async function decodeBytes(bytes) {
        const Off = W.OfflineAudioContext || W.webkitOfflineAudioContext;
        return await new Off(1, 1, 44100).decodeAudioData(bytes.slice(0));
    }
    async function loadSoundFiles() {
        for (const f of settings.sound.files) {
            try {
                const bytes = await idbGet(f.id);
                if (bytes) SND.files[f.id] = await decodeBytes(bytes);
            } catch (e) { log('audio', f.name, e); }
        }
    }

    function startSound() {
        rebuildSoundRules();
        loadSoundFiles();
        const tick = () => {
            if (SND.map || SND.mapTries >= 12) return;
            SND.mapTries++;
            loadSoundMap().then(() => { if (!SND.map) setTimeout(tick, 5000); });
        };
        tick();
    }

    // --- Ventana del módulo (simplificada: un sonido de disparo por arma) ---
    // Nombre interno -> arma. Fuente: parches de la wiki (Dozen Gauge = Scrambler, CSG1 = Free Ranger,
    // SMG = Whipper); M24 = Crackshot y AUG = Tri-Hard (confirmados por el usuario).
    const SND_WEAPONS = [
        { id: 'eggk47',     name: 'EggK-47' },
        { id: 'dozenGauge', name: 'Scrambler' },
        { id: 'csg1',       name: 'Free Ranger' },
        { id: 'rpegg',      name: 'RPEGG' },
        { id: 'smg',        name: 'Whipper' },
        { id: 'm24',        name: 'Crackshot' },
        { id: 'aug',        name: 'Tri-Hard' },
        { id: 'cluck9mm',   name: 'Cluck 9mm' }
    ];
    const sndDefault = (w) => 'gun_' + w.id + '_fire';
    const sndPretty = (x) => x.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([a-zA-Z])(\d)/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());

    // Sonidos de disparo de skins premium de un arma (p. ej. gun_cluck9mm_Clouds_fire)
    function sndPremium(w) {
        const out = [];
        const re = new RegExp('^gun_' + w.id + '_(.+?)_fire(-old)?$');
        SND.names.forEach((n) => {
            if (n === sndDefault(w)) return;
            const m = n.match(re);
            if (m && m[1] !== 'dry') { out.push({ id: n, label: sndPretty(m[1]) + (m[2] ? ' (old)' : '') }); return; }
            if (w.id === 'm24' && n === 'gun_m24_fire_m24_8bit') out.push({ id: n, label: '8-bit' });
        });
        return out;
    }

    // Nombre sencillo de un sonido interno
    function sndFriendly(name) {
        for (const w of SND_WEAPONS) {
            if (name === sndDefault(w)) return t('sndWeapon')(w.name);
            const p = sndPremium(w).find((x) => x.id === name);
            if (p) return w.name + ' · ' + p.label;
        }
        return name;
    }
    function sndValueLabel(v) {
        if (v === 'mute') return t('sndMute');
        if (v.indexOf('g:') === 0) return sndFriendly(v.slice(2));
        if (v.indexOf('f:') === 0) { const f = settings.sound.files.find((x) => x.id === v.slice(2)); return f ? f.name : '?'; }
        return t('sndOriginal');
    }
    function sndRuleValue(from) {
        const r = settings.sound.rules.find((x) => x.from === from);
        if (!r) return '';
        return r.kind === 'mute' ? 'mute' : (r.kind === 'game' ? 'g:' : 'f:') + r.to;
    }
    function sndSetRule(from, value) {
        const o = settings.sound;
        o.rules = o.rules.filter((r) => r.from !== from);
        const vol = Math.max(0, Math.min(1, o.vol / 100));
        if (value === 'mute') o.rules.push({ id: from, from, kind: 'mute', to: '', vol: 0 });
        else if (value.indexOf('g:') === 0) o.rules.push({ id: from, from, kind: 'game', to: value.slice(2), vol });
        else if (value.indexOf('f:') === 0) o.rules.push({ id: from, from, kind: 'file', to: value.slice(2), vol });
        saveSettings();
        rebuildSoundRules();
        soundWin.render();
    }

    const soundStyle = document.createElement('style');
    soundStyle.textContent = `
        #smm-win-sound { width:380px; }
        .smm-win .sw-scroll { max-height:480px; overflow-y:auto; }
        .smm-win .sw-snd { font-size:12px; color:#ddd; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1; min-width:0; }
        .smm-win .sw-mini { width:165px; padding:3px 4px; font-size:11px; }
        .smm-win select.sw-input { padding:4px 5px; }
        .smm-win .sw-play { width:26px; padding:3px 0; font-size:10px; text-align:center; }
        .smm-win .sw-click { cursor:pointer; }
        .smm-win .sw-err { color:#ff8a80; font-size:10px; padding:4px 12px; }
        .smm-win .sw-x2 { background:transparent; border:none; color:#888; cursor:pointer; font-size:12px; }
        .smm-win .sw-x2:hover { color:#ff5f57; }
        .smm-win .sw-mono { font:11px Consolas, monospace; color:#9fd0ff; }
        .smm-win .sw-btns { display:flex; gap:6px; margin-top:8px; }
        .smm-win .sw-btns .sw-btn { flex:1; padding:5px 8px; }
        .smm-win .sw-label { font-size:10px; color:#777; margin:0 0 3px; text-transform:uppercase; letter-spacing:.5px; }
    `;
    (document.head || document.documentElement).appendChild(soundStyle);

    let sndMsg = '', sndPendingFor = '', sndScrollTop = 0, sndFileEl = null;
    let sndLastBox = null, sndStatusEl = null, sndShownVer = -1;
    const sndOpenGroups = {};

    function sndStatusText() {
        return t('sndMap') + ': ' + (SND.map ? t('sndLoaded') + ' (' + SND.names.length + ')' : t('sndNotLoaded'))
            + ' · ' + t('sndDetected') + ': ' + SND.detected;
    }

    function sndOption(label, value) {
        const o = el('option', '', label);
        o.value = value;
        return o;
    }
    function sndGroup(label) {
        const g = document.createElement('optgroup');
        g.label = label;
        return g;
    }

    // Opciones de cada fila: Original / Silencio / sonido de otra arma / mis audios / (premium) / añadir audio
    function sndFillOptions(sel, current, own) {
        sel.appendChild(sndOption(t('sndOriginal'), ''));
        sel.appendChild(sndOption(t('sndMute'), 'mute'));
        const g1 = sndGroup(t('sndGrpWeapons'));
        SND_WEAPONS.forEach((w) => { if (sndDefault(w) !== own) g1.appendChild(sndOption(t('sndWeapon')(w.name), 'g:' + sndDefault(w))); });
        sel.appendChild(g1);
        if (settings.sound.files.length) {
            const g2 = sndGroup(t('sndGrpFiles'));
            settings.sound.files.forEach((f) => g2.appendChild(sndOption(f.name, 'f:' + f.id)));
            sel.appendChild(g2);
        }
        if (settings.sound.adv) {
            const g3 = sndGroup(t('sndGrpPremium'));
            SND_WEAPONS.forEach((w) => sndPremium(w).forEach((p) => { if (p.id !== own) g3.appendChild(sndOption(w.name + ' · ' + p.label, 'g:' + p.id)); }));
            if (g3.children.length) sel.appendChild(g3);
        }
        sel.appendChild(sndOption(t('sndAddFile'), '+file'));
        sel.value = current;
        if (sel.value !== current) { sel.appendChild(sndOption(sndValueLabel(current), current)); sel.value = current; }
    }

    function sndFileInput() {
        if (sndFileEl || !document.body) return sndFileEl;
        sndFileEl = el('input');
        sndFileEl.type = 'file'; sndFileEl.accept = 'audio/*'; sndFileEl.style.display = 'none';
        sndFileEl.onchange = () => {
            const f = sndFileEl.files && sndFileEl.files[0];
            sndFileEl.value = '';
            if (f) sndAddFile(f, sndPendingFor);
        };
        document.body.appendChild(sndFileEl);
        return sndFileEl;
    }

    async function sndAddFile(file, forName) {
        sndMsg = '';
        let newId = '';
        try {
            if (file.size > 4 * 1024 * 1024) { sndMsg = t('sndFileBig'); }
            else {
                const bytes = await file.arrayBuffer();
                const buf = await decodeBytes(bytes);
                if (buf.duration > 20) { sndMsg = t('sndFileLong'); }
                else {
                    newId = 'f' + Date.now().toString(36);
                    await idbPut(newId, bytes);
                    SND.files[newId] = buf;
                    settings.sound.files.push({ id: newId, name: file.name.slice(0, 40) });
                    saveSettings();
                }
            }
        } catch (e) { sndMsg = t('sndFileBad'); }
        if (newId && forName) sndSetRule(forName, 'f:' + newId);
        else soundWin.render();
    }

    async function sndDeleteFile(id) {
        settings.sound.files = settings.sound.files.filter((f) => f.id !== id);
        settings.sound.rules = settings.sound.rules.filter((r) => !(r.kind === 'file' && r.to === id));
        delete SND.files[id];
        await idbDel(id);
        saveSettings();
        rebuildSoundRules();
        soundWin.render();
    }

    // Reproduce lo que sonaría ahora mismo para esa arma (el original o el reemplazo)
    function sndPlayRow(from) {
        const v = sndRuleValue(from);
        if (v === 'mute') return;
        let buf = null, off = 0, dur, vol = 1;
        if (v === '' || v.indexOf('g:') === 0) {
            const name = v === '' ? from : v.slice(2);
            const tg = SND.map && SND.map[name];
            if (!tg || !SND.buffer) { sndMsg = t('sndNoPreview'); soundWin.render(); return; }
            buf = SND.buffer; off = tg.start; dur = tg.end - tg.start;
        } else {
            buf = SND.files[v.slice(2)];
            if (!buf) return;
        }
        if (v !== '') vol = settings.sound.vol / 100;
        try {
            const AC = W.AudioContext || W.webkitAudioContext;
            if (!SND.pctx) SND.pctx = new AC();
            if (SND.pctx.state === 'suspended') SND.pctx.resume();
            const src = SND.pctx.createBufferSource();
            src.buffer = buf;
            const g = SND.pctx.createGain();
            g.gain.value = vol;
            src.connect(g); g.connect(SND.pctx.destination);
            const go = SND.origStart || src.start;
            if (dur !== undefined) go.call(src, 0, off, dur); else go.call(src, 0);
        } catch (e) { log('preview', e); }
    }

    function sndRow(label, from) {
        const row = el('div', 'sw-row static');
        row.appendChild(el('span', 'sw-snd', label));
        const sel = el('select', 'sw-input sw-mini');
        sndFillOptions(sel, sndRuleValue(from), from);
        sel.onchange = () => {
            const v = sel.value;
            if (v === '+file') {
                sndPendingFor = from;
                const fi = sndFileInput();
                if (fi) fi.click();
                sel.value = sndRuleValue(from);
                return;
            }
            sndSetRule(from, v);
        };
        row.appendChild(sel);
        const play = el('button', 'sw-btn sw-play', '▶');
        play.title = t('sndPlay');
        play.onclick = () => sndPlayRow(from);
        row.appendChild(play);
        return row;
    }

    function fillSoundLast() {
        if (!sndLastBox) return;
        sndLastBox.innerHTML = '';
        if (!SND.log.length) {
            sndLastBox.appendChild(el('div', 'sw-note', t('sndNone')));
        } else {
            SND.log.slice(0, 6).forEach((x) => {
                const row = el('div', 'sw-row static');
                row.appendChild(el('span', 'sw-snd sw-mono', x.name));
                if (x.spatial) row.appendChild(el('span', 'sw-hint', t('sndOther')));
                sndLastBox.appendChild(row);
            });
        }
        sndShownVer = SND.logVer;
    }
    setInterval(() => {
        if (!soundWin.isOpen()) return;
        if (sndStatusEl) sndStatusEl.textContent = sndStatusText();
        if (sndLastBox && sndShownVer !== SND.logVer) fillSoundLast();
    }, 400);

    const soundWin = createModuleWindow('sound', 'modSound', (body) => {
        const o = settings.sound;
        const wrap = el('div', 'sw-scroll');
        body.appendChild(wrap);
        wrap.addEventListener('scroll', () => { sndScrollTop = wrap.scrollTop; });

        const onRow = el('div', 'sw-row');
        onRow.appendChild(el('span', '', t('sndOn')));
        onRow.appendChild(el('div', 'sw-check' + (o.on ? ' on' : '')));
        onRow.onclick = () => { o.on = !o.on; saveSettings(); soundWin.render(); };
        wrap.appendChild(onRow);
        if (!SND.map) wrap.appendChild(el('div', 'sw-note', t('sndMapMissing')));

        // ---- Un sonido de disparo por arma ----
        wrap.appendChild(el('div', 'sw-sec', t('sndHead')));
        SND_WEAPONS.forEach((w) => wrap.appendChild(sndRow(t('sndWeapon')(w.name), sndDefault(w))));

        // Volumen de los sonidos cambiados
        const range = el('div', 'sw-range');
        const head = el('div', 'sw-range-head');
        head.appendChild(el('span', '', t('sndVol')));
        const val = el('b', '', o.vol + '%');
        head.appendChild(val);
        const input = el('input');
        input.type = 'range'; input.min = '0'; input.max = '100'; input.step = '5';
        input.value = String(o.vol);
        input.oninput = () => {
            o.vol = parseInt(input.value, 10);
            val.textContent = o.vol + '%';
            o.rules.forEach((r) => { if (r.kind !== 'mute') r.vol = o.vol / 100; });
            rebuildSoundRules();
        };
        input.onchange = () => saveSettings();
        range.appendChild(head); range.appendChild(input);
        wrap.appendChild(range);

        const defaults = new Set(SND_WEAPONS.map(sndDefault));
        const hiddenRules = o.rules.filter((r) => !defaults.has(r.from));
        if (!o.adv && hiddenRules.length) wrap.appendChild(el('div', 'sw-note', t('sndHidden')(hiddenRules.length)));
        if (sndMsg) wrap.appendChild(el('div', 'sw-err', sndMsg));

        // ---- Avanzado (plegable) ----
        const advHead = el('div', 'sw-sec sw-click', (o.adv ? '▾ ' : '▸ ') + t('sndAdvanced'));
        advHead.onclick = () => { o.adv = !o.adv; saveSettings(); soundWin.render(); };
        wrap.appendChild(advHead);

        if (o.adv) {
            // Sonidos premium (skins) de cada arma
            wrap.appendChild(el('div', 'sw-note', t('sndPremiumNote')));
            SND_WEAPONS.forEach((w) => {
                const list = sndPremium(w);
                if (!list.length) return;
                const open = !!sndOpenGroups[w.id];
                const gh = el('div', 'sw-row sw-click', (open ? '▾ ' : '▸ ') + t('sndPremiumOf') + ' · ' + w.name + ' (' + list.length + ')');
                gh.onclick = () => { sndOpenGroups[w.id] = !open; soundWin.render(); };
                wrap.appendChild(gh);
                if (open) list.forEach((p) => wrap.appendChild(sndRow(w.name + ' · ' + p.label, p.id)));
            });

            // Reglas de otros sonidos (por ejemplo de versiones anteriores)
            const others = o.rules.filter((r) => !defaults.has(r.from) && !SND_WEAPONS.some((w) => sndPremium(w).some((p) => p.id === r.from)));
            if (others.length) {
                wrap.appendChild(el('div', 'sw-sec', t('sndOtherRules')));
                others.forEach((r) => {
                    const row = el('div', 'sw-row static');
                    row.appendChild(el('span', 'sw-snd sw-mono', r.from + ' → ' + sndValueLabel(sndRuleValue(r.from))));
                    const x = el('button', 'sw-x2', '✕');
                    x.onclick = () => sndSetRule(r.from, '');
                    row.appendChild(x);
                    wrap.appendChild(row);
                });
            }

            // Mis audios
            if (o.files.length) {
                wrap.appendChild(el('div', 'sw-sec', t('sndGrpFiles')));
                o.files.forEach((f) => {
                    const row = el('div', 'sw-row static');
                    row.appendChild(el('span', 'sw-snd', f.name));
                    const x = el('button', 'sw-x2', '✕');
                    x.onclick = () => sndDeleteFile(f.id);
                    row.appendChild(x);
                    wrap.appendChild(row);
                });
            }

            // Diagnóstico
            wrap.appendChild(el('div', 'sw-sec', t('sndDiag')));
            sndStatusEl = el('div', 'sw-note', sndStatusText());
            wrap.appendChild(sndStatusEl);
            wrap.appendChild(el('div', 'sw-label', t('sndLast')));
            sndLastBox = el('div');
            wrap.appendChild(sndLastBox);
            fillSoundLast();

            const urlBox = el('div', 'sw-box');
            urlBox.appendChild(el('div', 'sw-label', t('sndMapUrl')));
            const uin = el('input', 'sw-input');
            uin.type = 'text'; uin.placeholder = 'auto'; uin.spellcheck = false;
            uin.value = o.mapUrl;
            uin.onchange = () => { o.mapUrl = uin.value.trim(); saveSettings(); };
            urlBox.appendChild(uin);
            const ub = el('div', 'sw-btns');
            const reload = el('button', 'sw-btn', t('sndReload'));
            reload.onclick = () => { SND.mapTries = 0; loadSoundMap().then(() => soundWin.render()); };
            ub.appendChild(reload);
            urlBox.appendChild(ub);
            wrap.appendChild(urlBox);
        } else {
            sndStatusEl = null; sndLastBox = null;
        }

        wrap.appendChild(el('div', 'sw-note', t('sndNote')));
        wrap.scrollTop = sndScrollTop;
    });

    registerModule({
        id: 'sound',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modSound'),
        isOpen: () => soundWin.isOpen(),
        toggle: () => soundWin.toggle()
    });

    // ---------- Módulo: Recolor de armas ----------
    // PEGAR ESTE BLOQUE justo ANTES de:  function renderModules() { ...
    // Busca las mallas 3D del juego (BABYLON) cuyo nombre coincide con el arma y les cambia el color.
    Object.assign(I18N.es, {
        modRecolor: 'Recolor de armas',
        recOn: 'Activar recolor de armas',
        recWeapon: 'Arma',
        recAuto: 'Automática (la seleccionada)',
        recAutoTag: 'automática',
        recEditing: 'Editando',
        recFound: 'piezas detectadas',
        recNoParts: 'abre esa arma en el inventario o entra a partida con ella',
        recNoBabylon: 'No se encontró ninguna escena 3D del juego. Recarga la página con el script activo.',
        recPresets: 'Colores predeterminados',
        recCustom: 'Paleta personalizada',
        recMode: 'Estilo',
        recTint: 'Tinte',
        recSolid: 'Sólido',
        recOriginal: 'Original',
        recClearAll: 'Quitar todos',
        recAdv: 'Avanzado',
        recMatch: 'Palabras del nombre de la malla (separadas por coma)',
        recList: 'Listar mallas',
        recNote: 'Solo cambia lo que ves tú. «Tinte» conserva los detalles de la textura; «Sólido» pinta toda la pieza de un color. Si el juego comparte el material, también cambia esa arma en otros jugadores de tu pantalla.'
    });
    Object.assign(I18N.en, {
        modRecolor: 'Weapon recolor',
        recOn: 'Enable weapon recolor',
        recWeapon: 'Weapon',
        recAuto: 'Automatic (the selected one)',
        recAutoTag: 'automatic',
        recEditing: 'Editing',
        recFound: 'parts detected',
        recNoParts: 'open that weapon in the inventory or join a game with it',
        recNoBabylon: 'No 3D scene of the game was found. Reload the page with the script active.',
        recPresets: 'Preset colors',
        recCustom: 'Custom palette',
        recMode: 'Style',
        recTint: 'Tint',
        recSolid: 'Solid',
        recOriginal: 'Original',
        recClearAll: 'Clear all',
        recAdv: 'Advanced',
        recMatch: 'Mesh name keywords (comma separated)',
        recList: 'List meshes',
        recNote: 'Only changes what you see. “Tint” keeps the texture details; “Solid” paints the whole part one color. If the game shares the material, that weapon also changes on other players on your screen.'
    });

    // title = cómo se identifica en el inventario (nombre normalizado, o el tipo si no es primaria)
    const REC_WEAPONS = [
        { id: 'eggk47',     name: 'EggK-47',   title: 'eggk47',    alias: ['eggk47', 'eggk'] },
        { id: 'dozenGauge', name: 'Scrambler', title: 'scrambler', alias: ['dozengauge', 'scrambler'] },
        { id: 'csg1',       name: 'Free Ranger', title: 'freeranger', alias: ['csg1', 'freeranger'] },
        { id: 'rpegg',      name: 'RPEGG',     title: 'rpegg',     alias: ['rpegg'] },
        { id: 'smg',        name: 'Whipper',   title: 'whipper',   alias: ['smg', 'whipper'] },
        { id: 'm24',        name: 'Crackshot', title: 'crackshot', alias: ['m24', 'crackshot'] },
        { id: 'aug',        name: 'Tri-Hard',  title: 'trihard',   alias: ['trihard', 'aug'] },   // 'aug' va después de dozenGauge (gAUGe)
        { id: 'cluck9mm',   name: 'Cluck 9mm', title: 'secondary', alias: ['cluck9mm', 'cluck'] },
        { id: 'grenade',    name: 'Grenade',   title: 'grenade',   alias: ['grenade'] },
        { id: 'melee',      name: 'Melee',     title: 'melee',     alias: ['melee', 'shovel'] }
    ];
    const REC_PRESETS = ['#ffffff', '#9aa4ad', '#3a3a3a', '#000000', '#ff4040', '#ff7a1a', '#ffc928', '#ffee58',
                         '#9be34a', '#4cc46a', '#1fb5a8', '#4adfff', '#4a9eff', '#2a5bd7', '#7a4aff', '#a86bff',
                         '#ff5fc8', '#ff8fb3', '#8b5a2b', '#c9a227', '#b0b7c3', '#8a1c1c', '#0f6b3a', '#101c5e'];

    const REC = { cache: new WeakMap(), orig: new WeakMap(), painted: new Set(), counts: {}, sel: null, statusEl: null, cacheTs: Date.now() };

    const recStyle = document.createElement('style');
    recStyle.textContent = `
        #smm-win-recolor { width:300px; }
        .smm-win .sw-sw { width:24px; height:24px; border:1px solid #333; border-radius:2px; cursor:pointer; padding:0; }
        .smm-win .sw-sw:hover { border-color:#fff; }
        .smm-win .sw-sw.sel { outline:2px solid #4a9eff; outline-offset:1px; }
        .smm-win .sw-btn.on { background:#4a9eff; color:#fff; border-color:#4a9eff; }
        .smm-win textarea.sw-input { font:10px Consolas, monospace; resize:vertical; margin-top:6px; }
    `;
    (document.head || document.documentElement).appendChild(recStyle);

    // Arma seleccionada en el inventario (misma lógica que el contador)
    function recSelected() {
        const panel = document.querySelector('#equip_panel_right');
        const h3 = panel && panel.querySelector('.equip-title');
        if (!h3) return null;
        const active = panel.querySelector('.ico_itemtype.selected');
        if (!active) return null;
        const type = CNT_TYPES.find((x) => active.classList.contains('type-selector-' + x));
        const title = (h3.firstChild && h3.firstChild.textContent || '').trim();
        const key = type === 'primary' ? norm(title) : type;
        const w = REC_WEAPONS.find((x) => x.title === key);
        return w ? w.id : null;
    }
    function recTarget() {
        const o = settings.recolor;
        if (o.target !== 'auto' && REC_WEAPONS.some((w) => w.id === o.target)) return o.target;
        return REC.sel || 'eggk47';
    }

    function recScenes() {
        const B = W.BABYLON, out = [];
        const add = (s) => {
            try { if (s && s.meshes && out.indexOf(s) === -1 && !(typeof s.isDisposed === 'function' && s.isDisposed())) out.push(s); } catch (e) {}
        };
        if (B) {
            try { ((B.EngineStore && B.EngineStore.Instances) || (B.Engine && B.Engine.Instances) || []).forEach((e) => (e.scenes || []).forEach(add)); } catch (e) {}
            try { add(B.Engine && B.Engine.LastCreatedScene); } catch (e) {}
            try { add(B.EngineStore && B.EngineStore.LastCreatedScene); } catch (e) {}
        }
        (W.__smmScenes || []).forEach(add);   // escenas capturadas por el parche del juego
        (W.__smmCand || []).forEach((c) => { try { if (c && typeof c.render === 'function' && typeof c.getEngine === 'function') add(c); } catch (e) {} });
        // respaldo: cualquier objeto global que parezca una escena
        const now = Date.now();
        if (now - (REC.scanTs || 0) > 3000) {
            REC.scanTs = now; REC.scanned = [];
            try {
                Object.keys(W).forEach((k) => {
                    let v; try { v = W[k]; } catch (e) { return; }
                    if (v && typeof v === 'object' && Array.isArray(v.meshes) && typeof v.render === 'function') REC.scanned.push(v);
                });
            } catch (e) {}
        }
        (REC.scanned || []).forEach(add);
        return out;
    }

    function recAliases(w) {
        const m = settings.recolor.match[w.id];
        if (m && m.trim()) return m.split(',').map(norm).filter(Boolean);
        return w.alias;
    }
    function recMeshNames(mesh) {
        const names = [];
        let n = mesh, i = 0;
        while (n && i++ < 3) { names.push(norm(n.name || '')); n = n.parent; }
        try { if (mesh.material) names.push(norm(mesh.material.name || '')); } catch (e) {}
        return names;
    }
    function recWeaponOf(mesh) {
        let id = REC.cache.get(mesh);
        if (id !== undefined) return id;
        id = '';
        const names = recMeshNames(mesh);
        for (const w of REC_WEAPONS) {
            const al = recAliases(w);
            if (al.some((a) => names.some((nm) => nm && nm.indexOf(a) !== -1))) { id = w.id; break; }
        }
        REC.cache.set(mesh, id);
        return id;
    }
    function recMats(mesh) {
        const m = mesh.material;
        if (!m) return [];
        return m.subMaterials ? m.subMaterials.filter(Boolean) : [m];
    }

    function recPaint(mat, c) {
        let o = REC.orig.get(mat);
        if (!o) {
            o = { col: {}, tex: {} };
            ['albedoColor', 'diffuseColor'].forEach((p) => { const v = mat[p]; if (v && typeof v.r === 'number') o.col[p] = [v.r, v.g, v.b]; });
            ['albedoTexture', 'diffuseTexture'].forEach((p) => { if (mat[p]) o.tex[p] = mat[p]; });
            REC.orig.set(mat, o);
        }
        const r = parseInt(c.hex.slice(1, 3), 16) / 255, g = parseInt(c.hex.slice(3, 5), 16) / 255, b = parseInt(c.hex.slice(5, 7), 16) / 255;
        Object.keys(o.col).forEach((p) => { const v = mat[p]; if (v) { v.r = r; v.g = g; v.b = b; } });
        Object.keys(o.tex).forEach((p) => {
            if (c.mode === 'solid') { if (mat[p]) mat[p] = null; }
            else if (!mat[p]) mat[p] = o.tex[p];
        });
    }
    function recRestore(mat) {
        const o = REC.orig.get(mat);
        if (!o) return;
        Object.keys(o.col).forEach((p) => { const v = mat[p]; if (v) { v.r = o.col[p][0]; v.g = o.col[p][1]; v.b = o.col[p][2]; } });
        Object.keys(o.tex).forEach((p) => { if (!mat[p]) mat[p] = o.tex[p]; });
    }

    function recTick() {
        try {
            const o = settings.recolor;
            if (Date.now() - REC.cacheTs > 10000) { REC.cache = new WeakMap(); REC.cacheTs = Date.now(); }  // por si el juego renombra mallas
            const want = new Map(), counts = {};
            {
                recScenes().forEach((sc) => {
                    (sc.meshes || []).forEach((m) => {
                        const id = recWeaponOf(m);
                        if (!id) return;
                        counts[id] = (counts[id] || 0) + 1;
                        const c = o.on && o.colors[id];
                        if (c) recMats(m).forEach((mt) => want.set(mt, c));
                    });
                });
            }
            REC.counts = counts;
            REC.painted.forEach((mt) => { if (!want.has(mt)) { recRestore(mt); REC.painted.delete(mt); } });
            want.forEach((c, mt) => { try { recPaint(mt, c); REC.painted.add(mt); } catch (e) { log('recolor', e); } });
        } catch (e) { log('recolor', e); }
    }
    setInterval(recTick, 600);

    function recSetColor(hex, save) {
        const id = recTarget(), o = settings.recolor, prev = o.colors[id];
        o.colors[id] = { hex: hex, mode: prev ? prev.mode : 'tint' };
        if (save) saveSettings();
        recTick();
    }

    function recStatus() {
        const s = REC.statusEl;
        if (!s || !recolorWin.isOpen()) return;
        const id = recTarget();
        const w = REC_WEAPONS.find((x) => x.id === id);
        const nsc = recScenes();
        if (!nsc.length) { s.textContent = t('recNoBabylon'); return; }
        const n = REC.counts[id] || 0;
        s.textContent = t('recEditing') + ': ' + w.name + (settings.recolor.target === 'auto' ? ' (' + t('recAutoTag') + ')' : '')
            + ' · ' + n + ' ' + t('recFound') + ' (' + nsc.length + ' / ' + nsc.reduce((a, x) => a + (x.meshes ? x.meshes.length : 0), 0) + ')' + (n ? '' : ' — ' + t('recNoParts'));
    }
    setInterval(() => {
        const sel = recSelected();
        if (sel && sel !== REC.sel) {
            REC.sel = sel;
            if (settings.recolor.target === 'auto' && recolorWin.isOpen()) { recolorWin.render(); return; }
        }
        recStatus();
    }, 400);

    function recDiagText() {
        const out = [], sc = recScenes();
        out.push('BABYLON: ' + typeof W.BABYLON);
        out.push('parche: ' + JSON.stringify(W.__smmBridge || null));
        out.push('escenas capturadas: ' + ((W.__smmScenes || []).length) + ' · candidatas (this.meshes): ' + ((W.__smmCand || []).length) + ' · escenas válidas: ' + sc.length);
        sc.forEach((s, i) => out.push('escena ' + i + ': ' + (s.meshes ? s.meshes.length : 0) + ' mallas · ' + (s.meshes || []).slice(0, 40).map((m) => m.name).join(', ')));
        try { out.push('window: ' + Object.keys(W).filter((k) => /babylon|scene|engine|extern|vue/i.test(k)).slice(0, 30).join(', ')); } catch (e) {}
        return out.join('\n');
    }

    const recolorWin = createModuleWindow('recolor', 'modRecolor', (body) => {
        const o = settings.recolor;
        const id = recTarget();
        const cur = o.colors[id];

        const onRow = el('div', 'sw-row');
        onRow.appendChild(el('span', '', t('recOn')));
        onRow.appendChild(el('div', 'sw-check' + (o.on ? ' on' : '')));
        onRow.onclick = () => { o.on = !o.on; saveSettings(); recTick(); recolorWin.render(); };
        body.appendChild(onRow);

        // Arma a editar
        const wRow = el('div', 'sw-row static');
        wRow.appendChild(el('span', '', t('recWeapon')));
        const sel = el('select', 'sw-input sw-mini');
        sel.appendChild(sndOption(t('recAuto'), 'auto'));
        REC_WEAPONS.forEach((x) => sel.appendChild(sndOption(x.name, x.id)));
        sel.value = o.target;
        if (sel.value !== o.target) sel.value = 'auto';
        sel.onchange = () => { o.target = sel.value; saveSettings(); recolorWin.render(); };
        wRow.appendChild(sel);
        body.appendChild(wRow);

        REC.statusEl = el('div', 'sw-note');
        body.appendChild(REC.statusEl);
        recStatus();

        // Colores predeterminados
        body.appendChild(el('div', 'sw-sec', t('recPresets')));
        const pbox = el('div', 'sw-box');
        const grid = el('div', 'sw-emos');
        grid.style.marginTop = '0';
        REC_PRESETS.forEach((hex) => {
            const b = el('button', 'sw-sw' + (cur && cur.hex.toLowerCase() === hex ? ' sel' : ''));
            b.style.background = hex;
            b.title = hex;
            b.onclick = () => { recSetColor(hex, true); recolorWin.render(); };
            grid.appendChild(b);
        });
        pbox.appendChild(grid);
        body.appendChild(pbox);

        // Paleta personalizada
        const cRow = el('div', 'sw-row static');
        cRow.appendChild(el('span', '', t('recCustom')));
        const right = el('div', 'sw-btns');
        right.style.margin = '0'; right.style.alignItems = 'center';
        const cin = el('input');
        cin.type = 'color';
        cin.value = cur ? cur.hex : '#ff4040';
        cin.style.cssText = 'width:46px;height:24px;border:1px solid #444;background:#141414;cursor:pointer;padding:0';
        const hexLbl = el('span', 'sw-mono', cin.value);
        cin.oninput = () => { hexLbl.textContent = cin.value; recSetColor(cin.value, false); };
        cin.onchange = () => { recSetColor(cin.value, true); recolorWin.render(); };
        const orig = el('button', 'sw-btn', t('recOriginal'));
        orig.onclick = () => { delete o.colors[id]; saveSettings(); recTick(); recolorWin.render(); };
        right.appendChild(hexLbl); right.appendChild(cin); right.appendChild(orig);
        cRow.appendChild(right);
        body.appendChild(cRow);

        // Estilo: tinte / sólido
        const mRow = el('div', 'sw-row static');
        mRow.appendChild(el('span', '', t('recMode')));
        const mb = el('div', 'sw-btns');
        mb.style.margin = '0';
        if (!cur) mb.style.opacity = '.4';
        [['tint', t('recTint')], ['solid', t('recSolid')]].forEach(([mode, label]) => {
            const b = el('button', 'sw-btn' + (cur && cur.mode === mode ? ' on' : ''), label);
            b.onclick = () => { if (!cur) return; cur.mode = mode; saveSettings(); recTick(); recolorWin.render(); };
            mb.appendChild(b);
        });
        mRow.appendChild(mb);
        body.appendChild(mRow);

        // Avanzado
        const advHead = el('div', 'sw-sec sw-click', (o.adv ? '▾ ' : '▸ ') + t('recAdv'));
        advHead.onclick = () => { o.adv = !o.adv; saveSettings(); recolorWin.render(); };
        body.appendChild(advHead);
        if (o.adv) {
            const box = el('div', 'sw-box');
            box.appendChild(el('div', 'sw-label', t('recMatch')));
            const w = REC_WEAPONS.find((x) => x.id === id);
            const inp = el('input', 'sw-input');
            inp.type = 'text'; inp.spellcheck = false;
            inp.placeholder = w.alias.join(', ');
            inp.value = o.match[id] || '';
            inp.onchange = () => {
                if (inp.value.trim()) o.match[id] = inp.value.trim(); else delete o.match[id];
                REC.cache = new WeakMap(); saveSettings(); recTick();
            };
            box.appendChild(inp);
            const btns = el('div', 'sw-btns');
            const list = el('button', 'sw-btn', t('recList'));
            const ta = el('textarea', 'sw-input');
            ta.rows = 7; ta.readOnly = true; ta.style.display = 'none';
            list.onclick = () => {
                const hit = [], rest = [], seen = new Set();
                recScenes().forEach((sc) => (sc.meshes || []).forEach((m) => {
                    const line = (m.name || '?') + (m.material ? '  [' + (m.material.name || '?') + ']' : '');
                    if (seen.has(line)) return;
                    seen.add(line);
                    (recWeaponOf(m) ? hit : rest).push((recWeaponOf(m) ? '★ ' + recWeaponOf(m) + ' · ' : '') + line);
                }));
                ta.value = hit.concat(rest).slice(0, 200).join('\n') || '(0)';
                ta.style.display = 'block';
            };
            btns.appendChild(list);
            const diag = el('button', 'sw-btn', t('sndDiag'));
            diag.onclick = () => { ta.value = recDiagText(); ta.style.display = 'block'; ta.focus(); ta.select(); };
            btns.appendChild(diag);
            box.appendChild(btns);
            box.appendChild(ta);
            body.appendChild(box);
        }

        body.appendChild(el('div', 'sw-note', t('recNote')));

        const foot = el('div', 'sw-foot');
        foot.appendChild(el('span', 'sw-hint', Object.keys(o.colors).length + ' / ' + REC_WEAPONS.length));
        const clr = el('button', 'sw-btn', t('recClearAll'));
        clr.onclick = () => { o.colors = {}; saveSettings(); recTick(); recolorWin.render(); };
        foot.appendChild(clr);
        body.appendChild(foot);
    });

    registerModule({
        id: 'recolor',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modRecolor'),
        isOpen: () => recolorWin.isOpen(),
        toggle: () => recolorWin.toggle()
    });

    // ---------- Módulo: Colores de nombres (lista de jugadores en partida) ----------
    // Plateado con brillo para jugadores normales, dorado para VIP (insignia de huevo) y un color RGB propio para tu nombre.
    Object.assign(I18N.es, {
        modNames: 'Colores de nombres',
        nmOn: 'Activar colores en la lista de jugadores',
        nmSilver: 'Jugadores normales: plateado',
        nmGold: 'Jugadores VIP (insignia de huevo): dorado',
        nmShine: 'Brillo que baja de arriba a abajo',
        nmMe: 'Usar mi propio color en mi nombre',
        nmMeTitle: 'Mi nombre (RGB)',
        nmPreview: 'Vista previa',
        nmAdv: 'Avanzado',
        nmSelRow: 'Selector de la fila del jugador',
        nmSelName: 'Selector del nombre',
        nmSelVip: 'Selector de la insignia VIP',
        nmSelMe: 'Selector de mi fila',
        nmReset: 'Restablecer selectores',
        nmStatNames: 'nombres', nmStatVip: 'VIP', nmStatMe: 'mío',
        nmDump: 'Ver estructura de una fila',
        nmNote: 'Si algo no se colorea, abre «Avanzado», pulsa «Ver estructura» y ajusta los selectores. Tu nombre se reconoce por el selector o porque coincide con el campo de nombre del menú.'
    });
    Object.assign(I18N.en, {
        modNames: 'Name colors',
        nmOn: 'Enable colors in the player list',
        nmSilver: 'Normal players: silver',
        nmGold: 'VIP players (egg badge): gold',
        nmShine: 'Shine sweeping from top to bottom',
        nmMe: 'Use my own color on my name',
        nmMeTitle: 'My name (RGB)',
        nmPreview: 'Preview',
        nmAdv: 'Advanced',
        nmSelRow: 'Player row selector',
        nmSelName: 'Name selector',
        nmSelVip: 'VIP badge selector',
        nmSelMe: 'My row selector',
        nmReset: 'Reset selectors',
        nmStatNames: 'names', nmStatVip: 'VIP', nmStatMe: 'me',
        nmDump: 'Show a row’s structure',
        nmNote: 'If something isn’t colored, open “Advanced”, press “Show structure” and adjust the selectors. Your name is recognised by the selector or by matching the name field in the menu.'
    });

    const NMS = { stats: { names: 0, vip: 0, me: 0 } };
    const NMS_CLASSES = ['smm-nm', 'smm-nm-silver', 'smm-nm-gold', 'smm-nm-me', 'smm-shine'];

    const nmsStyle = document.createElement('style');
    nmsStyle.textContent = `
        .smm-nm {
            -webkit-text-fill-color:transparent !important; color:transparent !important; text-shadow:none !important;
            -webkit-background-clip:text !important; background-clip:text !important; background-repeat:no-repeat !important;
            background-image:linear-gradient(var(--smm-b), var(--smm-b)) !important;
            filter:drop-shadow(0 1px 1px rgba(0,0,0,.55));
        }
        .smm-nm.smm-shine {
            background-image:linear-gradient(180deg, var(--smm-b) 0%, var(--smm-b) 38%, var(--smm-h) 50%, var(--smm-b) 62%, var(--smm-b) 100%) !important;
            background-size:100% 300% !important;
            animation:smm-nm-sweep 2.6s linear infinite;
        }
        .smm-nm-silver { --smm-b:#9aa3ae; --smm-h:#ffffff; }
        .smm-nm-gold { --smm-b:#d79a14; --smm-h:#fff3b0; }
        .smm-nm-me { --smm-b:var(--smm-meb, #50c8ff); --smm-h:var(--smm-meh, #ffffff); }
        @keyframes smm-nm-sweep { from { background-position:0 100%; } to { background-position:0 0%; } }
        .smm-win .sw-prev { padding:8px 12px; font:700 18px 'Segoe UI',Arial,sans-serif; border-bottom:1px solid #1e1e1e; }
    `;
    (document.head || document.documentElement).appendChild(nmsStyle);

    const nmsMix = (c, k) => Math.round(c + (255 - c) * k);
    function nmsApplyVars() {
        const c = settings.names.rgb, rs = document.documentElement.style;
        rs.setProperty('--smm-meb', 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')');
        rs.setProperty('--smm-meh', 'rgb(' + nmsMix(c.r, .7) + ',' + nmsMix(c.g, .7) + ',' + nmsMix(c.b, .7) + ')');
    }
    const nmsHex = () => '#' + ['r', 'g', 'b'].map((k) => settings.names.rgb[k].toString(16).padStart(2, '0')).join('');

    function nmsOwnName() {
        try {
            const inp = Array.from(document.querySelectorAll('input[type=text], input:not([type])')).find(isNameField);
            return inp ? decodeEntities(inp.value).trim() : '';
        } catch (e) { return ''; }
    }
    const nmsQuery = (sel) => { try { return Array.from(document.querySelectorAll(sel)); } catch (e) { return []; } };
    const nmsRowOf = (n) => { try { return n.closest(settings.names.rowSel); } catch (e) { return null; } } ;

    function nmsWrapper(n, create) {
        for (const c of n.children) { if (c.classList.contains('smm-nm-t')) return c; }
        if (!create) return null;
        const texts = Array.from(n.childNodes).filter((x) => x.nodeType === 3 && x.nodeValue.trim() !== '');
        if (!texts.length) return null;
        const w = document.createElement('span');
        w.className = 'smm-nm-t';
        n.insertBefore(w, texts[0]);
        texts.forEach((x) => w.appendChild(x));
        return w;
    }
    function nmsUnwrap(n) {
        const w = nmsWrapper(n, false);
        if (!w) return;
        while (w.firstChild) n.insertBefore(w.firstChild, w);
        w.remove();
    }

    function nmsSweep() {
        const o = settings.names;
        nmsApplyVars();
        const myName = (o.on && o.me) ? nmsOwnName() : '';
        let nNames = 0, nVip = 0, nMe = 0;
        nmsQuery(o.nameSel).forEach((n) => {
            if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) return;
            if (n.classList.contains('smm-nm')) NMS_CLASSES.forEach((c) => n.classList.remove(c));   // restos de versiones anteriores
            nNames++;
            const row = nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n.parentElement;
            // VIP = hay una insignia visible en la fila (los elementos ocultos no cuentan)
            let vip = false;
            try { vip = !!row && (row.matches(o.vipSel) || Array.from(row.querySelectorAll(o.vipSel)).some((e) => !n.contains(e) && visibleEl(e))); } catch (e) {}
            let me = false;
            try { me = !!n.closest(o.meSel); } catch (e) {}
            if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;
            if (vip) nVip++;
            if (me) nMe++;

            let cls = '';
            if (o.on) {
                if (me && o.me) cls = 'smm-nm smm-nm-me';
                else if (vip) cls = o.gold ? 'smm-nm smm-nm-gold' : '';
                else cls = o.silver ? 'smm-nm smm-nm-silver' : '';
                if (cls && o.shine) cls += ' smm-shine';
            }
            if (!cls) { nmsUnwrap(n); return; }
            const w = nmsWrapper(n, true);
            if (!w) return;
            if (w.__smmNm === cls && w.classList.contains('smm-nm')) return;
            NMS_CLASSES.forEach((c) => w.classList.remove(c));
            cls.split(' ').forEach((c) => w.classList.add(c));
            w.__smmNm = cls;
        });
        NMS.stats = { names: nNames, vip: nVip, me: nMe };
    }
    setInterval(() => { try { nmsSweep(); } catch (e) { log('nombres', e); } }, 250);

    let nmsStatEl = null;
    setInterval(() => {
        if (!nmsStatEl || !namesWin.isOpen()) return;
        const s = NMS.stats;
        nmsStatEl.textContent = t('nmStatNames') + ': ' + s.names + ' · ' + t('nmStatVip') + ': ' + s.vip + ' · ' + t('nmStatMe') + ': ' + s.me;
    }, 500);

    const namesWin = createModuleWindow('names', 'modNames', (body) => {
        const o = settings.names;
        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => { o[key] = !o[key]; saveSettings(); nmsSweep(); namesWin.render(); };
            return row;
        };
        body.appendChild(toggleRow(t('nmOn'), 'on'));
        body.appendChild(toggleRow(t('nmSilver'), 'silver'));
        body.appendChild(toggleRow(t('nmGold'), 'gold'));
        body.appendChild(toggleRow(t('nmShine'), 'shine'));

        // Mi nombre: color RGB con brillo
        body.appendChild(el('div', 'sw-sec', t('nmMeTitle')));
        body.appendChild(toggleRow(t('nmMe'), 'me'));

        const prev = el('div', 'sw-prev smm-nm smm-nm-me' + (o.shine ? ' smm-shine' : ''), 'Egg ' + t('nmPreview'));
        prev.style.display = 'block';
        body.appendChild(prev);

        const hexLbl = el('b', '', nmsHex());
        [['r', 'R'], ['g', 'G'], ['b', 'B']].forEach(([k, label]) => {
            const range = el('div', 'sw-range');
            const head = el('div', 'sw-range-head');
            head.appendChild(el('span', '', label));
            const val = el('b', '', String(o.rgb[k]));
            head.appendChild(val);
            const input = el('input');
            input.type = 'range'; input.min = '0'; input.max = '255'; input.step = '1';
            input.value = String(o.rgb[k]);
            input.oninput = () => {
                o.rgb[k] = parseInt(input.value, 10);
                val.textContent = String(o.rgb[k]);
                hexLbl.textContent = nmsHex();
                nmsApplyVars();
            };
            input.onchange = () => saveSettings();
            range.appendChild(head); range.appendChild(input);
            body.appendChild(range);
        });
        const hexRow = el('div', 'sw-row static');
        hexRow.appendChild(el('span', '', 'HEX'));
        hexRow.appendChild(hexLbl);
        body.appendChild(hexRow);

        // Avanzado
        const advHead = el('div', 'sw-sec sw-click', (o.adv ? '▾ ' : '▸ ') + t('nmAdv'));
        advHead.onclick = () => { o.adv = !o.adv; saveSettings(); namesWin.render(); };
        body.appendChild(advHead);
        if (o.adv) {
            const box = el('div', 'sw-box');
            nmsStatEl = el('div', 'sw-note');
            nmsStatEl.style.padding = '0 0 6px';
            box.appendChild(nmsStatEl);
            [['rowSel', 'nmSelRow'], ['nameSel', 'nmSelName'], ['vipSel', 'nmSelVip'], ['meSel', 'nmSelMe']].forEach(([key, label]) => {
                box.appendChild(el('div', 'sw-label', t(label)));
                const inp = el('input', 'sw-input');
                inp.type = 'text'; inp.spellcheck = false;
                inp.style.cssText = 'font-size:11px;margin-bottom:6px';
                inp.value = o[key];
                inp.onchange = () => {
                    const v = inp.value.trim() || defaultNames()[key];
                    try { document.querySelector(v); } catch (e) { inp.style.borderColor = '#ff4040'; return; }
                    inp.style.borderColor = '';
                    o[key] = v; saveSettings(); nmsSweep();
                };
                box.appendChild(inp);
            });
            const btns = el('div', 'sw-btns');
            const reset = el('button', 'sw-btn', t('nmReset'));
            reset.onclick = () => {
                const d = defaultNames();
                ['rowSel', 'nameSel', 'vipSel', 'meSel'].forEach((k) => { o[k] = d[k]; });
                saveSettings(); namesWin.render();
            };
            const dump = el('button', 'sw-btn', t('nmDump'));
            const ta = el('textarea', 'sw-input');
            ta.rows = 7; ta.readOnly = true; ta.style.cssText = 'display:none;font:10px Consolas,monospace;margin-top:6px;resize:vertical';
            dump.onclick = () => {
                const rows = nmsQuery(o.nameSel).map((n) => nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n);
                const pick = [rows[0], rows[1], rows[rows.length - 1]].filter((r, i, a) => r && a.indexOf(r) === i);
                ta.value = pick.length ? pick.map((r) => r.outerHTML.slice(0, 1500)).join('\n\n--- fila ---\n') : '(0)';
                ta.style.display = 'block';
            };
            btns.appendChild(reset); btns.appendChild(dump);
            box.appendChild(btns);
            box.appendChild(ta);
            body.appendChild(box);
        } else {
            nmsStatEl = null;
        }
        body.appendChild(el('div', 'sw-note', t('nmNote')));
    });

    registerModule({
        id: 'names',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modNames'),
        isOpen: () => namesWin.isOpen(),
        toggle: () => namesWin.toggle()
    });

    // ---------- Módulo: Inventario de faltantes (solo visual) ----------
    // Añade un botón al final de los iconos del inventario. Al activarlo, el juego muestra los items que NO tienes
    // (usa el parche incluido al inicio del script); puedes equiparlos y combinarlos. Al salir (botón otra vez o cerrar el
    // inventario) se quitan las skins que no tienes y vuelve lo que llevabas antes.
    Object.assign(I18N.es, {
        modMiss: 'Inventario de faltantes',
        mmBtnOn: 'Mostrar el botón «Faltantes» en el inventario',
        mmHideOwned: 'En ese modo, mostrar solo lo que no tengo',
        mmAutoExit: 'Salir solo al cerrar el inventario',
        mmExitNow: 'Salir y quitar skins que no tengo',
        mmBtnTitle: 'Faltantes: skins que no tienes (solo visual, se quitan al salir)',
        mmDiag: 'Diagnóstico',
        mmBridge: 'Parche', mmInv: 'Inventario real', mmLoad: 'Equipamiento', mmMode: 'Modo',
        mmYes: 'sí', mmNo: 'no', mmOn: 'activo', mmOff: 'apagado', mmApplied: 'aplicado', mmNotApplied: 'no aplicó', mmNotInstalled: 'no instalado',
        mmTBridge: 'El parche del juego no se aplicó. Desactiva «Skin Hacks» (y el puente viejo) y recarga la página.',
        mmTInv: 'Aún no se leyó tu inventario real. Cambia de pestaña en el inventario y vuelve a intentarlo.',
        mmTEntered: 'Modo faltantes activo: al salir se quitan las skins que no tienes.',
        mmTLeft: (n) => n ? 'Se quitaron ' + n + ' skin(s) que no tienes.' : 'Saliste del modo faltantes.',
        mmTNoLoadout: 'No encontré tu equipamiento; revisa que no quede puesta ninguna skin que no tienes.',
        mmNote: 'Solo visual: los demás jugadores no ven estas skins. Desactiva «Skin Hacks» y el script puente antiguo: este script ya incluye el parche y solo desbloquea mientras estás en el modo faltantes.'
    });
    Object.assign(I18N.en, {
        modMiss: 'Missing items inventory',
        mmBtnOn: 'Show the “Missing” button in the inventory',
        mmHideOwned: 'In that mode, show only what I don’t own',
        mmAutoExit: 'Leave automatically when the inventory closes',
        mmExitNow: 'Leave and remove skins I don’t own',
        mmBtnTitle: 'Missing: skins you don’t own (visual only, removed on exit)',
        mmDiag: 'Diagnostics',
        mmBridge: 'Patch', mmInv: 'Real inventory', mmLoad: 'Loadout', mmMode: 'Mode',
        mmYes: 'yes', mmNo: 'no', mmOn: 'on', mmOff: 'off', mmApplied: 'applied', mmNotApplied: 'not applied', mmNotInstalled: 'not installed',
        mmTBridge: 'The game patch wasn’t applied. Turn off “Skin Hacks” (and the old bridge) and reload the page.',
        mmTInv: 'Your real inventory hasn’t been read yet. Switch tabs in the inventory and try again.',
        mmTEntered: 'Missing mode on: skins you don’t own are removed when you leave.',
        mmTLeft: (n) => n ? 'Removed ' + n + ' skin(s) you don’t own.' : 'Left missing mode.',
        mmTNoLoadout: 'I couldn’t find your loadout; make sure no skin you don’t own stays equipped.',
        mmNote: 'Visual only: other players can’t see these skins. Turn off “Skin Hacks” and the old bridge script: this script already includes the patch and only unlocks while you are in missing mode.'
    });

    const MM = { on: false, snap: null, hid: 0, toastEl: null, toastT: 0, names: { n: -1, set: new Set() }, loadout: null, diagEl: null };

    const mmStyle = document.createElement('style');
    mmStyle.textContent = `
        #equip_panel_right .smm-miss-btn { background-image:none !important; position:relative; cursor:pointer; }
        #equip_panel_right .smm-miss-btn::before { display:none !important; }
        #equip_panel_right .smm-miss-btn::after {
            content:'🔓'; position:absolute; left:0; top:0; right:0; bottom:0;
            display:flex; align-items:center; justify-content:center; font-size:22px; line-height:1;
        }
        #equip_panel_right .smm-miss-btn.on { outline:3px solid #ffc928; outline-offset:-3px; filter:brightness(1.15); }
        #equip_panel_right .smm-miss-hide { display:none !important; }
        #equip_panel_right.smm-miss-mode .equip-title::before { content:'🔓 '; }
        #smm-toast {
            position:fixed; left:50%; bottom:40px; transform:translateX(-50%); z-index:2147483647; display:none;
            max-width:420px; padding:8px 16px; background:rgba(27,27,27,.95); color:#fff; border-left:4px solid #ffc928;
            font:600 13px 'Segoe UI',Arial,sans-serif; border-radius:8px; box-shadow:0 6px 18px rgba(0,0,0,.45); pointer-events:none;
        }
    `;
    (document.head || document.documentElement).appendChild(mmStyle);

    function mmToast(msg) {
        if (!document.body) return;
        if (!MM.toastEl) { MM.toastEl = el('div'); MM.toastEl.id = 'smm-toast'; document.body.appendChild(MM.toastEl); }
        MM.toastEl.textContent = msg;
        MM.toastEl.style.display = 'block';
        clearTimeout(MM.toastT);
        MM.toastT = setTimeout(() => { MM.toastEl.style.display = 'none'; }, 3800);
    }

    // --- Items reales que tienes (los captura el script puente al comprobar la propiedad de items) ---
    function mmOwned() {
        const inv = W.__smmInv;
        if (!inv || typeof inv !== 'object') return null;
        const ids = new Set();
        (Array.isArray(inv) ? inv : Object.values(inv)).forEach((x) => {
            if (x && typeof x === 'object' && typeof x.id === 'number') ids.add(x.id);
            else if (typeof x === 'number') ids.add(x);
        });
        return ids.size ? ids : null;
    }
    const mmItem = (id) => { try { return W.extern.catalog.findItemById(id) || null; } catch (e) { return null; } };
    const mmTypeOf = (it) => (it ? (it.item_type_id ?? it.itemTypeId ?? it.type ?? null) : null);
    const mmClassOf = (it) => (it ? (it.exclusive_for_class ?? it.exclusiveForClass ?? it.classIdx ?? null) : null);

    function mmOwnedNames() {
        const ids = mmOwned();
        if (!ids) return null;
        if (MM.names.n !== ids.size) {
            const set = new Set();
            ids.forEach((id) => { const it = mmItem(id); const n = it && (it.name || it.item_name || it.itemName || it.title); if (n) set.add(norm(n)); });
            MM.names = { n: ids.size, set };
        }
        return MM.names.set;
    }

    // --- Equipamiento actual: el propio juego lo genera con extern.account.generateLoadoutObject() ---
    function mmAcc() { try { return W.extern && W.extern.account; } catch (e) { return null; } }
    function mmLoadout() {
        const a = mmAcc();
        try {
            if (a && typeof a.generateLoadoutObject === 'function') {
                const o = a.generateLoadoutObject();
                if (o && typeof o === 'object' && (('hatId' in o) || ('primaryId' in o))) return o;
            }
        } catch (e) { log('equipamiento', e); }
        return null;
    }
    function mmSnapshot() {
        const L = mmLoadout();
        if (!L) return null;
        try {
            return JSON.parse(JSON.stringify({ hatId: L.hatId, stampId: L.stampId, grenadeId: L.grenadeId, meleeId: L.meleeId, primaryId: L.primaryId, secondaryId: L.secondaryId }));
        } catch (e) { return null; }
    }
    // Skin base de un tipo/clase: la de menor id entre las que sí tienes
    function mmDefault(kind, cur, owned) {
        if (kind === 'hatId' || kind === 'stampId') return null;
        const it = mmItem(cur);
        if (!it) return cur;
        const ty = mmTypeOf(it), cl = mmClassOf(it);
        let best = null;
        owned.forEach((id) => {
            const o = mmItem(id);
            if (!o || mmTypeOf(o) !== ty || mmClassOf(o) !== cl) return;
            if (best === null || id < best) best = id;
        });
        return best === null ? cur : best;
    }
    // Qué hay equipado que no tienes y por qué se cambia (lo de antes, o la skin base)
    function mmPlan(L, owned) {
        const snap = MM.snap || {}, plan = [];
        const bad = (id) => typeof id === 'number' && id > 0 && !owned.has(id);
        const fix = (kind, cur, old) => ((typeof old === 'number' && !bad(old)) ? old : mmDefault(kind, cur, owned));
        ['hatId', 'stampId', 'grenadeId', 'meleeId'].forEach((k) => {
            if (bad(L[k])) plan.push({ kind: k, idx: -1, cur: L[k], to: fix(k, L[k], snap[k]) });
        });
        ['primaryId', 'secondaryId'].forEach((k) => {
            if (!Array.isArray(L[k])) return;
            L[k].forEach((v, i) => { if (bad(v)) plan.push({ kind: k, idx: i, cur: v, to: fix(k, v, snap[k] && snap[k][i]) }); });
        });
        return plan;
    }
    // Corrige el equipamiento con las funciones del propio juego (applyLoadoutObject). Devuelve cuántos items cambió, o -1 si no hay datos
    function mmRestore() {
        const a = mmAcc(), L = mmLoadout(), owned = mmOwned();
        if (!a || !L || !owned) return -1;
        const plan = mmPlan(L, owned).filter((p) => p.to !== p.cur);
        if (!plan.length) return 0;
        plan.forEach((p) => { if (p.idx >= 0) L[p.kind][p.idx] = p.to; else L[p.kind] = p.to; });
        try { if (typeof a.applyLoadoutObject === 'function') a.applyLoadoutObject(L); } catch (e) { log('applyLoadoutObject', e); }
        // si algo sigue sin ser tuyo, se pone directamente en la cuenta
        const L2 = mmLoadout();
        if (L2 && mmPlan(L2, owned).length) {
            const direct = { hatId: 'hatItem', stampId: 'stampItem', grenadeId: 'grenadeItem', meleeId: 'meleeItem' };
            plan.forEach((p) => { if (direct[p.kind]) { try { a[direct[p.kind]] = (p.to == null ? null : mmItem(p.to)); } catch (e) {} } });
        }
        return plan.length;
    }

    const mmSleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const MM_TAB = { hatId: 'hat', stampId: 'stamp', grenadeId: 'grenade', meleeId: 'melee', primaryId: 'primary', secondaryId: 'secondary' };
    // Clic en un item por la propia interfaz del juego (así se actualiza la selección y la vista previa)
    async function mmClickItem(kind, id) {
        const panel = document.querySelector('#equip_panel_right');
        const it = mmItem(id);
        const nm = it && (it.name || it.item_name || it.itemName || it.title);
        const tab = panel && panel.querySelector('.ico_itemtype.type-selector-' + MM_TAB[kind] + ':not(.smm-miss-btn)');
        if (!tab || !nm) return false;
        tab.click();
        await mmSleep(170);
        const key = norm(nm);
        for (const h of panel.querySelectorAll('#equip_grid .tool-tip h4')) {
            if (norm(h.textContent) !== key) continue;
            const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
            if (g) { g.click(); await mmSleep(120); return true; }
        }
        return false;
    }

    // Fuerza al juego a redibujar la lista (cambia de pestaña y vuelve)
    function mmRefresh() {
        const panel = document.querySelector('#equip_panel_right');
        if (!panel) return;
        const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));
        const cur = icons.find((x) => x.classList.contains('selected'));
        const other = icons.find((x) => x !== cur);
        if (!cur || !other) return;
        other.click();
        setTimeout(() => cur.click(), 40);
    }

    // Redibuja la lista del inventario (otra pestaña y vuelta) para que ya no muestre lo desbloqueado
    async function mmRefreshNow(startTab) {
        const panel = document.querySelector('#equip_panel_right');
        if (!panel) return;
        const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));
        const cur = (startTab && startTab.isConnected) ? startTab : (icons.find((x) => x.classList.contains('selected')) || icons[0]);
        const other = icons.find((x) => x !== cur);
        if (!cur || !other) return;
        other.click(); await mmSleep(90);
        cur.click(); await mmSleep(90);
        document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));
    }

    function mmEnter() {
        if (MM.on) return;
        if (!W.__smmBridge || !W.__smmBridge.patched) { mmToast(t('mmTBridge')); return; }
        if (!mmOwned()) { mmToast(t('mmTInv')); return; }
        MM.snap = mmSnapshot();
        MM.on = true; MM.hid = 0;
        W.__smmOwnAll = true;
        mmToast(t('mmTEntered'));
        mmRefresh();
        mmButtonState();
    }
    async function mmExit(silent) {
        if (!MM.on || MM.exiting) return;
        MM.exiting = true;
        const panel = document.querySelector('#equip_panel_right');
        document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));
        const startTab = panel && panel.querySelector('.ico_itemtype.selected:not(.smm-miss-btn)');
        const L = mmLoadout(), owned = mmOwned();
        const nBad = (L && owned) ? mmPlan(L, owned).length : -1;
        MM.on = false;
        W.__smmOwnAll = false;
        mmRestore();
        if (panel) panel.classList.remove('smm-miss-mode');
        MM.snap = null;
        MM.exiting = false;
        mmButtonState();
        await mmRefreshNow(startTab);
        if (nBad < 0) { if (!silent) mmToast(t('mmTNoLoadout')); return; }
        if (!silent || nBad) mmToast(t('mmTLeft')(nBad));
    }
    window.addEventListener('beforeunload', () => { if (MM.on) { W.__smmOwnAll = false; mmRestore(); } });

    function mmButtonState() {
        const b = document.getElementById('smm-miss-btn');
        if (b) b.classList.toggle('on', MM.on);
    }

    // Botón a la izquierda de los iconos de tipo de item, en posición absoluta: los demás iconos no se mueven
    function mmEnsureButton() {
        const existing = document.getElementById('smm-miss-btn');
        if (!settings.miss.on) { if (existing) existing.remove(); return; }
        const panel = document.querySelector('#equip_panel_right');
        if (!panel) return;
        const icons = panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)');
        if (!icons.length) return;
        const first = icons[0], parent = first.parentElement;
        let b = existing;
        if (!b || b.parentElement !== parent) {
            if (b) b.remove();
            b = first.cloneNode(false);            // sin hijos ni eventos del juego: solo el aspecto
            b.removeAttribute('id');
            b.className = 'ico_itemtype smm-miss-btn' + (MM.on ? ' on' : '');
            b.id = 'smm-miss-btn';
            b.onclick = (e) => { e.stopPropagation(); if (MM.on) mmExit(false); else mmEnter(); };
            parent.appendChild(b);                 // al final del DOM + absolute = no empuja a nadie
        }
        b.title = t('mmBtnTitle');
        const cs = getComputedStyle(parent);
        if (cs.position === 'static') parent.style.position = 'relative';
        if (cs.overflow !== 'visible') parent.style.overflow = 'visible';
        const pr = parent.getBoundingClientRect(), fr = first.getBoundingClientRect();
        b.style.position = 'absolute';
        b.style.margin = '0';
        b.style.width = fr.width + 'px';
        b.style.height = fr.height + 'px';
        b.style.left = (fr.left - pr.left - parent.clientLeft - fr.width - 8) + 'px';
        b.style.top = (fr.top - pr.top - parent.clientTop) + 'px';
    }

    function mmSweep() {
        mmEnsureButton();
        if (!MM.on || MM.exiting) return;
        const panel = document.querySelector('#equip_panel_right');
        if (!panel || !visibleEl(panel)) {
            if (++MM.hid >= 2 && settings.miss.autoExit) mmExit(true);
            return;
        }
        MM.hid = 0;
        panel.classList.add('smm-miss-mode');
        const own = settings.miss.hideOwned ? mmOwnedNames() : null;
        panel.querySelectorAll('#equip_grid .tool-tip h4').forEach((h) => {
            const item = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
            if (!item) return;
            item.classList.toggle('smm-miss-hide', !!(own && own.has(norm(h.textContent))));
        });
    }
    setInterval(() => { try { mmSweep(); } catch (e) { log('faltantes', e); } }, 300);

    function mmDiagText() {
        const out = [], ids = mmOwned(), L = mmLoadout();
        out.push('parche: ' + JSON.stringify(W.__smmBridge || null) + ' · modo: ' + (MM.on ? 'activo' : 'apagado'));
        out.push('inventario real: ' + (ids ? ids.size + ' · ' + Array.from(ids).slice(0, 8).join(',') : 'no capturado'));
        out.push('equipamiento (generateLoadoutObject): ' + (L ? JSON.stringify(L).slice(0, 500) : 'NO ENCONTRADO'));
        try { const a0 = mmAcc(); if (a0 && typeof a0.getEquippedItems === 'function') out.push('getEquippedItems: ' + JSON.stringify(a0.getEquippedItems()).slice(0, 300)); } catch (e) { out.push('getEquippedItems: error ' + e); }
        try {
            const a = W.extern && W.extern.account;
            out.push('extern.account claves: ' + (a ? Object.keys(a).slice(0, 60).join(', ') : '(no existe)'));
            if (a) {
                const fn = [];
                let o = a, d = 0;
                while (o && d++ < 3) {
                    Object.getOwnPropertyNames(o).forEach((k) => { try { if (typeof a[k] === 'function' && /loadout|equip|item|save|sync/i.test(k)) fn.push(k); } catch (e) {} });
                    o = Object.getPrototypeOf(o);
                }
                out.push('extern.account funciones: ' + Array.from(new Set(fn)).slice(0, 40).join(', '));
            }
        } catch (e) {}
        try { const id = ids && Array.from(ids)[0]; const it = id && mmItem(id); out.push('item de ejemplo: ' + (it ? JSON.stringify(it).slice(0, 400) : '(ninguno)')); } catch (e) {}
        const panel = document.querySelector('#equip_panel_right');
        if (panel) {
            const sel = Array.from(panel.querySelectorAll('#equip_grid [class*="select" i], #equip_grid [class*="equip" i], #equip_grid [class*="active" i]')).slice(0, 3);
            out.push('seleccionados en la lista: ' + sel.length);
            sel.forEach((e) => out.push(e.outerHTML.slice(0, 500)));
            const g = panel.querySelector('#equip_grid .grid-item');
            out.push('primer item de la lista: ' + (g ? g.outerHTML.slice(0, 500) : '(ninguno)'));
            const tab = panel.querySelector('.ico_itemtype:not(.smm-miss-btn)');
            out.push('primer icono: ' + (tab ? tab.outerHTML.slice(0, 300) + ' | padre: ' + tab.parentElement.className : '(ninguno)'));
        }
        return out.join('\n');
    }

    function mmDiagUpdate() {
        if (!MM.diagEl || !missWin.isOpen()) return;
        const br = W.__smmBridge;
        const ids = mmOwned();
        MM.diagEl.textContent = t('mmBridge') + ': ' + (br ? (br.patched ? t('mmApplied') : t('mmNotApplied')) : t('mmNotInstalled'))
            + ' · ' + t('mmInv') + ': ' + (ids ? ids.size : t('mmNo'))
            + ' · ' + t('mmLoad') + ': ' + (mmLoadout() ? t('mmYes') : t('mmNo'))
            + ' · ' + t('mmMode') + ': ' + (MM.on ? t('mmOn') : t('mmOff'));
    }
    setInterval(mmDiagUpdate, 500);

    const missWin = createModuleWindow('miss', 'modMiss', (body) => {
        const o = settings.miss;
        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => { o[key] = !o[key]; saveSettings(); mmEnsureButton(); missWin.render(); };
            return row;
        };
        body.appendChild(toggleRow(t('mmBtnOn'), 'on'));
        body.appendChild(toggleRow(t('mmHideOwned'), 'hideOwned'));
        body.appendChild(toggleRow(t('mmAutoExit'), 'autoExit'));

        body.appendChild(el('div', 'sw-sec', t('mmDiag')));
        MM.diagEl = el('div', 'sw-note');
        body.appendChild(MM.diagEl);
        mmDiagUpdate();

        const box = el('div', 'sw-box');
        const btns = el('div', 'sw-btns');
        btns.style.marginTop = '0';
        const exit = el('button', 'sw-btn', t('mmExitNow'));
        exit.onclick = () => mmExit(false);
        btns.appendChild(exit);
        box.appendChild(btns);
        body.appendChild(box);

        body.appendChild(diagBox(mmDiagText));
        body.appendChild(el('div', 'sw-note', t('mmNote')));
    });

    registerModule({
        id: 'miss',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modMiss'),
        isOpen: () => missWin.isOpen(),
        toggle: () => missWin.toggle()
    });

    // ---------- Módulo: Emotes rápidos ----------
    // Tecla "|" (configurable) abre un menú pequeño; pulsa la tecla de un emote y aparece junto a tu nombre en la
    // lista de jugadores durante unos segundos. Solo lo ves tú (es visual, no se envía a nadie).
    Object.assign(I18N.es, {
        modEmote: 'Emotes rápidos',
        emOn: 'Activar emotes rápidos',
        emDirect: 'Pulsar la tecla del emote directamente (sin abrir el menú)',
        emMenuKey: 'Tecla del menú',
        emPress: 'pulsa una tecla…',
        emSecs: 'Duración',
        emSlots: 'Emotes (tecla → emoji)',
        emAdd: '＋ Añadir emote',
        emNoH: 'La tecla H está reservada para el menú del script.',
        emMenuTitle: 'Emotes',
        emNote: 'Se muestra junto a tu nombre en la lista de jugadores y solo lo ves tú: los demás jugadores no lo ven. Con el menú abierto, las teclas no llegan al juego. En modo directo elige teclas que el juego no use (los números cambian de arma).'
    });
    Object.assign(I18N.en, {
        modEmote: 'Quick emotes',
        emOn: 'Enable quick emotes',
        emDirect: 'Press the emote key directly (without opening the menu)',
        emMenuKey: 'Menu key',
        emPress: 'press a key…',
        emSecs: 'Duration',
        emSlots: 'Emotes (key → emoji)',
        emAdd: '＋ Add emote',
        emNoH: 'The H key is reserved for the script menu.',
        emMenuTitle: 'Emotes',
        emNote: 'It shows next to your name in the player list and only you can see it: other players can’t. While the menu is open, keys don’t reach the game. In direct mode pick keys the game doesn’t use (numbers switch weapons).'
    });

    const EM = { menuOpen: false, panel: null, closeT: 0, capture: null, msg: '', sel: 0, badge: null, float: null, cur: null };

    const emStyle = document.createElement('style');
    emStyle.textContent = `
        #smm-emote-menu {
            position:fixed; left:50%; bottom:110px; transform:translateX(-50%); z-index:2147483646; display:none; gap:6px;
            align-items:stretch; padding:8px 10px; background:rgba(27,27,27,.94); color:#fff; border:1px solid #333;
            border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.5); font:600 12px 'Segoe UI',Arial,sans-serif; user-select:none;
        }
        #smm-emote-menu .em-title { align-self:center; color:#888; font-size:10px; letter-spacing:.8px; text-transform:uppercase; margin-right:4px; }
        #smm-emote-menu .em-slot {
            display:flex; flex-direction:column; align-items:center; min-width:44px; padding:4px 8px; border-radius:8px;
            background:#222; cursor:pointer;
        }
        #smm-emote-menu .em-slot:hover { background:#2d2d2d; }
        #smm-emote-menu .em-slot b { font-size:10px; color:#4a9eff; text-transform:uppercase; }
        #smm-emote-menu .em-slot span { font-size:24px; line-height:1.25; }
        .smm-emote-badge {
            display:inline-block; margin-left:6px; font-size:1.3em; line-height:1; vertical-align:middle;
            animation:smm-em-pop .25s ease-out; -webkit-text-fill-color:initial; color:initial; text-shadow:none;
        }
        @keyframes smm-em-pop { from { transform:scale(.3); opacity:0; } to { transform:scale(1); opacity:1; } }
        #smm-emote-float {
            position:fixed; left:50%; bottom:150px; transform:translateX(-50%); z-index:2147483646; display:none;
            font-size:46px; line-height:1; pointer-events:none; filter:drop-shadow(0 2px 4px rgba(0,0,0,.6)); animation:smm-em-pop .25s ease-out;
        }
    `;
    (document.head || document.documentElement).appendChild(emStyle);

    const emNorm = (k) => (typeof k === 'string' && k.length === 1 ? k.toLowerCase() : k);
    const emLabel = (k) => (!k ? '–' : (k.length === 1 ? k.toUpperCase() : (k === ' ' ? 'Space' : k)));

    function emEnsurePanel() {
        if (EM.panel || !document.body) return;
        EM.panel = el('div');
        EM.panel.id = 'smm-emote-menu';
        document.body.appendChild(EM.panel);
        EM.float = el('div');
        EM.float.id = 'smm-emote-float';
        document.body.appendChild(EM.float);
    }
    function emRenderPanel() {
        emEnsurePanel();
        if (!EM.panel) return;
        EM.panel.innerHTML = '';
        EM.panel.appendChild(el('div', 'em-title', t('emMenuTitle')));
        settings.emote.slots.forEach((s) => {
            if (!s.emoji) return;
            const d = el('div', 'em-slot');
            d.appendChild(el('b', '', emLabel(s.key)));
            d.appendChild(el('span', '', s.emoji));
            d.onclick = () => emFire(s);
            EM.panel.appendChild(d);
        });
    }
    function emSetMenu(v) {
        emEnsurePanel();
        if (!EM.panel) return;
        EM.menuOpen = v;
        clearTimeout(EM.closeT);
        if (v) { emRenderPanel(); EM.panel.style.display = 'flex'; EM.closeT = setTimeout(() => emSetMenu(false), 8000); }
        else EM.panel.style.display = 'none';
    }

    // Mi nombre en la lista de jugadores (por el selector de «mi fila» o porque coincide con el campo de nombre)
    function emMyNameEl() {
        const o = settings.names, myName = nmsOwnName();
        for (const n of nmsQuery(o.nameSel)) {
            if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) continue;
            let me = false;
            try { me = !!n.closest(o.meSel); } catch (e) {}
            if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;
            if (me) return n;
        }
        return null;
    }
    function emClear() {
        EM.cur = null;
        if (EM.badge) { EM.badge.remove(); EM.badge = null; }
        if (EM.float) EM.float.style.display = 'none';
    }
    function emFire(slot) {
        emSetMenu(false);
        if (!slot || !slot.emoji) return;
        emClear();
        EM.cur = { emoji: slot.emoji, until: Date.now() + settings.emote.secs * 1000 };
        emKeep();
    }
    // Mantiene el emote junto al nombre (la lista del juego se redibuja a menudo) hasta que se cumpla el tiempo
    function emKeep() {
        if (!EM.cur) return;
        if (Date.now() > EM.cur.until) { emClear(); return; }
        const n = emMyNameEl();
        if (n && n.parentElement) {
            if (EM.float) EM.float.style.display = 'none';
            if (!EM.badge || !EM.badge.isConnected || EM.badge.previousSibling !== n) {
                if (EM.badge) EM.badge.remove();
                EM.badge = el('span', 'smm-emote-badge', EM.cur.emoji);
                n.parentElement.insertBefore(EM.badge, n.nextSibling);
            }
        } else {
            if (EM.badge) { EM.badge.remove(); EM.badge = null; }
            emEnsurePanel();
            if (EM.float) { EM.float.textContent = EM.cur.emoji; EM.float.style.display = 'block'; }   // plan B: burbuja en pantalla
        }
    }
    setInterval(() => { try { emKeep(); } catch (e) { log('emote', e); } }, 250);

    document.addEventListener('keydown', (e) => {
        const o = settings.emote;
        // Modo "asignar tecla" desde la ventana del módulo
        if (EM.capture) {
            e.preventDefault(); e.stopImmediatePropagation();
            const k = e.key;
            if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].indexOf(k) !== -1) return;
            const cap = EM.capture;
            EM.capture = null; EM.msg = '';
            if (k !== 'Escape') {
                if (emNorm(k) === 'h') EM.msg = t('emNoH');
                else if (cap.type === 'menu') o.menuKey = emNorm(k);
                else if (o.slots[cap.i]) o.slots[cap.i].key = emNorm(k);
                saveSettings();
            }
            emoteWin.render();
            return;
        }
        if (!o.on || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
        const tg = e.target;
        if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
        const k = emNorm(e.key);
        const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
        if (k === emNorm(o.menuKey)) { stop(); emSetMenu(!EM.menuOpen); return; }
        if (EM.menuOpen) {
            if (k === 'Escape') { stop(); emSetMenu(false); return; }
            const s = o.slots.find((x) => x.key && emNorm(x.key) === k);
            if (s) { stop(); emFire(s); }
            return;
        }
        if (o.direct) {
            const s = o.slots.find((x) => x.key && emNorm(x.key) === k);
            if (s) { stop(); emFire(s); }
        }
    }, true);

    const emoteWin = createModuleWindow('emote', 'modEmote', (body) => {
        const o = settings.emote;
        const toggleRow = (label, key) => {
            const row = el('div', 'sw-row');
            row.appendChild(el('span', '', label));
            row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
            row.onclick = () => { o[key] = !o[key]; saveSettings(); emoteWin.render(); };
            return row;
        };
        body.appendChild(toggleRow(t('emOn'), 'on'));
        body.appendChild(toggleRow(t('emDirect'), 'direct'));

        // Tecla del menú
        const mRow = el('div', 'sw-row static');
        mRow.appendChild(el('span', '', t('emMenuKey')));
        const mBtn = el('button', 'sw-btn', (EM.capture && EM.capture.type === 'menu') ? t('emPress') : emLabel(o.menuKey));
        mBtn.onclick = () => { EM.capture = { type: 'menu' }; EM.msg = ''; emoteWin.render(); };
        mRow.appendChild(mBtn);
        body.appendChild(mRow);

        // Duración
        const range = el('div', 'sw-range');
        const head = el('div', 'sw-range-head');
        head.appendChild(el('span', '', t('emSecs')));
        const val = el('b', '', o.secs + ' s');
        head.appendChild(val);
        const input = el('input');
        input.type = 'range'; input.min = '1'; input.max = '8'; input.step = '1';
        input.value = String(o.secs);
        input.oninput = () => { o.secs = parseInt(input.value, 10); val.textContent = o.secs + ' s'; };
        input.onchange = () => saveSettings();
        range.appendChild(head); range.appendChild(input);
        body.appendChild(range);

        // Emotes: tecla → emoji
        body.appendChild(el('div', 'sw-sec', t('emSlots')));
        const inputs = [];
        o.slots.forEach((s, i) => {
            const row = el('div', 'sw-row static');
            const kb = el('button', 'sw-btn', (EM.capture && EM.capture.type === 'slot' && EM.capture.i === i) ? t('emPress') : emLabel(s.key));
            kb.style.minWidth = '64px';
            kb.onclick = () => { EM.capture = { type: 'slot', i }; EM.msg = ''; emoteWin.render(); };
            const em = el('input', 'sw-input');
            em.type = 'text'; em.spellcheck = false; em.value = s.emoji;
            em.style.cssText = 'width:80px;text-align:center;font-size:18px';
            em.onfocus = () => { EM.sel = i; };
            em.oninput = () => { s.emoji = Array.from(em.value).slice(0, 4).join(''); saveSettings(); if (EM.menuOpen) emRenderPanel(); };
            inputs.push(em);
            const x = el('button', 'sw-x2', '✕');
            x.onclick = () => { o.slots.splice(i, 1); saveSettings(); emoteWin.render(); };
            row.appendChild(kb); row.appendChild(em); row.appendChild(x);
            body.appendChild(row);
        });

        const addRow = el('div', 'sw-row static');
        const add = el('button', 'sw-btn', t('emAdd'));
        add.onclick = () => {
            if (o.slots.length >= 9) return;
            const free = '123456789'.split('').find((d) => !o.slots.some((x) => x.key === d)) || '';
            o.slots.push({ key: free, emoji: '🙂' });
            saveSettings(); emoteWin.render();
        };
        addRow.appendChild(add);
        body.appendChild(addRow);

        // Emojis rápidos: se aplican al emote cuya casilla esté seleccionada
        const box = el('div', 'sw-box');
        const grid = el('div', 'sw-emos');
        grid.style.marginTop = '0';
        QUICK_EMOJIS.forEach((q) => {
            const b = el('button', 'sw-emo', q);
            b.onclick = () => {
                const i = Math.min(EM.sel, o.slots.length - 1);
                if (i < 0) return;
                o.slots[i].emoji = q;
                if (inputs[i]) inputs[i].value = q;
                saveSettings(); if (EM.menuOpen) emRenderPanel();
            };
            grid.appendChild(b);
        });
        box.appendChild(grid);
        body.appendChild(box);

        if (EM.msg) body.appendChild(el('div', 'sw-err', EM.msg));
        body.appendChild(el('div', 'sw-note', t('emNote')));
    });

    registerModule({
        id: 'emote',
        category: { id: 'ui', label: () => t('catUi') },
        name: () => t('modEmote'),
        isOpen: () => emoteWin.isOpen(),
        toggle: () => emoteWin.toggle()
    });

    function renderModules() { softWin.render(); emojiWin.render(); countWin.render(); soundWin.render(); recolorWin.render(); namesWin.render(); missWin.render(); emoteWin.render(); }

    // ---------- Inicio ----------
    const init = setInterval(() => {
        if (!document.body) return;
        clearInterval(init);
        buildWindow();
        buildMenu();
        applySoft();
        softWin.sync();
        emojiWin.sync();
        countWin.sync();
        soundWin.sync();
        recolorWin.sync();
        namesWin.sync();
        missWin.sync();
        emoteWin.sync();
        startEmoji();
        startSound();
        setVisible(!!settings.menu.mods.chw);   // la ventana de Chick'n Winner vuelve como la dejaste
    }, 100);
})();
