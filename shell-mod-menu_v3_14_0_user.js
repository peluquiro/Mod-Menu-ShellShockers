// ==UserScript==
// @name         Shell Mod Menu
// @namespace    http://tampermonkey.net/
// @version      3.14.0
// @description  Menú desplegable estilo Mega Hack (tecla H) con módulos en ventanas aparte. Módulos: Chick'n Winner (tier del premio según la wiki, historial y ajustes), UI suave (esquinas redondeadas, sombras y transiciones), Emojis en nombres (&#...) con revisión continua de la lista de jugadores, Contador de inventario (n/total), Sonidos (reemplazar sonidos del juego), Recolor de armas (paleta y colores predeterminados), Colores de nombres (plateado, dorado VIP y RGB propio con brillo) e Inventario de faltantes (el parche del juego va incluido; desactiva Skin Hacks). Cambiar estampa: tu propia imagen en una estampa (solo visual). ES/EN.
// @match        *://*.shellshock.io/*
// @match        *://*.geometry.monster/*
// @match        *://*.humanorganising.org/*
// @match        *://*.algebra.vip/*
// @match        *://*.mathdrills.info/*
// @match        *://*.geometry.report/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.biologyclass.club/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.violentegg.club/*
// @match        *://*.math.international/*
// @match        *://*.eggcombat.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.violentegg.fun/*
// @match        *://*.geometry.pw/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.urbanegger.com/*
// @match        *://*.shellsocks.com/*
// @match        *://*.eggboy.club/*
// @match        *://*.yolk.quest/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.overeasy.club/*
// @match        *://*.mathgames.world/*
// @match        *://*.hardshell.life/*
// @match        *://*.softboiled.club/*
// @match        *://*.algebra.best/*
// @match        *://*.scrambled.us/*
// @match        *://*.yolk.best/*
// @match        *://*.deathegg.world/*
// @match        *://*.zygote.cafe/*
// @match        *://*.scrambled.today/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.yolk.tech/*
// @match        *://*.scrambled.world/*
// @include      /^https?:\/\/(?:[^\/]*\.)?shellshockers\.[^\/]+\/.*$/
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      shellshockers.fandom.com
// @run-at       document-start
// @inject-into  page
// ==/UserScript==
(function () {'use strict';const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow :window;
// ── Cambiar estampa: id de estampa -> imagen PNG (data URL). Se guarda aparte porque las imágenes pesan ──
const STP_KEY = 'smm_stampswap_v1';
const STP = (() => {try {const o = JSON.parse(localStorage.getItem(STP_KEY) || '{}');return o && o.stamps && typeof o.stamps === 'object' ? o :{stamps:{} };} catch (e) {return {stamps:{} };}})();
const stpSave = () => {try {localStorage.setItem(STP_KEY,JSON.stringify(STP));return true;} catch (e) {return false;}};
(function installStampSwap() {
  if (!Object.keys(STP.stamps).length) return;   // sin cambios activos no se toca nada del juego
  const patch = (stamps,root) => {
    const f = root.fetch.bind(root);
    root.fetch = function (r,o) {
      const u = typeof r === 'string' ? r :((r && r.url) || String(r));
      const m = /\/img\/stamps\/stamp-(\d+)\.webp/.exec(u);
      if (m && stamps[m[1]]) return f(stamps[m[1]],o);
      return f(r,o);
    };
  };
  const code = '(' + patch + ')(' + JSON.stringify(STP.stamps) + ',self);\n';
  try {patch(STP.stamps,W);} catch (e) {}
  const Orig = W.Worker; if (!Orig) return;
  W.Worker = new Proxy(Orig,{construct(T,args) {
    try {
      const abs = new URL(args[0],W.location.href);
      if (abs.origin === W.location.origin) {
        const mod = args[1] && args[1].type === 'module';
        const src = code + (mod ? 'import ' + JSON.stringify(abs.href) + ';' :'importScripts(' + JSON.stringify(abs.href) + ');');
        args[0] = URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
      }
    } catch (e) {console.warn('[stampswap] no se pudo envolver el worker',e);}
    return Reflect.construct(T,args);
  }});
})();
(function installOwnershipPatch() {
const KEY = 'idk_ran_out_of_names';W.__smmBridge = W.__smmBridge || {v:2,patched:false };W.__smmOwnAll = false;
const state = W[KEY] || (W[KEY] = {transforms:[],installed:false });state.transforms.push((src) => {
const re = /if\(this\.inventory\[(\w+)\]&&this\.inventory\[\1\]\.id===(\w+)\.id\)return!0;return!1/g;
let out = src.replace(re,'if((window.__smmInv=this.inventory),this.inventory[$1]&&this.inventory[$1].id===$2.id)return!0;return!!window.__smmOwnAll');
if (out !== src) W.__smmBridge.patched = true;let nScenes = 0;out = out.replace(/new (\w+)\.Scene\(([^()]*)\)/g,(m,ns,a) => {nScenes++;
return '(function(s){(window.__smmScenes=window.__smmScenes||[]).push(s);return s})(new ' + ns + '.Scene(' + a + '))';});let nMesh = 0;
out = out.replace(/this\.meshes\s*=\s*(?:\[\]|new Array(?:\(\))?)/g,(m) => {nMesh++;
return '(' + m + ',(window.__smmCand||(window.__smmCand=[])).push(this),this.meshes)';});W.__smmBridge.scenes = nScenes;W.__smmBridge.meshHooks = nMesh;
console.log('[Shell Mod Menu] scene hooks:',nScenes);
console.log(out !== src ? '[Shell Mod Menu] ownership patch applied' :'[Shell Mod Menu] ownership pattern not found (is Skin Hacks running too?)');return out;
});if (state.installed) return;state.installed = true;const original = W.Node.prototype.appendChild;W.Node.prototype.appendChild = function (node) {
const sc = node;if (sc && sc.tagName === 'SCRIPT' && sc.src && /\/js\/shellshock\.js(\?|$)/.test(sc.src)) {try {const xhr = new W.XMLHttpRequest();
xhr.open('GET',sc.src,false);xhr.send();if (xhr.status === 200) {let src = xhr.responseText;
for (const tr of state.transforms) {try {src = tr(src);} catch (e) {console.error('[patcher] transform failed:',e);} }
sc.src = W.URL.createObjectURL(new W.Blob([src],{type:'text/javascript' }));}} catch (e) {console.error('[patcher] failed:',e);}}
return original.call(this,node);};})();const DEFAULT_POPUP_SELECTOR = '#chicknWinner';const HISTORY_KEY = 'chwTierLog_v1';
const SETTINGS_KEY = 'chwTierSettings_v2';const OLD_SETTINGS_KEY = 'chwTierSettings_v1';const TIERS = {1:{name:'Fresh',eggs:50,rate:'25.3%',color:'#9aa4ad' },
2:{name:'Limited',eggs:100,rate:'46.2%',color:'#4cc46a' },3:{name:'Precious',eggs:200,rate:'23.2%',color:'#4a9eff' },
4:{name:'Clutch',eggs:500,rate:'3.6%',color:'#a86bff' },5:{name:'Souvenir',eggs:1000,rate:'1.5%',color:'#ff5fc8' },
6:{name:'Leggacy',eggs:10000,rate:'0.13%',color:'#ff9f2e' },7:{name:'Mythical',eggs:100000,rate:'0.08%',color:'#ff4040' }};
const EGGS_TO_TIER = {50:1,100:2,200:3,500:4,1000:5,10000:6,100000:7 };const I18N = {es:{title:"Tiers de Chick'n Winner",hotkey:'[H] mostrar/ocultar',
modSound:'Sonidos',sndOn:'Activar reemplazo de sonidos',sndHead:'Sonido de disparo de cada arma',sndWeapon:(n) => 'Sonido de ' + n,sndOriginal:'Original',
sndMute:'Silencio',sndGrpWeapons:'Sonido de otra arma',sndGrpFiles:'Mis audios',sndGrpPremium:'Sonidos premium',sndAddFile:'＋ Añadir mi audio…',
sndPlay:'Probar',sndVol:'Volumen de los sonidos cambiados',sndMapMissing:'El mapa de sonidos aún no se cargó. Si no carga solo, abre «Dirección del mapa de sonidos (JSON)».',
sndAdvanced:'Premium',sndPremiumNote:'Los sonidos premium solo suenan si llevas esa skin equipada.',sndPremiumOf:'Premium',
sndOtherRules:'Otras reglas activas',sndHidden:(n) => '+ ' + n + ' regla(s) premium activa(s)',sndDiag:'Registro de sonidos',sndMap:'Mapa de sonidos',
sndLoaded:'cargado',sndNotLoaded:'no cargado',sndDetected:'detectados',sndLast:'Últimos sonidos detectados',sndOther:'otros jugadores',
sndNone:'Dispara o juega algo para ver aquí lo que suena.',sndMapUrl:'Dirección del mapa de sonidos (JSON)',sndReload:'Recargar',
sndNoPreview:'Para oír el sonido original, antes tiene que sonar algo en el juego.',sndFileBig:'Archivo muy grande (máx. 4 MB).',
sndFileLong:'Audio muy largo (máx. 20 s).',sndFileBad:'No se pudo leer ese audio.',
sndNote:'Solo cambia lo que oyes tú, y el volumen máximo es 100%. Los sonidos con efecto de posición (otros jugadores) no se tocan.',
emojiList:'Decodificar lista de jugadores y otros textos (revisión continua)',modCount:'Contador de inventario',
countOn:'Mostrar contador junto al nombre del inventario',countTotal:'Mostrar total de la wiki (n/total)',countHint:'Se aplica al instante',
modEmoji:'Emojis en nombres',emojiOn:'Mostrar emojis en lugar de &#...',emojiPreview:'Vista previa en el campo del nombre',
emojiCanvas:'Decodificar también el texto dibujado (nombres en partida)',emojiPreviewLabel:'Vista previa',emojiTool:'Convertidor a código',
emojiPlaceholder:'Escribe o pega emojis…',emojiCopy:'Copiar',emojiCopied:'¡Copiado!',emojiChars:'caracteres',
emojiNote:'Cada emoji ocupa unos 9 caracteres en código y el juego puede limitar el largo del nombre.',catUi:'Interfaz',catColor:'Color',
catEmoji:'Emojis y nombres',catInv:'Inventario',catAudio:'Sonido',modSoft:'UI suave',softOn:'Activar UI suave',softRadius:'Curvatura de esquinas',
softButtons:'Botones suaves (brillo y bisel suave)',softShadows:'Sombras suaves',softMotion:'Transiciones y aparición suave de ventanas',
softScroll:'Barras de desplazamiento redondeadas',softOwn:'Redondear también las ventanas de Shell Mod',softFit:'Ajustar fondos internos a las esquinas',
softClip:'Recortar lo que sobresalga de las esquinas',softReset:'Restablecer',softHint:'Se aplica al instante',menuTitle:'Shell Mod Menu',
catChw:"Chick'n Winner",modChw:'Tiers y registro',close:'Cerrar',autoShow:'Abrir la ventana al ganar un premio',maxHistory:'Registros por historial',
debug:'Modo depuración (consola)',popupSel:'Selector de la ventana del juego',selHint:'Cámbialo solo si el juego modifica su HTML',resetSel:'Restablecer',
resetAll:'Restablecer ajustes',secAdvanced:'Avanzado',items:'Objetos',eggs:'Huevos',saveEggs:'Guardar huevos en el historial',
hideTier:'Ocultar tier hasta abrir el huevo',hiddenTier:'Tier oculto',hiddenInfo:'Se mostrará al abrir el huevo o al cerrar con la X',tabMain:'Principal',
lastPrize:'Último premio',noneYet:'Aún no has ganado nada',
rateInfo:(rate,eggs) => 'Probabilidad aprox. del tier: ' + rate + ' · Equivale a ' + eggs + ' huevos',
eggPrize:'Premio en huevos (también sale si ya tenías el objeto)',unknownTier:'Tier desconocido',unknownInfo:'Este objeto no está en la lista de la wiki',
settings:'Configuración',language:'Idioma',showInGame:"Mostrar tier dentro de Chick'n Winner",tiersToShow:'Tiers a mostrar',history:'Historial',
noRecords:'Sin registros',clear:'Limpiar historial',records:'registros',chance:'Probabilidad',eggsUnit:'huevos'},en:{title:"Chick'n Winner Tiers",
hotkey:'[H] show/hide',modSound:'Sounds',sndOn:'Enable sound replacement',sndHead:'Firing sound of each weapon',sndWeapon:(n) => n + ' sound',
sndOriginal:'Original',sndMute:'Silence',sndGrpWeapons:'Another weapon’s sound',sndGrpFiles:'My audio files',sndGrpPremium:'Premium sounds',
sndAddFile:'＋ Add my audio…',sndPlay:'Preview',sndVol:'Volume of changed sounds',
sndMapMissing:'The sound map hasn’t loaded yet. If it doesn’t load by itself, open “Sound map URL (JSON)”.',sndAdvanced:'Premium',
sndPremiumNote:'Premium sounds only play if you have that skin equipped.',sndPremiumOf:'Premium',sndOtherRules:'Other active rules',
sndHidden:(n) => '+ ' + n + ' premium rule(s) active',sndDiag:'Sound log',sndMap:'Sound map',sndLoaded:'loaded',sndNotLoaded:'not loaded',
sndDetected:'detected',sndLast:'Last detected sounds',sndOther:'other players',sndNone:'Shoot or play something to see what sounds here.',
sndMapUrl:'Sound map URL (JSON)',sndReload:'Reload',sndNoPreview:'To hear the original sound, something has to play in the game first.',
sndFileBig:'File too big (max 4 MB).',sndFileLong:'Audio too long (max 20 s).',sndFileBad:'Could not read that audio.',
sndNote:'Only changes what you hear, and max volume is 100%. Sounds with a positional effect (other players) are left alone.',
emojiList:'Decode player list & other text (continuous check)',modCount:'Inventory counter',countOn:'Show counter next to the inventory title',
countTotal:'Show wiki total (n/total)',countHint:'Applies instantly',modEmoji:'Emoji names',emojiOn:'Show emojis instead of &#...',
emojiPreview:'Preview on the name field',emojiCanvas:'Also decode drawn text (in-game names)',emojiPreviewLabel:'Preview',emojiTool:'Code converter',
emojiPlaceholder:'Type or paste emojis…',emojiCopy:'Copy',emojiCopied:'Copied!',emojiChars:'characters',
emojiNote:'Each emoji takes about 9 characters as code, and the game may limit the name length.',catUi:'Interface',catColor:'Color',catEmoji:'Emojis & names',
catInv:'Inventory',catAudio:'Sound',modSoft:'Soft UI',softOn:'Enable soft UI',softRadius:'Corner radius',softButtons:'Soft buttons (hover glow, softer bevel)',
softShadows:'Soft shadows',softMotion:'Smooth transitions & window fade-in',softScroll:'Rounded scrollbars',softOwn:'Also round Shell Mod windows',
softFit:'Fit inner backgrounds to the corners',softClip:'Clip anything poking out of the corners',softReset:'Reset',softHint:'Applies instantly',
menuTitle:'Shell Mod Menu',catChw:"Chick'n Winner",modChw:'Tier viewer & log',close:'Close',autoShow:'Open the window when a prize is won',
maxHistory:'Entries per history',debug:'Debug mode (console)',popupSel:'Game window selector',selHint:'Change it only if the game changes its HTML',
resetSel:'Reset',resetAll:'Reset settings',secAdvanced:'Advanced',items:'Items',eggs:'Eggs',saveEggs:'Save egg prizes in history',
hideTier:'Hide tier until the egg is opened',hiddenTier:'Tier hidden',hiddenInfo:'Shown once the egg is opened or when you close with the X',tabMain:'Main',
lastPrize:'Last prize',noneYet:"You haven't won anything yet",rateInfo:(rate,eggs) => 'Approx. tier chance: ' + rate + ' · Worth ' + eggs + ' eggs',
eggPrize:'Egg prize (also given if you already own the item)',unknownTier:'Unknown tier',unknownInfo:"This item isn't in the wiki list",settings:'Settings',
language:'Language',showInGame:"Show tier inside Chick'n Winner",tiersToShow:'Tiers to show',history:'History',noRecords:'No records',clear:'Clear history',
records:'records',chance:'Chance',eggsUnit:'eggs'}};const defaultEmoji = () => ({on:true,preview:true,canvas:true,list:true });
const defaultCount = () => ({on:true,total:true });const defaultSound = () => ({on:true,rules:[],files:[],mapUrl:'',vol:100,adv:false,sec:{} });
const defaultSoft = () => ({on:true,radius:14,buttons:true,shadows:true,motion:true,scrollbars:true,own:true,fit:true,clip:true,clipAll:false });
const defaultRecolor = () => ({on:true,target:'auto',colors:{},match:{},adv:false });const defaultMiss = () => ({on:true });
const defaultGen = () => ({text:'',deco:'none' });const defaultTheme = () => ({on:true,colors:{},imgs:{},name:'' });const defaultEmote = () => ({
on:true,direct:false,menuKey:'|',secs:3,slots:[{key:'1',emoji:'🤑' },{key:'2',emoji:'💀' },{key:'3',emoji:'👍' },{key:'4',emoji:'🤡' },{key:'5',emoji:'👀' }]});
const defaultNames = () => ({on:true,silver:true,gold:true,shine:true,me:true,adv:false,rgb:{r:80,g:200,b:255 },rowSel:'.playerSlot',
nameSel:'.playerSlot--name, [class*="playerSlot--name"]',vipSel:'[class*="vip" i], img[src*="vip" i], img[src*="egg" i]',
meSel:'[class*="playerSlot--me"], [class*="is-me"]'});function loadSettings() {
const s = {lang:'en',corner:true,hideTier:true,saveEggs:true,histView:'items',autoShow:true,maxHistory:20,debug:false,
popupSelector:DEFAULT_POPUP_SELECTOR,tiers:{},histOpen:true,
menu:{open:true,x:20,y:120,collapsed:{},mods:{chw:false,soft:false,emoji:false,count:false,sound:false,recolor:false },pos:{} },
soft:defaultSoft(),emoji:defaultEmoji(),count:defaultCount(),sound:defaultSound(),recolor:defaultRecolor(),names:defaultNames(),miss:defaultMiss(),emote:defaultEmote(),theme:defaultTheme(),gen:defaultGen() };
for (let i = 1;i <= 7;i++) s.tiers[i] = true;try {let raw = localStorage.getItem(SETTINGS_KEY);let migrated = false;
if (!raw) {raw = localStorage.getItem(OLD_SETTINGS_KEY);migrated = true;}
const r = JSON.parse(raw);if (r && typeof r === 'object') {if (!migrated && (r.lang === 'es' || r.lang === 'en')) s.lang = r.lang;
if (typeof r.corner === 'boolean') s.corner = r.corner;if (typeof r.hideTier === 'boolean') s.hideTier = r.hideTier;
if (typeof r.saveEggs === 'boolean') s.saveEggs = r.saveEggs;if (r.histView === 'items' || r.histView === 'eggs') s.histView = r.histView;
if (typeof r.autoShow === 'boolean') s.autoShow = r.autoShow;if (typeof r.debug === 'boolean') s.debug = r.debug;
if (typeof r.maxHistory === 'number' && r.maxHistory >= 5 && r.maxHistory <= 100) s.maxHistory = Math.round(r.maxHistory);
if (typeof r.popupSelector === 'string' && r.popupSelector.trim()) s.popupSelector = r.popupSelector.trim();
if (typeof r.histOpen === 'boolean') s.histOpen = r.histOpen;if (r.emoji && typeof r.emoji === 'object') {['on','preview','canvas','list'].forEach((k) => {
if (typeof r.emoji[k] === 'boolean') s.emoji[k] = r.emoji[k];});}
if (r.sound && typeof r.sound === 'object') {if (typeof r.sound.on === 'boolean') s.sound.on = r.sound.on;
if (typeof r.sound.mapUrl === 'string') s.sound.mapUrl = r.sound.mapUrl.slice(0,300);if (typeof r.sound.adv === 'boolean') s.sound.adv = r.sound.adv;
if (r.sound.sec && typeof r.sound.sec === 'object') {['weapons','others','log','map'].forEach((k) => {if (typeof r.sound.sec[k] === 'boolean') s.sound.sec[k] = r.sound.sec[k];});}
if (typeof r.sound.vol === 'number' && r.sound.vol >= 0 && r.sound.vol <= 100) s.sound.vol = Math.round(r.sound.vol);if (Array.isArray(r.sound.files)) {
s.sound.files = r.sound.files.filter((f) => f && typeof f.id === 'string' && typeof f.name === 'string').slice(0,20);}
if (Array.isArray(r.sound.rules)) {s.sound.rules = r.sound.rules.filter((x) => x && typeof x.from === 'string' && typeof x.to === 'string'
&& (x.kind === 'game' || x.kind === 'file' || x.kind === 'mute')).slice(0,60).map((x) => ({id:String(x.id || x.from),from:x.from,kind:x.kind,to:x.to,sp:!!x.sp,
vol:(typeof x.vol === 'number' && x.vol >= 0 && x.vol <= 1) ? x.vol :1}));}}
if (r.count && typeof r.count === 'object') {['on','total'].forEach((k) => {if (typeof r.count[k] === 'boolean') s.count[k] = r.count[k];});}
if (r.recolor && typeof r.recolor === 'object') {const rc = r.recolor;if (typeof rc.on === 'boolean') s.recolor.on = rc.on;
if (typeof rc.adv === 'boolean') s.recolor.adv = rc.adv;if (typeof rc.target === 'string') s.recolor.target = rc.target.slice(0,20);
if (rc.colors && typeof rc.colors === 'object') {Object.keys(rc.colors).slice(0,20).forEach((k) => {const c = rc.colors[k];
if (c && /^#[0-9a-fA-F]{6}$/.test(c.hex)) s.recolor.colors[k] = {hex:c.hex,mode:c.mode === 'solid' ? 'solid' :'tint' };});}
if (rc.match && typeof rc.match === 'object') {
Object.keys(rc.match).slice(0,20).forEach((k) => {if (typeof rc.match[k] === 'string') s.recolor.match[k] = rc.match[k].slice(0,80);});}}
if (r.gen && typeof r.gen === 'object') {if (typeof r.gen.text === 'string') s.gen.text = r.gen.text.slice(0,40);
if (typeof r.gen.deco === 'string' && /^\w{1,10}$/.test(r.gen.deco)) s.gen.deco = r.gen.deco;}
if (r.theme && typeof r.theme === 'object') {const rt = r.theme;if (typeof rt.on === 'boolean') s.theme.on = rt.on;
if (typeof rt.name === 'string') s.theme.name = rt.name.slice(0,40);if (rt.colors && typeof rt.colors === 'object') {
Object.keys(rt.colors).slice(0,20).forEach((k) => {const v = rt.colors[k];
if (/^\w{1,12}$/.test(k) && typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) s.theme.colors[k] = v;});}
if (rt.imgs && typeof rt.imgs === 'object') {
Object.keys(rt.imgs).slice(0,20).forEach((k) => {if (/^\w{1,12}$/.test(k) && rt.imgs[k] === true) s.theme.imgs[k] = true;});}}
if (r.emote && typeof r.emote === 'object') {const re = r.emote;['on','direct'].forEach((k) => {if (typeof re[k] === 'boolean') s.emote[k] = re[k];});
if (typeof re.menuKey === 'string' && re.menuKey.length >= 1 && re.menuKey.length <= 12) s.emote.menuKey = re.menuKey;
if (typeof re.secs === 'number' && re.secs >= 1 && re.secs <= 10) s.emote.secs = Math.round(re.secs);if (Array.isArray(re.slots)) {
s.emote.slots = re.slots.filter((x) => x && typeof x.key === 'string' && typeof x.emoji === 'string').slice(0,9)
.map((x) => ({key:x.key.slice(0,12),emoji:x.emoji.slice(0,12) }));}}
if (r.miss && typeof r.miss === 'object') {['on'].forEach((k) => {if (typeof r.miss[k] === 'boolean') s.miss[k] = r.miss[k];});}
if (r.names && typeof r.names === 'object') {const rn = r.names;
['on','silver','gold','shine','me','adv'].forEach((k) => {if (typeof rn[k] === 'boolean') s.names[k] = rn[k];});if (rn.rgb && typeof rn.rgb === 'object') {
['r','g','b'].forEach((k) => {const v = rn.rgb[k];if (typeof v === 'number' && v >= 0 && v <= 255) s.names.rgb[k] = Math.round(v);});}
['rowSel','nameSel','vipSel','meSel'].forEach((k) => {if (typeof rn[k] === 'string' && rn[k].trim()) s.names[k] = rn[k].trim().slice(0,200);});}
if (r.soft && typeof r.soft === 'object') {['on','buttons','shadows','motion','scrollbars','own','fit','clip','clipAll'].forEach((k) => {
if (typeof r.soft[k] === 'boolean') s.soft[k] = r.soft[k];});
if (typeof r.soft.radius === 'number' && r.soft.radius >= 0 && r.soft.radius <= 28) s.soft.radius = Math.round(r.soft.radius);}
if (r.menu && typeof r.menu === 'object') {if (r.menu.pos && typeof r.menu.pos === 'object') s.menu.pos = r.menu.pos;
if (typeof r.menu.open === 'boolean') s.menu.open = r.menu.open;if (typeof r.menu.x === 'number') s.menu.x = r.menu.x;
if (typeof r.menu.y === 'number') s.menu.y = r.menu.y;if (r.menu.collapsed && typeof r.menu.collapsed === 'object') s.menu.collapsed = r.menu.collapsed;
if (r.menu.mods && typeof r.menu.mods === 'object') s.menu.mods = Object.assign(s.menu.mods,r.menu.mods);}
if (r.tiers) for (let i = 1;i <= 7;i++) if (typeof r.tiers[i] === 'boolean') s.tiers[i] = r.tiers[i];}} catch (e) {}
return s;}
let settings = loadSettings();function saveSettings() {try {localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));} catch (e) {}}
const t = (k) => I18N[settings.lang][k];const MODULES = [];function registerModule(m) {MODULES.push(m);}
const ITEM_LIST = ['Sandcastle Hat|1','Scary Balloon Hat|1','Glasses|1','Golden Egg Trophy|1','30/30 Hat|1',
'Train Conductor|2','Skull Hat|3','Blue & Yellow Toque|3','Orange Toxic Bandana|2','Gravy Hat|2',
'Beret|2','JWBerry 3D Glasses|3','Tactical Vest|4','Drenched Bros|1','Photobooth Crown|2',
'Bugs Hair|3','Star Bandana|2','Beehive Hat|1','Happy Bear Hat|1','Piano Hat|4',
'Bronze Skull Hat|4','BBEgg Hat|5','Wero Viking Hair|3','Silver Chicken Skull Hat|5','Android Hat|3',
'Surgical Mask Smile|4','Gold Skull Hat|6','Frisbee Damage Hat|4','Bronze Chicken Skull Hat|4',
'Silver Skull Hat|5','Gelatinous Cube Hat|4','Dollar Sign Glasses|4','Scavenger Hunt Hat|6',
'Slashy Camp Mask|5','The Cybercluck|5','Gold Chicken Skull Hat|6','Albino Book Hat|6',
'Pigtails Hair|2','Discord Dev Day Crown|6','Jason Mask|6','Mmm Donut Hat|6','Chef Hat|6','Definitely not Egg|6',
"Nate's Noodly Appendages Stamp|1",'Bacon Bacon Stamp|1','Tyrant Stamp|2','Trophy #1 Stamp|3',
'GoE Sigil - Squid Stamp|3','Mecha-Nate Suckerguy Stamp|3','Pixel Heart Stamp|5',
'Mecha-Nate Bottle Stamp|2','Polarized Moon Stamp|2','Mecha-Nate Squaree Stamp|4','Cut Diamond Stamp|1',
'Griffin Chin Stamp|5','RAWR Stamp|3','Pixel Deal With It Sunglasses Stamp|4','Hazmatt POG Stamp|4',
'Game Of The Year Stamp|3','Mecha-Nate Down Stamp|3','Ganbaru Okan Stamp|5','The Jaw Stamp|5',
'Mecha-Nate Moai Stamp|7','Biggest Mouth Stamp|5','No Trying Stamp|6','Mecha-Nate Up Stamp|6','Mecha-Nate Gurfield Stamp|6','Mecha-Nate Creep Stamp|7',
'Mecha-Eggk-47|2','Flame Eggk-47|7','Albino Eggk-47|7','BWD Fan-art Scrambler|3','Mecha-Scrambler|4','Green Snake Scrambler|6',
'Mecha-Free Ranger|3','Rainbow Free Ranger|2','lifeofnurse Free Ranger|5','Flame Free Ranger|7','Buck Rogers Free Ranger|7',
'Eggpire RPEGG|4','Buck Rogers RPEGG|7','Flame RPEGG|7','Car Whipper|2','Flame Whipper|7','Farm Crackshot|2','Wooden Grove Crackshot|5',
'Pencil Tri-Hard|3','Albino Snake Tri-Hard|7','Buck Rogers Tri-Hard|7',
'Mecha-Cluck 9mm|1','Steampunk Cluck 9mm|1','Raid Land Cluck 9mm|6','Buck Rogers Cluck 9mm|6',
'Apple Grenade|1','Nuke Zone Grenade|1','Country Singer Grenade|4','Red Shell Grenade|4','Buck Rogers Grenade|7',
'Eggflation Whisk|5','Mecha-Hammer|5','Medieval Key Melee|5','Buck Rogers Melee|7','Albino Snake Melee|7'];
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g,'');const ITEM_TIERS = {};ITEM_LIST.forEach((e) => {const i = e.lastIndexOf('|');
ITEM_TIERS[norm(e.slice(0,i))] = parseInt(e.slice(i + 1),10);});function lookupTier(name) {const key = norm(name);if (ITEM_TIERS[key]) return ITEM_TIERS[key];
if (key.length >= 6) {for (const k in ITEM_TIERS) {if (k.includes(key) || key.includes(k)) return ITEM_TIERS[k];}}
return null;}
function nameForItem(id) {try {const item = W.extern.catalog.findItemById(id);if (item) {const n = item.name || item.item_name || item.itemName || item.title;
if (n) return n;}} catch (e) {}
return 'Item #' + id;}
const log = (...a) => settings.debug && console.log('[CHW Tier]',...a);function getPopup() {
try {return document.querySelector(settings.popupSelector || DEFAULT_POPUP_SELECTOR);} catch (e) {return null;}}
function loadHistory() {try {const r = JSON.parse(localStorage.getItem(HISTORY_KEY));if (Array.isArray(r)) {r.forEach((e) => {e.pending = false;});return r;}
} catch (e) {}
return [];}
let history = loadHistory();function saveHistory() {let nItems = 0,nEggs = 0;const kept = [];for (let i = history.length - 1;i >= 0;i--) {const e = history[i];
if (e.kind === 'egg') {if (nEggs++ < settings.maxHistory) kept.push(e);}else {if (nItems++ < settings.maxHistory) kept.push(e);}}
history = kept.reverse();try {localStorage.setItem(HISTORY_KEY,JSON.stringify(history));} catch (e) {}}
const isHidden = (e) => !!(e && e.pending && settings.hideTier);function entryLabel(e) {if (isHidden(e)) return '???';
if (e.kind === 'egg' && typeof e.eggs === 'number') return e.eggs.toLocaleString() + ' ' + t('eggsUnit');return e.label;}
const style = document.createElement('style');
style.textContent = ` .cwt-win * { box-sizing:border-box; margin:0; padding:0; } .cwt-win { position:fixed; top:120px; right:20px; z-index:2147483646; width:290px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } .cwt-win .cwt-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } .cwt-win .cwt-title small { color:#666; font-size:10px; font-weight:600; } .cwt-win .cwt-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } .cwt-win .cwt-x:hover { color:#ff5f57; } .cwt-win .cwt-tabs { display:flex; background:#222; border-bottom:1px solid #111; } .cwt-win .cwt-tab { flex:1; padding:6px 0; text-align:center; font-size:10px; font-weight:700; letter-spacing:.8px; text-transform:uppercase; color:#666; background:transparent; border:none; border-bottom:2px solid transparent; cursor:pointer; } .cwt-win .cwt-tab.active { color:#fff; border-bottom-color:#4a9eff; } .cwt-win .cwt-tab:hover:not(.active) { color:#aaa; } .cwt-win .cwt-section { padding:4px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; display:flex; align-items:center; justify-content:space-between; } .cwt-win .cwt-section.click { cursor:pointer; } .cwt-win .cwt-section.click:hover { background:#2d2d2d; } .cwt-win .cwt-section .cwt-count { color:#555; font-weight:600; } .cwt-win .cwt-last { padding:12px 10px; text-align:center; } .cwt-win .cwt-last-empty { color:#555; font-size:11px; letter-spacing:1px; text-transform:uppercase; padding:6px 0; } .cwt-win .cwt-name { font-size:15px; font-weight:700; color:#fff; word-break:break-word; } .cwt-win .cwt-badge { display:inline-block; margin-top:8px; padding:3px 12px; border-radius:2px; font-size:12px; font-weight:800; letter-spacing:.8px; text-transform:uppercase; color:#111; } .cwt-win .cwt-info { margin-top:7px; font-size:10px; color:#888; } .cwt-win .cwt-hist { max-height:180px; overflow-y:auto; } .cwt-win .cwt-scroll { max-height:340px; overflow-y:auto; } .cwt-win .cwt-scroll::-webkit-scrollbar { width:3px; } .cwt-win .cwt-scroll::-webkit-scrollbar-thumb { background:#4a9eff; } .cwt-win .cwt-input { width:100%; margin-top:4px; background:#141414; color:#ddd; border:1px solid #444; padding:4px 6px; font-size:11px; border-radius:2px; user-select:text; outline:none; } .cwt-win .cwt-input:focus { border-color:#4a9eff; } .cwt-win .cwt-hist::-webkit-scrollbar { width:3px; } .cwt-win .cwt-hist::-webkit-scrollbar-thumb { background:#4a9eff; } .cwt-win .cwt-row { display:flex; align-items:center; justify-content:space-between; gap:6px; padding:4px 10px; border-bottom:1px solid #1e1e1e; font-size:11px; } .cwt-win .cwt-hist .cwt-row:nth-child(even) { background:#1e1e1e; } .cwt-win .cwt-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .cwt-win .cwt-row-tier { font-size:10px; font-weight:800; white-space:nowrap; } .cwt-win .cwt-footer { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } .cwt-win .cwt-btn { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; text-transform:uppercase; } .cwt-win .cwt-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } .cwt-win .cwt-btn.active { background:#4a9eff; color:#fff; border-color:#4a9eff; } .cwt-win .cwt-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } .cwt-win .cwt-label { font-size:11px; color:#bbb; } .cwt-win .cwt-cfg-row { cursor:default; } .cwt-win .cwt-btns { display:flex; gap:4px; } .cwt-win .cwt-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; } .cwt-win .cwt-check.on { background:#4a9eff; border-color:#4a9eff; } .cwt-win .cwt-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } .cwt-win .cwt-chips { display:flex; gap:4px; padding:4px 10px 8px; } .cwt-win .cwt-chips.disabled { opacity:.35; pointer-events:none; } .cwt-win .cwt-chip { flex:1; text-align:center; padding:4px 0; font-size:11px; font-weight:800; border:1px solid #444; border-radius:2px; cursor:pointer; color:#555; background:#1b1b1b; } .cwt-win .cwt-chip.on { color:#111; } .cwt-win .cwt-chips-label { padding:4px 10px 0; font-size:10px; color:#777; text-transform:uppercase; letter-spacing:.5px; } #cwt-corner { position:fixed; left:16px; bottom:16px; z-index:2147483645; font-family:'Segoe UI',Arial,sans-serif; pointer-events:none; padding:8px 14px; background:rgba(20,20,20,.88); border:1px solid #333; border-left:4px solid #4a9eff; box-shadow:0 4px 16px rgba(0,0,0,.6); display:none; max-width:320px; } #cwt-corner .cwt-c-name { font-size:12px; font-weight:600; color:#ddd; word-break:break-word; } #cwt-corner .cwt-c-tier { font-size:18px; font-weight:800; letter-spacing:.6px; text-transform:uppercase; margin-top:2px; } #cwt-corner .cwt-c-q { font-size:40px; font-weight:900; color:#fff; line-height:1; text-align:center; padding:0 8px; } #cwt-corner .cwt-c-rate { font-size:12px; font-weight:600; color:#bbb; margin-top:2px; } `;
(document.head || document.documentElement).appendChild(style);let win = null,body = null;
let currentEntry = null;
function setVisible(v) {
  if (v) { settings.menu.open = true; saveSettings(); setMenuDisplay(); }
  WINS.chw.set(v);
}
const el = (tag,cls,text) => {const e = document.createElement(tag);if (cls) e.className = cls;if (text !== undefined) e.textContent = text;return e;};
function sectionHeader(label,openKey,countText) {const h = el('div','cwt-section');const left = el('span','',(settings[openKey] ? '▾ ' :'▸ ') + label);
h.appendChild(left);if (countText) h.appendChild(el('span','cwt-count',countText));h.classList.add('click');
h.onclick = () => {settings[openKey] = !settings[openKey];saveSettings();renderAll();};return h;}
function tierBadge(tier) {const b = el('div','cwt-badge','Tier ' + tier + ' · ' + TIERS[tier].name);b.style.background = TIERS[tier].color;return b;}
function cwtShell() {
  const d = el('div','cwt-win');
  d.style.cssText = 'position:static;width:auto;box-shadow:none;border:none;background:transparent;display:block';
  return d;
}
function buildWindow() { if (win) return; win = cwtShell(); body = el('div'); win.appendChild(body); renderAll(); }
function fillLast(box,last) {box.innerHTML = '';if (!last) {box.appendChild(el('div','cwt-last-empty',t('noneYet')));return;}
box.appendChild(el('div','cwt-name',(isHidden(last) ? '🎁 ' :(last.kind === 'egg' ? '🥚 ' :'🎩 ')) + entryLabel(last)));if (isHidden(last)) {
const b = el('div','cwt-badge',t('hiddenTier'));b.style.background = '#555';b.style.color = '#ddd';box.appendChild(b);
box.appendChild(el('div','cwt-info',t('hiddenInfo')));return;}
if (last.tier) {const tr = TIERS[last.tier];box.appendChild(tierBadge(last.tier));
box.appendChild(el('div','cwt-info',t('rateInfo')(tr.rate,tr.eggs.toLocaleString())));} else {const b = el('div','cwt-badge',t('unknownTier'));
b.style.background = '#555';b.style.color = '#ddd';box.appendChild(b);box.appendChild(el('div','cwt-info',t('unknownInfo')));}
if (last.kind === 'egg') box.appendChild(el('div','cwt-info',t('eggPrize')));}
function renderSettings() {const wrap = el('div','cwt-scroll');const langRow = el('div','cwt-row cwt-cfg-row');
langRow.appendChild(el('span','cwt-label',t('language')));const btns = el('div','cwt-btns');[['es','ES'],['en','EN']].forEach(([code,txt]) => {
const b = el('button','cwt-btn' + (settings.lang === code ? ' active' :''),txt);b.onclick = () => {settings.lang = code;saveSettings();
renderAll();renderCorner();renderModules();renderMenu();exRender();};btns.appendChild(b);});langRow.appendChild(btns);wrap.appendChild(langRow);
const cornerRow = el('div','cwt-row cwt-cfg-row');cornerRow.style.cursor = 'pointer';cornerRow.appendChild(el('span','cwt-label',t('showInGame')));
cornerRow.appendChild(el('div','cwt-check' + (settings.corner ? ' on' :'')));
cornerRow.onclick = () => {settings.corner = !settings.corner;saveSettings();renderAll();};wrap.appendChild(cornerRow);
const hideRow = el('div','cwt-row cwt-cfg-row');hideRow.style.cursor = 'pointer';hideRow.appendChild(el('span','cwt-label',t('hideTier')));
hideRow.appendChild(el('div','cwt-check' + (settings.hideTier ? ' on' :'')));hideRow.onclick = () => {settings.hideTier = !settings.hideTier;saveSettings();
if (!settings.hideTier) revealAll();renderAll();renderCorner();};wrap.appendChild(hideRow);const eggRow = el('div','cwt-row cwt-cfg-row');
eggRow.style.cursor = 'pointer';eggRow.appendChild(el('span','cwt-label',t('saveEggs')));
eggRow.appendChild(el('div','cwt-check' + (settings.saveEggs ? ' on' :'')));
eggRow.onclick = () => {settings.saveEggs = !settings.saveEggs;saveSettings();renderAll();};wrap.appendChild(eggRow);
const autoRow = el('div','cwt-row cwt-cfg-row');autoRow.style.cursor = 'pointer';autoRow.appendChild(el('span','cwt-label',t('autoShow')));
autoRow.appendChild(el('div','cwt-check' + (settings.autoShow ? ' on' :'')));
autoRow.onclick = () => {settings.autoShow = !settings.autoShow;saveSettings();renderAll();};wrap.appendChild(autoRow);
const maxRow = el('div','cwt-row cwt-cfg-row');maxRow.appendChild(el('span','cwt-label',t('maxHistory')));const stepper = el('div','cwt-btns');
const minus = el('button','cwt-btn','−');const val = el('span','cwt-label',String(settings.maxHistory));
val.style.minWidth = '24px';val.style.textAlign = 'center';val.style.alignSelf = 'center';const plus = el('button','cwt-btn','+');const stepMax = (d) => {
settings.maxHistory = Math.max(5,Math.min(100,settings.maxHistory + d));saveSettings();saveHistory();renderAll();};minus.onclick = () => stepMax(-5);
plus.onclick = () => stepMax(5);stepper.appendChild(minus);stepper.appendChild(val);stepper.appendChild(plus);maxRow.appendChild(stepper);
wrap.appendChild(maxRow);wrap.appendChild(el('div','cwt-chips-label',t('tiersToShow')));
const chips = el('div','cwt-chips' + (settings.corner ? '' :' disabled'));for (let i = 1;i <= 7;i++) {const on = settings.tiers[i];
const c = el('div','cwt-chip' + (on ? ' on' :''),String(i));c.title = 'Tier ' + i + ' · ' + TIERS[i].name + ' (' + TIERS[i].rate + ')';
if (on) {c.style.background = TIERS[i].color;c.style.borderColor = TIERS[i].color;}
c.onclick = () => {settings.tiers[i] = !settings.tiers[i];saveSettings();renderAll();};chips.appendChild(c);}
wrap.appendChild(chips);wrap.appendChild(el('div','cwt-section',t('secAdvanced')));const dbgRow = el('div','cwt-row cwt-cfg-row');
dbgRow.style.cursor = 'pointer';dbgRow.appendChild(el('span','cwt-label',t('debug')));dbgRow.appendChild(el('div','cwt-check' + (settings.debug ? ' on' :'')));
dbgRow.onclick = () => {settings.debug = !settings.debug;saveSettings();renderAll();};wrap.appendChild(dbgRow);const selBox = el('div');
selBox.style.padding = '6px 10px';selBox.appendChild(el('div','cwt-label',t('popupSel')));const input = el('input','cwt-input');input.type = 'text';
input.value = settings.popupSelector;input.spellcheck = false;input.onchange = () => {const v = input.value.trim() || DEFAULT_POPUP_SELECTOR;
try {document.querySelector(v);} catch (err) {input.style.borderColor = '#ff4040';return;}
input.style.borderColor = '';settings.popupSelector = v;saveSettings();};selBox.appendChild(input);const selFoot = el('div');
selFoot.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:4px;gap:6px';
selFoot.appendChild(el('span','cwt-hint',t('selHint')));const resetSel = el('button','cwt-btn',t('resetSel'));
resetSel.onclick = () => {settings.popupSelector = DEFAULT_POPUP_SELECTOR;saveSettings();renderAll();};selFoot.appendChild(resetSel);
selBox.appendChild(selFoot);wrap.appendChild(selBox);const resetBox = el('div','cwt-footer');const resetAll = el('button','cwt-btn',t('resetAll'));
resetAll.onclick = () => {
try {localStorage.removeItem(SETTINGS_KEY);localStorage.removeItem(OLD_SETTINGS_KEY);} catch (err) {}
const acc = settings.menu.mods.acc;settings = loadSettings();settings.menu.mods.acc = acc;saveSettings();saveHistory();
renderAll();renderCorner();applyMenuPos();setMenuDisplay();renderMenu();applySoft();renderModules();startEmoji();rebuildSoundRules();applyTheme();exRender();};resetBox.appendChild(resetAll);
wrap.appendChild(resetBox);return wrap;}
function renderHistory() {const wrap = el('div');const isEggView = settings.histView === 'eggs';
const shown = history.filter((e) => (e.kind === 'egg') === isEggView);const sw = el('div','cwt-btns');sw.style.padding = '5px 10px';
[['items',t('items')],['eggs',t('eggs')]].forEach(([id,label]) => {const n = history.filter((e) => (e.kind === 'egg') === (id === 'eggs')).length;
const b = el('button','cwt-btn' + (settings.histView === id ? ' active' :''),label + ' (' + n + ')');b.style.flex = '1';
b.onclick = () => {settings.histView = id;saveSettings();renderAll();};sw.appendChild(b);});wrap.appendChild(sw);const list = el('div','cwt-hist');
if (!shown.length) {const e = el('div','cwt-row',t('noRecords'));e.style.color = '#555';list.appendChild(e);} else {shown.slice().reverse().forEach((h) => {
const row = el('div','cwt-row');row.appendChild(el('span','cwt-row-name',entryLabel(h)));const tr = el('span','cwt-row-tier');if (isHidden(h)) {
tr.textContent = '…';tr.style.color = '#777';} else if (h.tier) {tr.textContent = 'T' + h.tier + ' ' + TIERS[h.tier].name;tr.style.color = TIERS[h.tier].color;
} else {tr.textContent = '?';tr.style.color = '#777';}
row.appendChild(tr);list.appendChild(row);});}
wrap.appendChild(list);const foot = el('div','cwt-footer');const clear = el('button','cwt-btn',t('clear'));
clear.onclick = () => {history = history.filter((e) => (e.kind === 'egg') !== isEggView);saveHistory();renderAll();};foot.appendChild(clear);
foot.appendChild(el('span','cwt-hint',shown.length + ' ' + t('records')));wrap.appendChild(foot);return wrap;}
function renderAll() {
  if (!win) return;
  body.innerHTML = '';
  body.appendChild(el('div','cwt-section',t('lastPrize')));
  const lastBox = el('div','cwt-last');
  fillLast(lastBox,currentEntry || (history.length ? history[history.length - 1] : null));
  body.appendChild(lastBox);
  body.appendChild(sectionHeader(t('history'),'histOpen',String(history.length)));
  if (settings.histOpen) body.appendChild(renderHistory());
  if (exIsOpen('adv:chw')) exRenderKey('adv:chw');
}
let corner = null,cornerActive = false;function ensureCorner() {if (corner || !document.body) return;corner = el('div');corner.id = 'cwt-corner';
document.body.appendChild(corner);}
function renderCorner() {ensureCorner();if (!corner) return;corner.innerHTML = '';if (!currentEntry) return;if (isHidden(currentEntry)) {
corner.style.borderLeftColor = '#fff';corner.appendChild(el('div','cwt-c-q','?'));return;}
const tier = currentEntry.tier;corner.appendChild(el('div','cwt-c-name',entryLabel(currentEntry)));const tierEl = el('div','cwt-c-tier');
const rateEl = el('div','cwt-c-rate');if (tier) {const tr = TIERS[tier];tierEl.textContent = 'Tier ' + tier + ' · ' + tr.name;tierEl.style.color = tr.color;
corner.style.borderLeftColor = tr.color;rateEl.textContent = t('chance') + ': ' + tr.rate;} else {tierEl.textContent = t('unknownTier');
tierEl.style.color = '#888';corner.style.borderLeftColor = '#555';rateEl.textContent = t('chance') + ': ?';}
corner.appendChild(tierEl);corner.appendChild(rateEl);}
function cornerShouldShow() {if (!cornerActive || !settings.corner || !currentEntry) return false;if (isHidden(currentEntry)) return true;
return currentEntry.tier ? !!settings.tiers[currentEntry.tier] :true;}
setInterval(() => {if (!corner) return;if (!cornerShouldShow()) {corner.style.display = 'none';return;}
const popup = getPopup();if (popup) {const r = popup.getBoundingClientRect();
if (r.width === 0 || r.height === 0 || getComputedStyle(popup).display === 'none') {corner.style.display = 'none';return;}
corner.style.left = (r.left + 12) + 'px';corner.style.bottom = (window.innerHeight - r.bottom + 12) + 'px';} else {corner.style.left = '16px';
corner.style.bottom = '16px';}
corner.style.display = 'block';},100);function visibleEl(e) {if (!e) return false;const r = e.getBoundingClientRect();
if (r.width === 0 || r.height === 0) return false;const cs = getComputedStyle(e);return cs.display !== 'none' && cs.visibility !== 'hidden';}
function isPrizeRevealed(entry) {const popup = getPopup();if (!popup || !visibleEl(popup)) return false;
const wrap = popup.querySelector('#chickn-winner-wrapper') || popup;if (entry.kind === 'item') {const key = norm(entry.label);
const names = wrap.querySelectorAll('h4');for (const h of names) {if (visibleEl(h) && key && norm(h.textContent).includes(key)) return true;}
const icon = wrap.querySelector('.grid-item canvas.equip_icon');return !!(icon && visibleEl(icon));}
const digits = String(entry.eggs);const heads = wrap.querySelectorAll('h2, h3, h4, h5');for (const h of heads) {
if (visibleEl(h) && h.textContent.replace(/\D/g,'') === digits) return true;}
return ['eggOne','eggTwo','eggThree'].some((id) => {const x = document.getElementById(id);return !!(x && x.classList.contains('visibility-hidden'));});}
let pendingEntries = [];function commitEntry(entry) {if (entry.kind !== 'egg' || settings.saveEggs) {history.push(entry);saveHistory();}}
function revealAll() {let changed = false;pendingEntries.forEach((e) => {e.pending = false;commitEntry(e);changed = true;});pendingEntries = [];
if (currentEntry && currentEntry.pending) {currentEntry.pending = false;changed = true;}
if (changed) {renderAll();renderCorner();log('Tier revelado');}}
setInterval(() => {if (!currentEntry || !currentEntry.pending) return;if (isPrizeRevealed(currentEntry)) revealAll();},150);
document.addEventListener('click',(e) => {let x = null;
try {x = e.target && e.target.closest && e.target.closest((settings.popupSelector || DEFAULT_POPUP_SELECTOR) + ' .popup_close');} catch (err) {}
if (x) revealAll();},true);let lastSig = '';function addWin(entry) {entry.ts = Date.now();entry.pending = settings.hideTier;
if (entry.pending) pendingEntries.push(entry);else commitEntry(entry);currentEntry = entry;cornerActive = true;renderAll();renderCorner();
if (settings.autoShow) setVisible(true);log('Premio:',entry);}
setInterval(() => {const app = W.vueApp;if (!app || !app.chw || !app.chw.reward) return;const r = app.chw.reward;
const ids = Array.isArray(r.itemIds) ? r.itemIds.slice() :[];const eggs = typeof r.eggs === 'number' ? r.eggs :0;
if (!ids.length && !eggs) {lastSig = '';cornerActive = false;revealAll();return;}
const sig = eggs + '|' + ids.join(',');if (sig === lastSig) return;lastSig = sig;if (eggs) {
addWin({kind:'egg',eggs:eggs,label:eggs.toLocaleString() + ' eggs',tier:EGGS_TO_TIER[eggs] || null });}
ids.forEach((id) => {const name = nameForItem(id);addWin({kind:'item',label:name,tier:lookupTier(name) });});},200);const MENU_VERSION = '3.14.0';
let menuEl = null,menuBody = null,menuTitleEl = null,menuHintEl = null,menuLangBox = null;const menuStyle = document.createElement('style');
menuStyle.textContent = ` #smm * { box-sizing:border-box; } #smm { position:fixed; top:120px; left:20px; z-index:2147483647; width:380px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } #smm .smm-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } #smm .smm-ver { color:#555; font-size:9px; font-weight:600; margin-left:6px; } #smm .smm-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } #smm .smm-x:hover { color:#ff5f57; } #smm .smm-cat { display:flex; align-items:center; justify-content:space-between; cursor:pointer; padding:5px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; } #smm .smm-cat:hover { background:#2d2d2d; } #smm .smm-count { color:#555; font-weight:600; } #smm .smm-row { display:flex; align-items:center; justify-content:space-between; cursor:pointer; padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:12px; color:#ccc; } #smm .smm-row:hover { background:#222; color:#fff; } #smm .smm-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; display:flex; align-items:center; justify-content:center; flex-shrink:0; } #smm .smm-check.on { background:#4a9eff; border-color:#4a9eff; } #smm .smm-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } #smm .smm-foot { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } #smm .smm-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } #smm .smm-langs { display:flex; gap:4px; } #smm .smm-lang { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:2px 7px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; } #smm .smm-lang:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } #smm .smm-lang.active { background:#4a9eff; color:#fff; border-color:#4a9eff; } `;
(document.head || document.documentElement).appendChild(menuStyle);registerModule({id:'chw',category:{id:'chw',order:0,label:() => t('catChw') },
name:() => t('modChw'),isOpen:() => WINS.chw.isOpen(),toggle:() => WINS.chw.toggle()});function applyMenuPos() {if (!menuEl) return;const m = settings.menu;
const x = Math.max(0,Math.min(window.innerWidth - 60,m.x));const y = Math.max(0,Math.min(window.innerHeight - 30,m.y));menuEl.style.left = x + 'px';
menuEl.style.top = y + 'px';}
function setMenuDisplay() {if (menuEl) menuEl.style.display = settings.menu.open ? 'block' :'none';}
function setMenuOpen(v) {settings.menu.open = v;saveSettings();setMenuDisplay();if (!v && SX.closeMenu) exCloseAll();}
function renderMenu() {
  if (!menuBody) return;
  const st = menuBody.scrollTop;
  menuTitleEl.textContent = t('menuTitle'); menuHintEl.textContent = t('hotkey'); menuLangBox.innerHTML = '';
  ['en','es'].forEach((code) => {
    const b = el('button','smm-lang' + (settings.lang === code ? ' active' : ''),code.toUpperCase());
    b.onclick = () => { settings.lang = code; saveSettings(); renderAll(); renderCorner(); renderMenu(); renderModules(); exRender(); };
    menuLangBox.appendChild(b);
  });
  if (menuTabsEl) {
    menuTabsEl.innerHTML = '';
    [['mods',t('tabMods')],['set',t('tabSet')]].forEach(([id,label]) => {
      const b = el('div','smm-tab' + (MENU_TAB === id ? ' active' : ''),label); b.onclick = () => { MENU_TAB = id; renderMenu(); }; menuTabsEl.appendChild(b);
    });
  }
  menuBody.innerHTML = '';
  if (MENU_TAB === 'set') { renderMenuSettings(); menuBody.scrollTop = st; return; }
  MENU_LAYOUT.forEach((c) => {
    const mods = c.mods.map((id) => MODULES.find((m) => m.id === id)).filter(Boolean);
    const collapsed = !!settings.menu.collapsed[c.id];
    const head = el('div','smm-cat'); head.appendChild(el('span','',(collapsed ? '▸ ' : '▾ ') + c.label()));
    head.appendChild(el('span','smm-count',String(mods.length)));
    head.onclick = () => { settings.menu.collapsed[c.id] = !collapsed; saveSettings(); renderMenu(); };
    menuBody.appendChild(head); if (collapsed) return;
    mods.forEach((m) => {
      const standalone = SX.mode === 'windows' || !!EXTRA_MODS[m.id] || m.id === 'theme';   // se abre en su propia ventana
      const expanded = !standalone && settings.menu.mods.acc === m.id;
      const on = standalone ? m.isOpen() : expanded;
      const row = el('div','smm-row' + (on ? ' sel' : ''));
      row.appendChild(el('span','',m.name()));
      row.appendChild(el('span','smm-chev',standalone ? (on ? '●' : '↗') : (expanded ? '▾' : '▸')));
      row.onclick = () => m.toggle();
      menuBody.appendChild(row);
      if (expanded && WINS[m.id]) { const box = el('div','smm-box'); menuBody.appendChild(box); WINS[m.id].mount(box); }
    });
  });
  menuBody.scrollTop = st;
}
function buildMenu() {if (menuEl || !document.body) return;menuEl = el('div','smm-win');menuEl.id = 'smm';const title = el('div','smm-title');const left = el('span');
menuTitleEl = el('span');left.appendChild(menuTitleEl);left.appendChild(el('span','smm-ver','v' + MENU_VERSION));const x = el('button','smm-x','✕');
x.onmousedown = (e) => e.stopPropagation();x.onclick = () => setMenuOpen(false);title.appendChild(left);title.appendChild(x);menuEl.appendChild(title);
menuTabsEl = el('div','smm-tabs');menuEl.appendChild(menuTabsEl);menuBody = el('div','smm-body');menuEl.appendChild(menuBody);const foot = el('div','smm-foot');menuHintEl = el('span','smm-hint');menuLangBox = el('div','smm-langs');
foot.appendChild(menuHintEl);foot.appendChild(menuLangBox);menuEl.appendChild(foot);document.body.appendChild(menuEl);applyMenuPos();setMenuDisplay();
let drag = null;title.addEventListener('mousedown',(e) => {const r = menuEl.getBoundingClientRect();drag = {dx:e.clientX - r.left,dy:e.clientY - r.top };
e.preventDefault();});document.addEventListener('mousemove',(e) => {if (!drag) return;settings.menu.x = e.clientX - drag.dx;
settings.menu.y = e.clientY - drag.dy;applyMenuPos();});document.addEventListener('mouseup',() => {if (drag) {drag = null;saveSettings();}});renderMenu();}
document.addEventListener('keydown',(e) => {if (!e.key || e.key.toLowerCase() !== 'h') return;if (e.ctrlKey || e.altKey || e.metaKey) return;
const tg = e.target;if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;setMenuOpen(!settings.menu.open);});
const winStyle = document.createElement('style');
winStyle.textContent = ` .smm-win * { box-sizing:border-box; margin:0; padding:0; } .smm-win { position:fixed; top:140px; left:260px; z-index:2147483646; width:300px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } .smm-win .sw-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } .smm-win .sw-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } .smm-win .sw-x:hover { color:#ff5f57; } .smm-win .sw-row { display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer; padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:11px; color:#bbb; } .smm-win .sw-row:hover { background:#222; } .smm-win .sw-row.static { cursor:default; } .smm-win .sw-row.static:hover { background:transparent; } .smm-win .sw-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; display:flex; align-items:center; justify-content:center; flex-shrink:0; } .smm-win .sw-check.on { background:#4a9eff; border-color:#4a9eff; } .smm-win .sw-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } .smm-win .sw-range { padding:6px 12px 10px; border-bottom:1px solid #1e1e1e; } .smm-win .sw-range-head { display:flex; justify-content:space-between; font-size:11px; color:#bbb; margin-bottom:5px; } .smm-win .sw-range-head b { color:#fff; } .smm-win input[type=range] { width:100%; accent-color:#4a9eff; cursor:pointer; } .smm-win .sw-foot { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } .smm-win .sw-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } .smm-win .sw-btn { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; text-transform:uppercase; } .smm-win .sw-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } `;
(document.head || document.documentElement).appendChild(winStyle);/* ====== Núcleo de ventanas: menú principal + ventanas (modo desplegable o una ventana por opción) ====== */
const ADV_MODS = {chw:1,soft:1,emoji:1,recolor:1,names:1,miss:1,emote:1,gen:1};   // tienen apartado «Avanzado»
const EXTRA_MODS = {sound:1,stamp:1};                                                  // siempre en su propia ventana (igual que Custom theme)
const ADV_W = {emote:480,gen:430,sound:420};
const WINS = {};
const EXW = {};
let MENU_TAB = 'mods', menuTabsEl = null;
const SXK = 'smmSetX_v1';
const SX = (function () {
  const d = {mode:'menu',closeOthers:true,closeMenu:true};
  try {
    const r = JSON.parse(localStorage.getItem(SXK));
    if (r && typeof r === 'object') {
      if (r.mode === 'menu' || r.mode === 'windows') d.mode = r.mode;
      if (typeof r.closeOthers === 'boolean') d.closeOthers = r.closeOthers;
      if (typeof r.closeMenu === 'boolean') d.closeMenu = r.closeMenu;
    }
  } catch (e) {}
  return d;
})();
const sxSave = () => { try { localStorage.setItem(SXK,JSON.stringify(SX)); } catch (e) {} };
const MENU_LAYOUT = [
  {id:'ui',label:() => t('catUi'),mods:['soft','theme','chw']},
  {id:'names',label:() => t('catNames'),mods:['emoji','emote','gen','names']},
  {id:'inv',label:() => t('catInv'),mods:['count','miss','stamp']},
  {id:'other',label:() => t('catOther'),mods:['sound','recolor']}];
const coreStyle = document.createElement('style');
coreStyle.textContent = ` #smm .smm-body { max-height:calc(100vh - 200px); overflow-y:auto; } #smm .smm-row.sel { background:#222; color:#fff; } #smm .smm-chev { color:#888; font-size:11px; } #smm .smm-box { border-left:3px solid #4a9eff; background:#181818; } #smm .smm-tabs { display:flex; background:#222; border-bottom:1px solid #111; } #smm .smm-tab { flex:1; padding:6px 0; text-align:center; font-size:10px; font-weight:700; letter-spacing:.8px; text-transform:uppercase; color:#666; cursor:pointer; border-bottom:2px solid transparent; } #smm .smm-tab:hover { color:#aaa; } #smm .smm-tab.active { color:#fff; border-bottom-color:#4a9eff; } .smm-pop .sw-scroll { max-height:none; overflow:visible; } `;
(document.head || document.documentElement).appendChild(coreStyle);
const exIsOpen = (key) => !!(EXW[key] && EXW[key].open);
const exPosKey = (key) => (SX.closeOthers ? 'extra' : key);
function exEnsure(key) {
  const rec = EXW[key] || (EXW[key] = {open:false});
  if (rec.el) return rec;
  if (!document.body) return null;
  const w = el('div','smm-win smm-pop'); w.dataset.key = key;
  const title = el('div','sw-title'); rec.title = el('span');
  const x = el('button','sw-x','✕'); x.onmousedown = (e) => e.stopPropagation(); x.onclick = () => exClose(key);
  title.appendChild(rec.title); title.appendChild(x);
  rec.body = el('div'); rec.body.style.cssText = 'max-height:calc(100vh - 90px);overflow-y:auto';
  w.appendChild(title); w.appendChild(rec.body); document.body.appendChild(w); rec.el = w;
  let drag = null;
  title.addEventListener('mousedown',(e) => { const r = w.getBoundingClientRect(); drag = {dx:e.clientX - r.left,dy:e.clientY - r.top}; e.preventDefault(); });
  document.addEventListener('mousemove',(e) => { if (!drag) return; settings.menu.pos[exPosKey(key)] = {x:e.clientX - drag.dx,y:e.clientY - drag.dy}; exPlace(key); });
  document.addEventListener('mouseup',() => { if (drag) { drag = null; saveSettings(); } });
  return rec;
}
function exPlace(key) {
  const rec = EXW[key]; if (!rec || !rec.el) return;
  const p = settings.menu.pos[exPosKey(key)], w = rec.el;
  if (p && typeof p.x === 'number' && typeof p.y === 'number') {
    w.style.left = Math.max(0,Math.min(window.innerWidth - 60,p.x)) + 'px'; w.style.top = Math.max(0,Math.min(window.innerHeight - 30,p.y)) + 'px';
  } else {
    const m = menuEl ? menuEl.getBoundingClientRect() : null;
    const n = SX.closeOthers ? 0 : Math.max(0,Object.keys(EXW).filter((k) => k !== key && EXW[k].open).length);
    w.style.left = Math.max(0,Math.min(window.innerWidth - w.offsetWidth - 8,(m ? m.right + 10 : 260) + n * 26)) + 'px';
    w.style.top = Math.max(0,(m ? m.top : 140) + n * 26) + 'px';
  }
}
function exCloseAll(except) {
  Object.keys(EXW).forEach((k) => { if (k !== except && EXW[k].open) { EXW[k].open = false; if (EXW[k].el) EXW[k].el.style.display = 'none'; } });
  try { if (themeWin.isOpen()) themeWin.set(false); } catch (e) {}
}
const exCloseGeneric = () => exCloseAll();
function exOpen(key,titleFn,builder,width) {
  if (SX.closeOthers) exCloseAll(key);
  const rec = exEnsure(key); if (!rec) return;
  rec.open = true; rec.titleFn = titleFn; rec.builder = builder;
  rec.el.style.width = (width || 360) + 'px'; rec.el.style.display = 'block';
  exPlace(key); exRenderKey(key); renderMenu();
}
function exRenderKey(key) {
  const rec = EXW[key]; if (!rec || !rec.open || !rec.body) return;
  rec.title.textContent = rec.titleFn();
  const st = rec.body.scrollTop; rec.body.innerHTML = ''; rec.builder(rec.body); rec.body.scrollTop = st;
}
function exRender() { Object.keys(EXW).forEach((k) => exRenderKey(k)); }
function exClose(key) { const rec = EXW[key]; if (rec) { rec.open = false; if (rec.el) rec.el.style.display = 'none'; } renderMenu(); }
function createModuleWindow(id,titleKey,buildBody) {
  const isExtra = !!EXTRA_MODS[id], hasAdv = !!ADV_MODS[id], advKey = 'adv:' + id, modKey = 'mod:' + id;
  const api = {
    box:null,advInline:false,
    isOpen: () => (isExtra ? exIsOpen(id) : (SX.mode === 'windows' ? exIsOpen(modKey) : (settings.menu.mods.acc === id || exIsOpen(advKey)))),
    mount(box) { api.box = box; api.renderInline(); },
    renderInline() {
      const b = api.box; if (!b || !b.isConnected) return;
      b.innerHTML = ''; buildBody(b,false);
      if (hasAdv) {
        const r = el('div','sw-row'); r.appendChild(el('span','',(exIsOpen(advKey) ? '▾ ' : '▸ ') + t('advBtn') + ' ↗'));
        r.onclick = () => api.openAdv(); b.appendChild(r);
      }
    },
    fillWindow(bd) {
      buildBody(bd,false);
      if (hasAdv) {
        const r = el('div','sw-row'); r.appendChild(el('span','',(api.advInline ? '▾ ' : '▸ ') + t('advBtn')));
        r.onclick = () => { api.advInline = !api.advInline; exRenderKey(modKey); }; bd.appendChild(r);
        if (api.advInline) { const sub = el('div'); buildBody(sub,true); bd.appendChild(sub); }
      }
    },
    openAdv() {
      if (exIsOpen(advKey)) { exClose(advKey); return; }
      exOpen(advKey,() => t(titleKey) + ' · ' + t('advBtn'),(bd) => buildBody(bd,true),ADV_W[id]);
    },
    render() {
      if (isExtra) { exRenderKey(id); return; }
      api.renderInline(); exRenderKey(advKey); exRenderKey(modKey);
    },
    sync() {},
    set(v) {
      if (isExtra) { if (v) exOpen(id,() => t(titleKey),(bd) => buildBody(bd,false),ADV_W[id]); else exClose(id); return; }
      if (SX.mode === 'windows') {
        if (v) exOpen(modKey,() => t(titleKey),(bd) => api.fillWindow(bd),ADV_W[id] || 390); else exClose(modKey);
        return;
      }
      if (v) settings.menu.mods.acc = id; else if (settings.menu.mods.acc === id) settings.menu.mods.acc = '';
      saveSettings(); renderMenu();
    },
    toggle() { api.set(!(isExtra ? exIsOpen(id) : (SX.mode === 'windows' ? exIsOpen(modKey) : settings.menu.mods.acc === id))); }
  };
  WINS[id] = api; return api;
}
function renderMenuSettings() {
  const row = (label,right) => { const r = el('div','sw-row static'); r.appendChild(el('span','',label)); r.appendChild(right); return r; };
  const toggle = (label,key) => {
    const r = el('div','sw-row'); r.appendChild(el('span','',label)); r.appendChild(el('div','sw-check' + (SX[key] ? ' on' : '')));
    r.onclick = () => { SX[key] = !SX[key]; sxSave(); renderMenu(); }; return r;
  };
  menuBody.appendChild(el('div','sw-sec',t('setWin')));
  const mb = el('div','sw-btns'); mb.style.margin = '0';
  [['menu',t('setModeMenu')],['windows',t('setModeWin')]].forEach(([k,label]) => {
    const b = el('button','sw-btn' + (SX.mode === k ? ' on' : ''),label);
    b.onclick = () => {
      if (SX.mode === k) return;
      exCloseAll(); settings.menu.mods.acc = ''; SX.mode = k; sxSave(); saveSettings(); renderMenu();
    };
    mb.appendChild(b);
  });
  const mr = el('div','sw-box'); mr.appendChild(mb); menuBody.appendChild(mr);
  menuBody.appendChild(toggle(t('setCloseOthers'),'closeOthers'));
  menuBody.appendChild(toggle(t('setCloseMenu'),'closeMenu'));
  menuBody.appendChild(el('div','sw-sec',t('setLang')));
  const lb = el('div','sw-btns'); lb.style.margin = '0';
  [['es','Español'],['en','English']].forEach(([code,label]) => {
    const b = el('button','sw-btn' + (settings.lang === code ? ' on' : ''),label);
    b.onclick = () => { settings.lang = code; saveSettings(); renderAll(); renderCorner(); renderMenu(); renderModules(); exRender(); };
    lb.appendChild(b);
  });
  const lr = el('div','sw-box'); lr.appendChild(lb); menuBody.appendChild(lr);
}
Object.assign(I18N.es,{gnCheck:'Comprobar con el campo',gnLearning:(a,b) => 'Comprobando… ' + a + '/' + b,gnUnknown:'Sin comprobar: pulsa «Comprobar con el campo»',gnForget:'Olvidar comprobaciones',gnKnown:'caracteres comprobados',catNames:'Nombre / emojis',catOther:'Otro',tabMods:'Módulos',tabSet:'Ajustes',setWin:'Ventanas',
  setModeMenu:'Menú desplegable',setModeWin:'Una ventana por opción',setCloseOthers:'Cerrar las ventanas al abrir una nueva',
  setCloseMenu:'Cerrar las ventanas al cerrar el menú',setLang:'Idioma',advBtn:'Avanzado',softClipAll:'Recorte agresivo de todas las cajas redondeadas (puede cortar menús)',
  sndGrenades:'Granadas',sndNoGrenade:'Aún no se detectó ningún sonido de granada: lanza una (o mira «Registro de sonidos») y vuelve a abrir esta ventana.',
  sndGrpGrenade:'Sonidos de granada',sndOthers:'Otros',sndSearch:'Buscar un sonido del juego…',
  sndOthersHint:'No hay sonidos para mostrar (el mapa de sonidos aún no cargó o la búsqueda no encontró nada).',sndGo:'Ir a este sonido en la lista',
  sndSpatialNote:'Granadas, Melee y «Otros» también se cambian cuando suenan con efecto de posición (otros jugadores).',
  gnOnly:'Mostrar solo estilos que el campo del juego acepta',gnBad:'El campo del juego borra algún carácter de este estilo',
  gnOkF:'El campo del juego lo acepta',gnHiddenN:(n) => n + ' estilo(s) oculto(s) porque el campo los borra.',
  gnEncNote:'Según tus pruebas el juego ya no decodifica &#…; en nombres ni en el chat: déjalo apagado salvo que la prueba lo confirme.'});
Object.assign(I18N.en,{gnCheck:'Check with the field',gnLearning:(a,b) => 'Checking… ' + a + '/' + b,gnUnknown:'Not checked: press “Check with the field”',gnForget:'Forget checks',gnKnown:'checked characters',catNames:'Names / emojis',catOther:'Other',tabMods:'Modules',tabSet:'Settings',setWin:'Windows',
  setModeMenu:'Dropdown menu',setModeWin:'One window per option',setCloseOthers:'Close other windows when opening a new one',
  setCloseMenu:'Close the windows when the menu closes',setLang:'Language',advBtn:'Advanced',softClipAll:'Aggressive clipping of all rounded boxes (may cut menus)',
  sndGrenades:'Grenades',sndNoGrenade:'No grenade sound detected yet: throw one (or check “Sound log”) and reopen this window.',
  sndGrpGrenade:'Grenade sounds',sndOthers:'Others',sndSearch:'Search a game sound…',
  sndOthersHint:'No sounds to show (the sound map hasn’t loaded yet or nothing matched).',sndGo:'Jump to this sound in the list',
  sndSpatialNote:'Grenades, Melee and “Others” are also changed when they play with a position effect (other players).',
  gnOnly:'Show only styles the game field accepts',gnBad:'The game field deletes some character of this style',
  gnOkF:'The game field accepts it',gnHiddenN:(n) => n + ' style(s) hidden because the field deletes them.',
  gnEncNote:'According to your tests the game no longer decodes &#…; in names or chat: leave it off unless the test confirms it.'});
WINS.chw = createModuleWindow('chw','modChw',(b,A) => {
  if (A) { const sh = cwtShell(); sh.appendChild(renderSettings()); b.appendChild(sh); return; }
  buildWindow(); renderAll(); b.appendChild(win);
});

function diagBox(getText) {
  const box = el('div','sw-box'); const row = el('div','sw-btns'); row.style.marginTop = '0';
  const btn = el('button','sw-btn',t('diagBtn')); const cp = el('button','sw-btn',t('diagCopy'));
  const ta = el('textarea','sw-input'); ta.rows = 8; ta.readOnly = true; ta.style.cssText = 'display:none;margin-top:6px;resize:vertical';
  const fill = () => { let txt = ''; try { txt = getText(); } catch (e) { txt = 'error: ' + e; } ta.value = txt; ta.style.display = 'block'; return txt; };
  btn.onclick = () => { fill(); ta.focus(); ta.select(); };
  cp.onclick = async () => {
    const txt = fill(); let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { try { ta.focus(); ta.select(); ok = document.execCommand('copy'); } catch (e2) {} }
    if (ok) { cp.textContent = t('diagCopied'); setTimeout(() => { cp.textContent = t('diagCopy'); },1500); } else { ta.focus(); ta.select(); }
  };
  row.appendChild(btn); row.appendChild(cp); box.appendChild(row); box.appendChild(ta); return box;
}
function softDiagText() {const desc = (e,pseudo) => {const cs = getComputedStyle(e,pseudo || null);
const cls = (typeof e.className === 'string' && e.className.trim()) ? '.' + e.className.trim().replace(/\s+/g,'.') :'';
return e.tagName.toLowerCase() + (e.id ? '#' + e.id :'') + cls + ' | radius:' + cs.borderRadius + ' | overflow:' + cs.overflow
+ ' | border:' + cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor + ' | outline:' + cs.outlineWidth + ' ' + cs.outlineStyle
+ ' | shadow:' + cs.boxShadow.slice(0,90) + ' | bg:' + cs.backgroundColor + (cs.backgroundImage !== 'none' ? ' ' + cs.backgroundImage.slice(0,70) :'')
+ ' | clip:' + cs.clipPath;};const base = document.querySelector('#chickenNugget') || Array.from(document.querySelectorAll('.popup_window')).find(visibleEl);
if (!base) return '(abre primero la ventana que falla, por ejemplo Chick\'n Winner, y vuelve a pulsar)';
const out = ['--- ' + (base.id || base.className) + ' y sus padres ---'];let e = base,i = 0;
while (e && e !== document.body && i++ < 6) {out.push(desc(e));e = e.parentElement;}
out.push('--- hijos ---');Array.from(base.children).forEach((c) => out.push(desc(c)));const w = base.querySelector('#chickn-winner-wrapper');
if (w) Array.from(w.children).slice(0,4).forEach((c) => out.push('  ' + desc(c)));out.push('--- pseudo-elementos ---');
[base,base.parentElement].forEach((x) => {if (!x) return;['::before','::after'].forEach((ps) => {const cs = getComputedStyle(x,ps);
if (cs.content && cs.content !== 'none') out.push((x.id || x.className) + ' ' + ps + ' content:' + cs.content + ' radius:' + cs.borderRadius + ' pos:' + cs.position);
});});return out.join('\n');}
function softCss() {const o = settings.soft;if (!o.on) return '';const r = o.radius;const R = (k) => Math.round(r * k);let c = '';if (r > 0) {
c += ` .roundme_sm { border-radius:${R(0.55)}px !important; } .roundme_md { border-radius:${r}px !important; } .roundme_lg { border-radius:${R(1.4)}px !important; } .popup_window { border-radius:${R(1.2)}px !important; } .box_dark { border-radius:${r}px !important; } .ss_button { border-radius:${R(0.8)}px !important; } .grid-item { border-radius:${R(0.9)}px !important; } .popup_window input:not([type=checkbox]):not([type=radio]), .popup_window select, .popup_window textarea { border-radius:${R(0.6)}px !important; }`;
c += ` html body .media-tab-container.media-tab-container { border-radius:${R(0.9)}px ${R(0.9)}px 0 0 !important; } html body .play-panel-panels.play-panel-panels { border-radius:${r}px !important; } .option-box { border-radius:${R(0.7)}px !important; }`;
if (o.fit) {
c += ` .popup_window > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; } .popup_window > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; } .popup_window::before, .popup_window::after { border-radius:inherit !important; } .box_dark > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; } .box_dark > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; } #chickenNugget { border-radius:${r}px !important; overflow:hidden !important; } #chickenNugget > header, #chickenNugget > footer, #chickenNugget > section { max-width:100%; }`;
}
if (o.clip) {c += ` .popup_window { background-clip:padding-box !important; } .popup_window:not(:has(.option-box,.ss-dropdown-select,.media-tab-container,.player-challenges-container)) { overflow:hidden !important; }`;}
if (o.clipAll) {c += ` [class*="roundme_"]:not(:has(.option-box,.ss-dropdown-select,.tool-tip-text)) { overflow:hidden !important; }`;}}
if (o.shadows) {
c += ` .common-box-shadow { box-shadow:0 4px 14px rgba(0,0,0,.28) !important; } .popup_window { box-shadow:0 12px 40px rgba(0,0,0,.45) !important; } .box_dark { box-shadow:0 4px 18px rgba(0,0,0,.28) !important; } .grid-item { box-shadow:0 2px 8px rgba(0,0,0,.25) !important; } .popup_window .box_dark, #chickenNugget { box-shadow:none !important; }`;
}
if (o.buttons) {
c += ` .ss_button { transition:filter .15s ease, box-shadow .15s ease, background-color .15s ease; } .ss_button:hover { filter:brightness(1.1); } .ss_button:active { filter:brightness(.95); } [class*="bevel_"] { box-shadow:0 3px 8px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.2) !important; }`;
}
if (o.motion) {
c += ` .grid-item, .popup_close { transition:filter .15s ease, box-shadow .15s ease, opacity .15s ease; } .grid-item:hover, .popup_close:hover { filter:brightness(1.12); } .popup_window { animation:smm-fade .2s ease-out; } @keyframes smm-fade { from { opacity:0; } to { opacity:1; } }`;
}
if (o.scrollbars) {
c += ` *::-webkit-scrollbar { width:8px; height:8px; } *::-webkit-scrollbar-track { background:transparent; } *::-webkit-scrollbar-thumb { background:rgba(255,255,255,.28); border-radius:8px; } *::-webkit-scrollbar-thumb:hover { background:rgba(255,255,255,.45); }`;
}
if (o.own) {if (r > 0) {
c += ` #smm, #cwt-win, .smm-win { border-radius:${R(0.9)}px !important; } #cwt-corner { border-radius:${R(0.7)}px !important; } #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-badge, #cwt-win .cwt-input, #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-input, .smm-win .sw-emo { border-radius:${R(0.5)}px !important; } #cwt-win .cwt-check, #smm .smm-check, .smm-win .sw-check { border-radius:${R(0.35)}px !important; }`;
}
c += ` #smm, #cwt-win, .smm-win { box-shadow:0 10px 30px rgba(0,0,0,.5), 0 0 0 1px #333 !important; } #smm .smm-row, #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-tab, #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-row { transition:background-color .15s ease, color .15s ease, border-color .15s ease; }`;
}
return c;}
let softStyleEl = null;function applySoft() {if (!softStyleEl) {softStyleEl = document.createElement('style');softStyleEl.id = 'smm-soft-style';
(document.head || document.documentElement).appendChild(softStyleEl);}
softStyleEl.textContent = softCss();}
const softWin = createModuleWindow('soft','modSoft',(body,A) => {const o = settings.soft;const toggleRow = (label,key) => {const row = el('div','sw-row');
row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));
row.onclick = () => {o[key] = !o[key];saveSettings();applySoft();softWin.render();};return row;};if (A) {body.appendChild(toggleRow(t('softOwn'),'own'));body.appendChild(toggleRow(t('softFit'),'fit'));body.appendChild(toggleRow(t('softClip'),'clip'));body.appendChild(toggleRow(t('softClipAll'),'clipAll'));body.appendChild(diagBox(softDiagText));return;}body.appendChild(toggleRow(t('softOn'),'on'));
const range = el('div','sw-range');const head = el('div','sw-range-head');head.appendChild(el('span','',t('softRadius')));
const val = el('b','',o.radius + ' px');head.appendChild(val);const input = el('input');input.type = 'range';input.min = '0';input.max = '28';input.step = '1';
input.value = String(o.radius);input.oninput = () => {o.radius = parseInt(input.value,10);val.textContent = o.radius + ' px';applySoft();};
input.onchange = () => saveSettings();range.appendChild(head);range.appendChild(input);body.appendChild(range);
body.appendChild(toggleRow(t('softButtons'),'buttons'));body.appendChild(toggleRow(t('softShadows'),'shadows'));
body.appendChild(toggleRow(t('softMotion'),'motion'));body.appendChild(toggleRow(t('softScroll'),'scrollbars'));
const foot = el('div','sw-foot');foot.appendChild(el('span','sw-hint',t('softHint')));
const reset = el('button','sw-btn',t('softReset'));reset.onclick = () => {settings.soft = defaultSoft();saveSettings();applySoft();softWin.render();};
foot.appendChild(reset);body.appendChild(foot);});registerModule({id:'soft',category:{id:'ui',order:5,label:() => t('catUi') },name:() => t('modSoft'),
isOpen:() => softWin.isOpen(),toggle:() => softWin.toggle()});const emojiStyle = document.createElement('style');
emojiStyle.textContent = ` .smm-win .sw-sec { padding:4px 12px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; } .smm-win .sw-box { padding:8px 12px; border-bottom:1px solid #1e1e1e; } .smm-win .sw-input { width:100%; background:#141414; color:#ddd; border:1px solid #444; padding:5px 7px; font-size:13px; border-radius:2px; user-select:text; outline:none; } .smm-win .sw-input:focus { border-color:#4a9eff; } .smm-win .sw-emos { display:flex; flex-wrap:wrap; gap:3px; margin-top:6px; } .smm-win .sw-emo { width:28px; height:28px; font-size:16px; line-height:1; background:#222; border:1px solid #333; border-radius:2px; cursor:pointer; } .smm-win .sw-emo:hover { background:#2d2d2d; border-color:#4a9eff; } .smm-win .sw-out { margin-top:8px; padding:6px 7px; background:#141414; border:1px solid #333; border-radius:2px; font:11px/1.4 Consolas, monospace; color:#9fd0ff; word-break:break-all; user-select:text; min-height:26px; } .smm-win .sw-meta { display:flex; align-items:center; justify-content:space-between; margin-top:6px; } .smm-win .sw-note { padding:6px 12px 8px; font-size:10px; color:#777; line-height:1.35; } #smm-emoji-preview { position:fixed; z-index:2147483646; display:none; pointer-events:none; max-width:360px; padding:5px 12px; background:rgba(27,27,27,.95); color:#fff; font:14px 'Segoe UI',Arial,sans-serif; border-left:3px solid #4a9eff; border-radius:6px; box-shadow:0 6px 18px rgba(0,0,0,.45); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } #smm-emoji-preview b { color:#888; font-size:10px; letter-spacing:.6px; text-transform:uppercase; margin-right:8px; } `;
(document.head || document.documentElement).appendChild(emojiStyle);const ENTITY_RE = /&#(?:[xX]([0-9a-fA-F]{1,6})|(\d{1,7}));?/g;function validCodePoint(cp) {
if (!(cp >= 0x20 && cp <= 0x10FFFF)) return false;if (cp >= 0x7F && cp <= 0x9F) return false;if (cp >= 0xD800 && cp <= 0xDFFF) return false;
if (cp === 0x200B || cp === 0x200C || cp === 0x200E || cp === 0x200F) return false;if (cp >= 0x202A && cp <= 0x202E) return false;
if (cp >= 0x2060 && cp <= 0x2064) return false;if (cp >= 0x2066 && cp <= 0x2069) return false;if (cp === 0xFEFF) return false;return true;}
function decodeEntities(str) {if (typeof str !== 'string' || str.indexOf('&#') === -1) return str;return str.replace(ENTITY_RE,(m,hex,dec) => {
const cp = hex ? parseInt(hex,16) :parseInt(dec,10);return validCodePoint(cp) ? String.fromCodePoint(cp) :m;});}
function encodeEmojis(text) {return Array.from(text).map((ch) => {const cp = ch.codePointAt(0);return cp > 127 ? '&#' + cp + ';' :ch;}).join('');}
const SKIP_SEL = '#smm, #cwt-win, #cwt-corner, #smm-emoji-preview, .smm-win, script, style, textarea';function decodeTextNode(n) {const v = n.nodeValue;
if (!v || v.indexOf('&#') === -1) return;const p = n.parentElement;if (!p || (p.closest && p.closest(SKIP_SEL))) return;const d = decodeEntities(v);
if (d !== v) n.nodeValue = d;}
function scanTree(root) {if (!root) return;if (root.nodeType === 3) {decodeTextNode(root);return;}
if (root.nodeType !== 1) return;const w = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while ((n = w.nextNode())) decodeTextNode(n);}
let emojiObserver = null;function startEmoji() {if (!document.body) return;if (!emojiObserver) {emojiObserver = new MutationObserver((records) => {
if (!settings.emoji.on) return;for (const r of records) {if (r.type === 'characterData') decodeTextNode(r.target);
else r.addedNodes.forEach((n) => scanTree(n));}});emojiObserver.observe(document.body,{childList:true,subtree:true,characterData:true });}
if (settings.emoji.on) scanTree(document.body);}
function sweepEmoji() {if (!settings.emoji.on || !settings.emoji.list || !document.body) return;scanTree(document.body);
document.body.querySelectorAll('[title*="&#"], [aria-label*="&#"]').forEach((e) => {if (e.closest(SKIP_SEL)) return;['title','aria-label'].forEach((a) => {
const v = e.getAttribute(a);if (v && v.indexOf('&#') !== -1) e.setAttribute(a,decodeEntities(v));});});}
setInterval(sweepEmoji,500);(function patchCanvas() {const proto = W.CanvasRenderingContext2D && W.CanvasRenderingContext2D.prototype;
if (!proto || proto.__smmEmoji) return;['fillText','strokeText','measureText'].forEach((fn) => {const orig = proto[fn];if (typeof orig !== 'function') return;
proto[fn] = function (text,...rest) {if (settings.emoji.on && settings.emoji.canvas && typeof text === 'string' && text.indexOf('&#') !== -1) {
text = decodeEntities(text);}
return orig.call(this,text,...rest);};});proto.__smmEmoji = true;})();let previewEl = null;
const isNameField = (inp) => /nick|name/i.test([inp.id,inp.name,inp.className,inp.placeholder].join(' '));function updatePreview() {if (!previewEl) {
if (!document.body) return;previewEl = el('div');previewEl.id = 'smm-emoji-preview';document.body.appendChild(previewEl);}
if (!settings.emoji.on || !settings.emoji.preview) {previewEl.style.display = 'none';return;}
const active = document.activeElement;const inputs = Array.from(document.querySelectorAll('input[type=text], input:not([type])'));
const pick = inputs.find((i) => i === active && decodeEntities(i.value) !== i.value)
|| inputs.find((i) => isNameField(i) && decodeEntities(i.value) !== i.value);if (!pick) {previewEl.style.display = 'none';return;}
const r = pick.getBoundingClientRect();if (r.width === 0 || r.height === 0) {previewEl.style.display = 'none';return;}
previewEl.innerHTML = '';previewEl.appendChild(el('b','',t('emojiPreviewLabel')));previewEl.appendChild(document.createTextNode(decodeEntities(pick.value)));
previewEl.style.display = 'block';const h = previewEl.offsetHeight;const below = r.bottom + 6 + h < window.innerHeight;
previewEl.style.left = Math.max(4,r.left) + 'px';previewEl.style.top = (below ? r.bottom + 6 :Math.max(4,r.top - h - 6)) + 'px';}
setInterval(updatePreview,300);document.addEventListener('input',() => setTimeout(updatePreview,0),true);let emojiToolText = '';
const QUICK_EMOJIS = ['😀','😂','😎','🥳','😈','💀','👑','🔥','⭐','❤️','🥚','🐔','🐣','🎯','💎','⚡','🌈','🍀','🎮','👻','🤖','🦄','🐱','🍳'];async function copyText(txt) {
try {await navigator.clipboard.writeText(txt);return true;}catch (e) {try {const ta = document.createElement('textarea');
ta.value = txt;ta.style.cssText = 'position:fixed;opacity:0;left:-999px';document.body.appendChild(ta);ta.select();const ok = document.execCommand('copy');
ta.remove();return ok;} catch (e2) {return false;}}}
const emojiWin = createModuleWindow('emoji','modEmoji',(body,A) => {const o = settings.emoji;const toggleRow = (label,key) => {const row = el('div','sw-row');
row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));row.onclick = () => {o[key] = !o[key];saveSettings();
if (key === 'on' && o.on) startEmoji();emojiWin.render();};return row;};if (!A) {body.appendChild(toggleRow(t('emojiOn'),'on'));body.appendChild(toggleRow(t('emojiPreview'),'preview'));return;}
body.appendChild(toggleRow(t('emojiCanvas'),'canvas'));
body.appendChild(toggleRow(t('emojiList'),'list'));body.appendChild(el('div','sw-sec',t('emojiTool')));const box = el('div','sw-box');
const input = el('input','sw-input');input.type = 'text';input.placeholder = t('emojiPlaceholder');input.value = emojiToolText;input.spellcheck = false;
box.appendChild(input);const grid = el('div','sw-emos');QUICK_EMOJIS.forEach((em) => {const b = el('button','sw-emo',em);
b.onclick = () => {input.value += em;refresh();};grid.appendChild(b);});box.appendChild(grid);const out = el('div','sw-out');box.appendChild(out);
const meta = el('div','sw-meta');const count = el('span','sw-hint');const copy = el('button','sw-btn',t('emojiCopy'));copy.onclick = async () => {
const ok = await copyText(out.textContent);copy.textContent = ok ? t('emojiCopied') :'✕';setTimeout(() => {copy.textContent = t('emojiCopy');},1200);};
meta.appendChild(count);meta.appendChild(copy);box.appendChild(meta);body.appendChild(box);function refresh() {emojiToolText = input.value;
const code = encodeEmojis(input.value);out.textContent = code;count.textContent = Array.from(code).length + ' ' + t('emojiChars');}
input.oninput = refresh;refresh();body.appendChild(el('div','sw-note',t('emojiNote')));});registerModule({id:'emoji',
category:{id:'emoji',order:2,label:() => t('catEmoji') },name:() => t('modEmoji'),isOpen:() => emojiWin.isOpen(),toggle:() => emojiWin.toggle()});
const CNT_PAGES = {'EggK-47':'EggK-47','Scrambler':'Scrambler','Free Ranger':'Free_Ranger','RPEGG':'RPEGG',
'Whipper':'Whipper','Crackshot':'Crackshot','Tri-Hard':'Tri-Hard',secondary:'Cluck_9mm',stamp:'Stamp',hat:'Hat',grenade:'Grenade',melee:'Melee'};
const CNT_TYPES = ['primary','secondary','stamp','hat','grenade','melee'];const cntWiki = {};const cntMine = {};let cntCurrent = null;
const cntStyle = document.createElement('style');
cntStyle.textContent = '#equip_panel_right .equip-title[data-contador]::after { content: " (" attr(data-contador) ")"; }';
(document.head || document.documentElement).appendChild(cntStyle);function cntParseWiki(html) {const doc = new DOMParser().parseFromString(html,'text/html');
const names = new Map();const add = (name) => {name = (name || '').replace(/\[.*?\]/g,'').trim();
if (!name || name.length > 60 || names.has(norm(name))) return;names.set(norm(name),name);};doc.querySelectorAll('table').forEach((table) => {let colName = -1;
table.querySelectorAll('tr').forEach((row) => {const cells = [...row.children];const texts = cells.map((c) => c.textContent.trim().toLowerCase());
const n = texts.findIndex((x) => x === 'name' || x === 'item name');if (n !== -1) {colName = n;return;}
if (colName === -1 || !cells[colName]) return;if (row.querySelector('img')) add(cells[colName].textContent);});});if (!names.size) {
doc.querySelectorAll('.wikia-gallery-item, .gallerybox').forEach((g) => {const c = g.querySelector('.lightbox-caption, .gallerytext');add(c && c.textContent);
});}
return [...names.values()];}
function cntRequest(key) {if (!CNT_PAGES[key] || cntWiki[key] || typeof GM_xmlhttpRequest !== 'function') return;cntWiki[key] = 'cargando';
const fail = () => {cntWiki[key] = 'error';};GM_xmlhttpRequest({method:'GET',
url:'https://shellshockers.fandom.com/api.php?action=parse&prop=text&format=json&redirects=1&page=' + encodeURIComponent(CNT_PAGES[key]),timeout:15000,
onerror:fail,ontimeout:fail,onload:(r) => {try {const list = cntParseWiki(JSON.parse(r.responseText).parse.text['*']);
cntWiki[key] = list.length ? list :'error';} catch (e) {log('Contador',key,e);fail();}}});}
function cntUpdate() {const panel = document.querySelector('#equip_panel_right');const h3 = panel && panel.querySelector('.equip-title');if (!h3) return;
if (W.__smmOwnAll) return;if (!settings.count.on) {delete h3.dataset.contador;return;}
const active = panel.querySelector('.ico_itemtype.selected');if (!active) return;
const type = CNT_TYPES.find((x) => active.classList.contains('type-selector-' + x));const title = (h3.firstChild && h3.firstChild.textContent || '').trim();
cntCurrent = type === 'primary' ? title :type;if (!cntCurrent) return;const search = panel.querySelector('input[name="item-search"]');
if (!(search && search.value)) {const names = [...panel.querySelectorAll('#equip_grid .tool-tip h4')].map((e) => norm(e.textContent));
if (names.length) cntMine[cntCurrent] = new Set(names);}
if (settings.count.total) cntRequest(cntCurrent);if (!cntMine[cntCurrent]) {delete h3.dataset.contador;return;}
const n = cntMine[cntCurrent].size;const list = cntWiki[cntCurrent];if (settings.count.total && Array.isArray(list)) {
const missing = list.filter((nm) => !cntMine[cntCurrent].has(norm(nm))).length;h3.dataset.contador = n + '/' + (n + missing);} else {h3.dataset.contador = n;}}
setInterval(cntUpdate,300);const countWin = createModuleWindow('count','modCount',(body) => {const o = settings.count;const toggleRow = (label,key) => {
const row = el('div','sw-row');row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));
row.onclick = () => {o[key] = !o[key];saveSettings();cntUpdate();countWin.render();};return row;};body.appendChild(toggleRow(t('countOn'),'on'));
body.appendChild(toggleRow(t('countTotal'),'total'));const foot = el('div','sw-foot');foot.appendChild(el('span','sw-hint',t('countHint')));
body.appendChild(foot);});registerModule({id:'count',category:{id:'inv',order:3,label:() => t('catInv') },name:() => t('modCount'),
isOpen:() => countWin.isOpen(),toggle:() => countWin.toggle()});const SND = {map:null,names:[],byStart:new Map(),total:0,buffer:null,origStart:null,files:{},
ruleByName:new Map(),detected:0,log:[],logVer:0,hook:false,mapTries:0,pctx:null};function rebuildSoundRules() {
SND.ruleByName = new Map(settings.sound.rules.map((r) => [r.from,r]));}
function applySoundMap(sm) {const map = {},by = new Map();let total = 0;Object.keys(sm).forEach((n) => {const e = sm[n];
if (!e || typeof e.start !== 'number' || typeof e.end !== 'number') return;map[n] = {start:e.start,end:e.end };by.set(Math.round(e.start * 1000),n);
if (e.end > total) total = e.end;});SND.map = map;SND.byStart = by;SND.total = total;SND.names = Object.keys(map).sort();sndSyncGrenades();}
async function loadSoundMap() {const urls = [];if (settings.sound.mapUrl) urls.push(settings.sound.mapUrl);try {
performance.getEntriesByType('resource').forEach((e) => {if (/sound/i.test(e.name) && /\.json(\?|$)/i.test(e.name)) urls.push(e.name);
const m = e.name.match(/^(.*\/sounds?)\.(webm|ogg|mp3)(\?.*)?$/i);if (m) urls.push(m[1] + '.json');});} catch (e) {}
urls.push(location.origin + '/sound/sounds.json');for (const u of Array.from(new Set(urls))) {try {const r = await fetch(u);if (!r.ok) continue;
const j = await r.json();if (j && j.spritemap) {applySoundMap(j.spritemap);log('Mapa de sonidos:',u,SND.names.length);return true;}} catch (e) {}}
return false;}
function isSpatial(dest) {let n = dest,i = 0;while (n && i++ < 6) {if (n.constructor && n.constructor.name === 'PannerNode') return true;n = n.__smmOut;}
return false;}
function recordSound(name,spatial) {SND.detected++;SND.log = SND.log.filter((x) => !(x.name === name && x.spatial === spatial));
SND.log.unshift({name,spatial,ts:Date.now() });if (SND.log.length > 12) SND.log.pop();SND.logVer++;}
function applySoundRule(node,rule,when,dest) {if (!dest) return;let buf = null,off = 0,dur;if (rule.kind === 'game') {const tg = SND.map && SND.map[rule.to];
if (!tg || !SND.buffer) return;buf = SND.buffer;off = tg.start;dur = tg.end - tg.start;} else if (rule.kind === 'file') {buf = SND.files[rule.to];
if (!buf) return;}
const vol = Math.max(0,Math.min(1,rule.vol));try {node.disconnect();} catch (e) {}
if (rule.kind === 'mute' || vol === 0) return;const ctx = node.context;const src = ctx.createBufferSource();src.buffer = buf;
try {src.playbackRate.value = node.playbackRate.value;} catch (e) {}
let out = dest;if (vol < 1) {const g = ctx.createGain();g.gain.value = vol;g.connect(dest);out = g;}
src.connect(out);if (rule.kind === 'game') SND.origStart.call(src,when,off,dur);else SND.origStart.call(src,when);node.__smmRepl = src;}
function soundHook(node,when,offset) {if (!SND.map || typeof offset !== 'number') return;const buf = node.buffer;if (!buf) return;if (SND.buffer !== buf) {
if (Math.abs(buf.duration - SND.total) > 8) return;SND.buffer = buf;}
const k = Math.round(offset * 1000);const name = SND.byStart.get(k) || SND.byStart.get(k - 1) || SND.byStart.get(k + 1);if (!name) return;
const dest = node.__smmOut;const spatial = isSpatial(dest);if (settings.sound.on || soundWin.isOpen()) recordSound(name,spatial);
if (!settings.sound.on) return;const rule = SND.ruleByName.get(name);if (spatial && !(rule && rule.sp)) return;if (rule) applySoundRule(node,rule,when,dest);}
(function installAudioHook() {const P = W.AudioBufferSourceNode && W.AudioBufferSourceNode.prototype;const N = W.AudioNode && W.AudioNode.prototype;
if (!P || !N || P.__smmSnd) return;const origConnect = N.connect,origStop = P.stop;SND.origStart = P.start;N.connect = function (dest,...rest) {
if (dest && typeof dest === 'object') {try {this.__smmOut = dest;} catch (e) {} }
return origConnect.call(this,dest,...rest);};P.stop = function (...a) {if (this.__smmRepl) {try {origStop.apply(this.__smmRepl,a);} catch (e) {} }
return origStop.apply(this,a);};P.start = function (when,offset) {try {soundHook(this,when,offset);} catch (e) {log('sonido',e);}
return SND.origStart.apply(this,arguments);};P.__smmSnd = true;SND.hook = true;})();function idbOpen() {return new Promise((res,rej) => {
const rq = indexedDB.open('smm-sounds',1);rq.onupgradeneeded = () => rq.result.createObjectStore('files');rq.onsuccess = () => res(rq.result);
rq.onerror = () => rej(rq.error);});}
async function idbPut(id,data) {const db = await idbOpen();return new Promise((res,rej) => {const tx = db.transaction('files','readwrite');
tx.objectStore('files').put(data,id);tx.oncomplete = () => res();tx.onerror = () => rej(tx.error);});}
async function idbGet(id) {const db = await idbOpen();return new Promise((res,rej) => {const rq = db.transaction('files').objectStore('files').get(id);
rq.onsuccess = () => res(rq.result);rq.onerror = () => rej(rq.error);});}
async function idbDel(id) {const db = await idbOpen();return new Promise((res) => {const tx = db.transaction('files','readwrite');
tx.objectStore('files').delete(id);tx.oncomplete = () => res();tx.onerror = () => res();});}
async function decodeBytes(bytes) {const Off = W.OfflineAudioContext || W.webkitOfflineAudioContext;
return await new Off(1,1,44100).decodeAudioData(bytes.slice(0));}
async function loadSoundFiles() {for (const f of settings.sound.files) {try {const bytes = await idbGet(f.id);
if (bytes) SND.files[f.id] = await decodeBytes(bytes);} catch (e) {log('audio',f.name,e);}}}
function startSound() {rebuildSoundRules();loadSoundFiles();const tick = () => {if (SND.map || SND.mapTries >= 12) return;SND.mapTries++;
loadSoundMap().then(() => {if (!SND.map) setTimeout(tick,5000);});};tick();}
const SND_WEAPONS = [{id:'eggk47',name:'EggK-47' },{id:'dozenGauge',name:'Scrambler' },{id:'csg1',name:'Free Ranger' },{id:'rpegg',name:'RPEGG' },
{id:'smg',name:'Whipper' },{id:'m24',name:'Crackshot' },{id:'aug',name:'Tri-Hard' },{id:'cluck9mm',name:'Cluck 9mm' },
// Granada y Melee: sonido por defecto (snd) + variantes premium (todo lo que cuelga de la familia fam)
{id:'grenade',name:'Grenade',snd:'grenade',fam:/grenade/i,alts:['grenade'] },
{id:'melee',name:'Melee',snd:'melee_wishk_b',fam:/^melee/i,alts:['melee_wishk_b','melee_wish_b'] }];
const premCache = new Map();let premFor = null;
// Ajusta el sonido por defecto de granada/melee a lo que exista de verdad en el mapa de sonidos
function sndSyncGrenades() {
  premCache.clear();
  const pool = SND.names.filter((n) => !/^gun_/.test(n));
  SND_WEAPONS.forEach((w) => {
    if (!w.fam || SND.names.indexOf(w.snd) !== -1) return;
    const alt = (w.alts || []).find((n) => SND.names.indexOf(n) !== -1);
    if (alt) { w.snd = alt; return; }
    const fam = pool.filter((n) => w.fam.test(n)).sort((a,b) => a.length - b.length || (a < b ? -1 : 1));
    if (fam.length) w.snd = fam[0];
  });
}
const sndDefault = (w) => w.snd || ('gun_' + w.id + '_fire');
const sndPretty = (x) => x.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/([a-zA-Z])(\d)/g,'$1 $2').replace(/^./,(c) => c.toUpperCase());
function sndFamLabel(w,n,def) {
  let b = n;
  if (n.toLowerCase().indexOf(def.toLowerCase()) === 0) b = n.slice(def.length);
  b = b.replace(/^[_\-\s]+/,'').replace(/^(melee|grenade)[_\-\s]*/i,'').replace(/[_\-]+/g,' ').trim();
  return sndPretty(b || n.replace(/[_\-]+/g,' '));
}
function sndPremium(w) {
  if (premFor !== SND.names) { premCache.clear(); premFor = SND.names; }
  if (premCache.has(w.id)) return premCache.get(w.id);
  const out = [];
  if (w.fam) {
    const def = sndDefault(w);
    SND.names.forEach((n) => { if (n === def || /^gun_/.test(n) || !w.fam.test(n)) return; out.push({id:n,label:sndFamLabel(w,n,def) }); });
  } else {
    const re = new RegExp('^gun_' + w.id + '_(.+?)_fire(-old)?$');SND.names.forEach((n) => {if (n === sndDefault(w)) return;
    const m = n.match(re);if (m && m[1] !== 'dry') {out.push({id:n,label:sndPretty(m[1]) + (m[2] ? ' (old)' :'') });return;}
    if (w.id === 'm24' && n === 'gun_m24_fire_m24_8bit') out.push({id:n,label:'8-bit' });});
  }
  premCache.set(w.id,out);return out;
}
const sndPremiumSet = () => {const st = new Set();SND_WEAPONS.forEach((w) => sndPremium(w).forEach((p) => st.add(p.id)));return st;};
function sndFriendly(name) {for (const w of SND_WEAPONS) {if (name === sndDefault(w)) return t('sndWeapon')(w.name);
const p = sndPremium(w).find((x) => x.id === name);if (p) return w.name + ' · ' + p.label;}
return name;}
function sndValueLabel(v) {if (v === 'mute') return t('sndMute');if (v.indexOf('g:') === 0) return sndFriendly(v.slice(2));
if (v.indexOf('f:') === 0) {const f = settings.sound.files.find((x) => x.id === v.slice(2));return f ? f.name :'?';}
return t('sndOriginal');}
function sndRuleValue(from) {const r = settings.sound.rules.find((x) => x.from === from);if (!r) return '';
return r.kind === 'mute' ? 'mute' :(r.kind === 'game' ? 'g:' :'f:') + r.to;}
function sndSetRule(from,value) {
  const o = settings.sound; o.rules = o.rules.filter((r) => r.from !== from);
  const vol = Math.max(0,Math.min(1,o.vol / 100)), sp = !/^gun_/.test(from);   // sp: también aplica a sonidos con posición
  if (value === 'mute') o.rules.push({id:from,from,kind:'mute',to:'',vol:0,sp});
  else if (value.indexOf('g:') === 0) o.rules.push({id:from,from,kind:'game',to:value.slice(2),vol,sp});
  else if (value.indexOf('f:') === 0) o.rules.push({id:from,from,kind:'file',to:value.slice(2),vol,sp});
  saveSettings(); rebuildSoundRules(); soundWin.render();
}
const soundStyle = document.createElement('style');
soundStyle.textContent = ` #smm-win-sound { width:380px; } .smm-win .sw-scroll { max-height:480px; overflow-y:auto; } .smm-win .sw-snd { font-size:12px; color:#ddd; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1; min-width:0; } .smm-win .sw-mini { width:165px; padding:3px 4px; font-size:11px; } .smm-win select.sw-input { padding:4px 5px; } .smm-win .sw-play { width:26px; padding:3px 0; font-size:10px; text-align:center; } .smm-win .sw-click { cursor:pointer; } .smm-win .sw-err { color:#ff8a80; font-size:10px; padding:4px 12px; } .smm-win .sw-x2 { background:transparent; border:none; color:#888; cursor:pointer; font-size:12px; } .smm-win .sw-x2:hover { color:#ff5f57; } .smm-win .sw-mono { font:11px Consolas, monospace; color:#9fd0ff; } .smm-win .sw-btns { display:flex; gap:6px; margin-top:8px; } .smm-win .sw-btns .sw-btn { flex:1; padding:5px 8px; } .smm-win .sw-label { font-size:10px; color:#777; margin:0 0 3px; text-transform:uppercase; letter-spacing:.5px; } `;
(document.head || document.documentElement).appendChild(soundStyle);let sndMsg = '',sndPendingFor = '',sndScrollTop = 0,sndFileEl = null;
let sndLastBox = null,sndStatusEl = null,sndShownVer = -1;const sndOpenGroups = {};let sndQuery = '';function sndStatusText() {
return t('sndMap') + ': ' + (SND.map ? t('sndLoaded') + ' (' + SND.names.length + ')' :t('sndNotLoaded'))
+ ' · ' + t('sndDetected') + ': ' + SND.detected;}
function sndOption(label,value) {const o = el('option','',label);o.value = value;return o;}
function sndGroup(label) {const g = document.createElement('optgroup');g.label = label;return g;}
function sndFillOptions(sel,current,own) {sel.appendChild(sndOption(t('sndOriginal'),''));sel.appendChild(sndOption(t('sndMute'),'mute'));
const g1 = sndGroup(t('sndGrpWeapons'));
SND_WEAPONS.forEach((w) => {if (sndDefault(w) !== own) g1.appendChild(sndOption(t('sndWeapon')(w.name),'g:' + sndDefault(w)));});sel.appendChild(g1);
if (settings.sound.files.length) {const g2 = sndGroup(t('sndGrpFiles'));settings.sound.files.forEach((f) => g2.appendChild(sndOption(f.name,'f:' + f.id)));
sel.appendChild(g2);}
if (settings.sound.adv) {const g3 = sndGroup(t('sndGrpPremium'));
SND_WEAPONS.forEach((w) => sndPremium(w).forEach((p) => {if (p.id !== own) g3.appendChild(sndOption(w.name + ' · ' + p.label,'g:' + p.id));}));
if (g3.children.length) sel.appendChild(g3);}
sel.appendChild(sndOption(t('sndAddFile'),'+file'));sel.value = current;
if (sel.value !== current) {sel.appendChild(sndOption(sndValueLabel(current),current));sel.value = current;}}
function sndFileInput() {if (sndFileEl || !document.body) return sndFileEl;sndFileEl = el('input');
sndFileEl.type = 'file';sndFileEl.accept = 'audio/*';sndFileEl.style.display = 'none';sndFileEl.onchange = () => {
const f = sndFileEl.files && sndFileEl.files[0];sndFileEl.value = '';if (f) sndAddFile(f,sndPendingFor);};document.body.appendChild(sndFileEl);
return sndFileEl;}
async function sndAddFile(file,forName) {sndMsg = '';let newId = '';try {if (file.size > 4 * 1024 * 1024) {sndMsg = t('sndFileBig');}else {
const bytes = await file.arrayBuffer();const buf = await decodeBytes(bytes);if (buf.duration > 20) {sndMsg = t('sndFileLong');}else {
newId = 'f' + Date.now().toString(36);await idbPut(newId,bytes);SND.files[newId] = buf;settings.sound.files.push({id:newId,name:file.name.slice(0,40) });
saveSettings();}}} catch (e) {sndMsg = t('sndFileBad');}
if (newId && forName) sndSetRule(forName,'f:' + newId);else soundWin.render();}
async function sndDeleteFile(id) {settings.sound.files = settings.sound.files.filter((f) => f.id !== id);
settings.sound.rules = settings.sound.rules.filter((r) => !(r.kind === 'file' && r.to === id));delete SND.files[id];await idbDel(id);saveSettings();
rebuildSoundRules();soundWin.render();}
function sndPlayRow(from) {const v = sndRuleValue(from);if (v === 'mute') return;let buf = null,off = 0,dur,vol = 1;if (v === '' || v.indexOf('g:') === 0) {
const name = v === '' ? from :v.slice(2);const tg = SND.map && SND.map[name];if (!tg || !SND.buffer) {sndMsg = t('sndNoPreview');soundWin.render();return;}
buf = SND.buffer;off = tg.start;dur = tg.end - tg.start;} else {buf = SND.files[v.slice(2)];if (!buf) return;}
if (v !== '') vol = settings.sound.vol / 100;try {const AC = W.AudioContext || W.webkitAudioContext;if (!SND.pctx) SND.pctx = new AC();
if (SND.pctx.state === 'suspended') SND.pctx.resume();const src = SND.pctx.createBufferSource();src.buffer = buf;const g = SND.pctx.createGain();
g.gain.value = vol;src.connect(g);g.connect(SND.pctx.destination);const go = SND.origStart || src.start;
if (dur !== undefined) go.call(src,0,off,dur);else go.call(src,0);} catch (e) {log('preview',e);}}
function sndRow(label,from) {const row = el('div','sw-row static');row.dataset.snd = from;row.appendChild(el('span','sw-snd',label));const sel = el('select','sw-input sw-mini');
sndFillOptions(sel,sndRuleValue(from),from);sel.onchange = () => {const v = sel.value;if (v === '+file') {sndPendingFor = from;const fi = sndFileInput();
if (fi) fi.click();sel.value = sndRuleValue(from);return;}
sndSetRule(from,v);};row.appendChild(sel);const play = el('button','sw-btn sw-play','▶');play.title = t('sndPlay');play.onclick = () => sndPlayRow(from);
row.appendChild(play);return row;}
function sndJump(name) {
  const o = settings.sound; if (!o.sec) o.sec = {};
  if (SND_WEAPONS.some((x) => sndDefault(x) === name)) o.sec.weapons = true;
  else {
    const pw = SND_WEAPONS.find((x) => sndPremium(x).some((p) => p.id === name));
    if (pw) { o.adv = true; sndOpenGroups[pw.id] = true; }
    else if (/^gun_/.test(name)) o.adv = true;
    else { o.sec.others = true; sndQuery = name; }
  }
  saveSettings(); soundWin.render();
  setTimeout(() => {
    const sel = '[data-snd="' + ((typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(name) : name) + '"]';
    const t0 = document.querySelector(sel);
    if (t0) { t0.scrollIntoView({block:'center'}); t0.style.outline = '2px solid #ffc928'; setTimeout(() => { t0.style.outline = ''; },2200); }
  },80);
}
function fillSoundLast() {
  if (!sndLastBox) return;
  if (sndLastBox.contains(document.activeElement)) return;   // no cerrar un desplegable que estás usando
  sndLastBox.innerHTML = '';
  if (!SND.log.length) { sndLastBox.appendChild(el('div','sw-note',t('sndNone'))); }
  else {
    SND.log.slice(0,8).forEach((x) => {
      const row = sndRow(sndFriendly(x.name) + (x.spatial ? ' · ' + t('sndOther') : ''),x.name);
      row.removeAttribute('data-snd');
      const go = el('button','sw-btn sw-play','↗'); go.title = t('sndGo'); go.onclick = () => sndJump(x.name); row.appendChild(go);
      sndLastBox.appendChild(row);
    });
  }
  sndShownVer = SND.logVer;
}
setInterval(() => {if (!soundWin.isOpen()) return;if (sndStatusEl) sndStatusEl.textContent = sndStatusText();
if (sndLastBox && sndShownVer !== SND.logVer) fillSoundLast();},400);const soundWin = createModuleWindow('sound','modSound',(body) => {
  const o = settings.sound; if (!o.sec || typeof o.sec !== 'object') o.sec = {};
  const wrap = el('div','sw-scroll'); body.appendChild(wrap); wrap.addEventListener('scroll',() => { sndScrollTop = wrap.scrollTop; });
  const onRow = el('div','sw-row'); onRow.appendChild(el('span','',t('sndOn'))); onRow.appendChild(el('div','sw-check' + (o.on ? ' on' :'')));
  onRow.onclick = () => { o.on = !o.on; saveSettings(); soundWin.render(); }; wrap.appendChild(onRow);
  if (!SND.map) wrap.appendChild(el('div','sw-note',t('sndMapMissing')));
  if (sndMsg) wrap.appendChild(el('div','sw-err',sndMsg));
  // volumen general de los sonidos cambiados
  const range = el('div','sw-range'); const head = el('div','sw-range-head'); head.appendChild(el('span','',t('sndVol')));
  const val = el('b','',o.vol + '%'); head.appendChild(val);
  const input = el('input'); input.type = 'range'; input.min = '0'; input.max = '100'; input.step = '5'; input.value = String(o.vol);
  input.oninput = () => { o.vol = parseInt(input.value,10); val.textContent = o.vol + '%'; o.rules.forEach((r) => { if (r.kind !== 'mute') r.vol = o.vol / 100; }); rebuildSoundRules(); };
  input.onchange = () => saveSettings(); range.appendChild(head); range.appendChild(input); wrap.appendChild(range);

  // cada bloque es un desplegable (Premium reutiliza o.adv; el resto se guarda en o.sec)
  const isOpen = (k) => k === 'premium' ? !!o.adv : (k in o.sec ? !!o.sec[k] : k === 'weapons');
  const section = (k,label) => {
    const open = isOpen(k); const h = el('div','sw-sec sw-click',(open ? '▾ ' :'▸ ') + label);
    h.onclick = () => { if (k === 'premium') o.adv = !open; else o.sec[k] = !open; saveSettings(); soundWin.render(); };
    wrap.appendChild(h); return open;
  };
  const defaults = new Set(SND_WEAPONS.map(sndDefault)); const premSet = sndPremiumSet();
  sndStatusEl = null; sndLastBox = null;

  // 1 · Sonido de disparo de cada arma (por defecto; incluye granada y melee)
  if (section('weapons',t('sndHead'))) SND_WEAPONS.forEach((w) => wrap.appendChild(sndRow(t('sndWeapon')(w.name),sndDefault(w))));

  // 2 · Premium (armas, granada y melee)
  const hiddenRules = o.rules.filter((r) => premSet.has(r.from) || (!defaults.has(r.from) && /^gun_/.test(r.from)));
  if (section('premium',t('sndAdvanced'))) {
    wrap.appendChild(el('div','sw-note',t('sndPremiumNote')));
    SND_WEAPONS.forEach((w) => {
      const list = sndPremium(w); if (!list.length) return;
      const open = !!sndOpenGroups[w.id];
      const gh = el('div','sw-row sw-click',(open ? '▾ ' :'▸ ') + t('sndPremiumOf') + ' · ' + w.name + ' (' + list.length + ')');
      gh.onclick = () => { sndOpenGroups[w.id] = !open; soundWin.render(); }; wrap.appendChild(gh);
      if (open) list.forEach((p) => wrap.appendChild(sndRow(w.name + ' · ' + p.label,p.id)));
    });
    const others = o.rules.filter((r) => !defaults.has(r.from) && /^gun_/.test(r.from) && !premSet.has(r.from));
    if (others.length) {
      wrap.appendChild(el('div','sw-sec',t('sndOtherRules')));
      others.forEach((r) => {
        const row = el('div','sw-row static');
        row.appendChild(el('span','sw-snd sw-mono',r.from + ' → ' + sndValueLabel(sndRuleValue(r.from))));
        const x = el('button','sw-x2','✕'); x.onclick = () => sndSetRule(r.from,''); row.appendChild(x); wrap.appendChild(row);
      });
    }
  } else if (hiddenRules.length) wrap.appendChild(el('div','sw-note',t('sndHidden')(hiddenRules.length)));

  // 3 · Otros (el resto de sonidos del juego + mis audios)
  if (section('others',t('sndOthers'))) {
    const qb = el('div','sw-box'); const q = el('input','sw-input'); q.type = 'text'; q.placeholder = t('sndSearch'); q.value = sndQuery; q.spellcheck = false;
    qb.appendChild(q); wrap.appendChild(qb);
    const olist = el('div'); wrap.appendChild(olist);
    // «Otros» = todo lo que no es un arma «gun…», ni un sonido por defecto, ni uno premium (arma, granada o melee)
    const isListed = (n) => /^gun_/.test(n) || defaults.has(n) || premSet.has(n);
    const fillOthers = () => {
      olist.innerHTML = '';
      const qq = sndQuery.trim().toLowerCase();
      const pool = SND.names.filter((n) => !isListed(n));
      const names = (qq ? pool.filter((n) => n.toLowerCase().indexOf(qq) !== -1) : pool).slice(0,300);
      if (!names.length) olist.appendChild(el('div','sw-note',t('sndOthersHint')));
      names.forEach((n) => olist.appendChild(sndRow(n,n)));
    };
    q.oninput = () => { sndQuery = q.value; fillOthers(); };
    fillOthers();
    wrap.appendChild(el('div','sw-note',t('sndSpatialNote')));
    if (o.files.length) {
      wrap.appendChild(el('div','sw-label',t('sndGrpFiles')));
      o.files.forEach((f) => {
        const row = el('div','sw-row static'); row.appendChild(el('span','sw-snd',f.name));
        const x = el('button','sw-x2','✕'); x.onclick = () => sndDeleteFile(f.id); row.appendChild(x); wrap.appendChild(row);
      });
    }
  }

  // 4 · Registro de sonidos (antes «Diagnóstico»)
  if (section('log',t('sndDiag'))) {
    sndStatusEl = el('div','sw-note',sndStatusText()); wrap.appendChild(sndStatusEl);
    wrap.appendChild(el('div','sw-label',t('sndLast'))); sndLastBox = el('div'); wrap.appendChild(sndLastBox); fillSoundLast();
  }

  // 5 · Dirección del mapa de sonidos (JSON)
  if (section('map',t('sndMapUrl'))) {
    const urlBox = el('div','sw-box');
    const uin = el('input','sw-input'); uin.type = 'text'; uin.placeholder = 'auto'; uin.spellcheck = false;
    uin.value = o.mapUrl; uin.onchange = () => { o.mapUrl = uin.value.trim(); saveSettings(); }; urlBox.appendChild(uin);
    const ub = el('div','sw-btns'); const reload = el('button','sw-btn',t('sndReload'));
    reload.onclick = () => { SND.mapTries = 0; loadSoundMap().then(() => soundWin.render()); };
    ub.appendChild(reload); urlBox.appendChild(ub); wrap.appendChild(urlBox);
  }

  wrap.appendChild(el('div','sw-note',t('sndNote'))); wrap.scrollTop = sndScrollTop;
});registerModule({id:'sound',
category:{id:'audio',order:4,label:() => t('catAudio') },name:() => t('modSound'),isOpen:() => soundWin.isOpen(),toggle:() => soundWin.toggle()});
Object.assign(I18N.es,{modRecolor:'Recolor de armas',recOn:'Activar recolor de armas',recWeapon:'Arma',recAuto:'Automática (la seleccionada)',
recAutoTag:'automática',recEditing:'Editando',recFound:'piezas detectadas',recNoParts:'abre esa arma en el inventario o entra a partida con ella',
recNoBabylon:'No se encontró ninguna escena 3D del juego. Recarga la página con el script activo.',recPresets:'Colores predeterminados',
recCustom:'Paleta personalizada',recMode:'Estilo',recTint:'Tinte',recSolid:'Sólido',recOriginal:'Original',recClearAll:'Quitar todos',recAdv:'Avanzado',
recMatch:'Palabras del nombre de la malla (separadas por coma)',recList:'Listar mallas',
recNote:'Solo cambia lo que ves tú. «Tinte» conserva los detalles de la textura; «Sólido» pinta toda la pieza de un color. Si el juego comparte el material, también cambia esa arma en otros jugadores de tu pantalla.'
});Object.assign(I18N.en,{modRecolor:'Weapon recolor',recOn:'Enable weapon recolor',recWeapon:'Weapon',recAuto:'Automatic (the selected one)',
recAutoTag:'automatic',recEditing:'Editing',recFound:'parts detected',recNoParts:'open that weapon in the inventory or join a game with it',
recNoBabylon:'No 3D scene of the game was found. Reload the page with the script active.',recPresets:'Preset colors',recCustom:'Custom palette',
recMode:'Style',recTint:'Tint',recSolid:'Solid',recOriginal:'Original',recClearAll:'Clear all',recAdv:'Advanced',
recMatch:'Mesh name keywords (comma separated)',recList:'List meshes',
recNote:'Only changes what you see. “Tint” keeps the texture details; “Solid” paints the whole part one color. If the game shares the material, that weapon also changes on other players on your screen.'
});const REC_WEAPONS = [{id:'eggk47',name:'EggK-47',title:'eggk47',alias:['eggk47','eggk'] },
{id:'dozenGauge',name:'Scrambler',title:'scrambler',alias:['dozengauge','scrambler'] },
{id:'csg1',name:'Free Ranger',title:'freeranger',alias:['csg1','freeranger'] },{id:'rpegg',name:'RPEGG',title:'rpegg',alias:['rpegg'] },
{id:'smg',name:'Whipper',title:'whipper',alias:['smg','whipper'] },{id:'m24',name:'Crackshot',title:'crackshot',alias:['m24','crackshot'] },
{id:'aug',name:'Tri-Hard',title:'trihard',alias:['trihard','aug'] },{id:'cluck9mm',name:'Cluck 9mm',title:'secondary',alias:['cluck9mm','cluck'] },
{id:'grenade',name:'Grenade',title:'grenade',alias:['grenade'] },{id:'melee',name:'Melee',title:'melee',alias:['melee','shovel'] }];
const REC_PRESETS = ['#ffffff','#9aa4ad','#3a3a3a','#000000','#ff4040','#ff7a1a','#ffc928','#ffee58',
'#9be34a','#4cc46a','#1fb5a8','#4adfff','#4a9eff','#2a5bd7','#7a4aff','#a86bff',
'#ff5fc8','#ff8fb3','#8b5a2b','#c9a227','#b0b7c3','#8a1c1c','#0f6b3a','#101c5e'];
const REC = {cache:new WeakMap(),orig:new WeakMap(),painted:new Set(),counts:{},sel:null,statusEl:null,cacheTs:Date.now() };
const recStyle = document.createElement('style');
recStyle.textContent = ` #smm-win-recolor { width:300px; } .smm-win .sw-sw { width:24px; height:24px; border:1px solid #333; border-radius:2px; cursor:pointer; padding:0; } .smm-win .sw-sw:hover { border-color:#fff; } .smm-win .sw-sw.sel { outline:2px solid #4a9eff; outline-offset:1px; } .smm-win .sw-btn.on { background:#4a9eff; color:#fff; border-color:#4a9eff; } .smm-win textarea.sw-input { font:10px Consolas, monospace; resize:vertical; margin-top:6px; } `;
(document.head || document.documentElement).appendChild(recStyle);function recSelected() {const panel = document.querySelector('#equip_panel_right');
const h3 = panel && panel.querySelector('.equip-title');if (!h3) return null;const active = panel.querySelector('.ico_itemtype.selected');
if (!active) return null;const type = CNT_TYPES.find((x) => active.classList.contains('type-selector-' + x));
const title = (h3.firstChild && h3.firstChild.textContent || '').trim();const key = type === 'primary' ? norm(title) :type;
const w = REC_WEAPONS.find((x) => x.title === key);return w ? w.id :null;}
function recTarget() {const o = settings.recolor;if (o.target !== 'auto' && REC_WEAPONS.some((w) => w.id === o.target)) return o.target;
return REC.sel || 'eggk47';}
function recScenes() {const B = W.BABYLON,out = [];const add = (s) => {
try {if (s && s.meshes && out.indexOf(s) === -1 && !(typeof s.isDisposed === 'function' && s.isDisposed())) out.push(s);} catch (e) {}};if (B) {
try {((B.EngineStore && B.EngineStore.Instances) || (B.Engine && B.Engine.Instances) || []).forEach((e) => (e.scenes || []).forEach(add));} catch (e) {}
try {add(B.Engine && B.Engine.LastCreatedScene);} catch (e) {}
try {add(B.EngineStore && B.EngineStore.LastCreatedScene);} catch (e) {}}
(W.__smmScenes || []).forEach(add);
(W.__smmCand || []).forEach((c) => {try {if (c && typeof c.render === 'function' && typeof c.getEngine === 'function') add(c);} catch (e) {} });
const now = Date.now();if (now - (REC.scanTs || 0) > 3000) {REC.scanTs = now;REC.scanned = [];try {Object.keys(W).forEach((k) => {
let v;try {v = W[k];} catch (e) {return;}
if (v && typeof v === 'object' && Array.isArray(v.meshes) && typeof v.render === 'function') REC.scanned.push(v);});} catch (e) {}}
(REC.scanned || []).forEach(add);return out;}
function recAliases(w) {const m = settings.recolor.match[w.id];if (m && m.trim()) return m.split(',').map(norm).filter(Boolean);return w.alias;}
function recMeshNames(mesh) {const names = [];let n = mesh,i = 0;while (n && i++ < 3) {names.push(norm(n.name || ''));n = n.parent;}
try {if (mesh.material) names.push(norm(mesh.material.name || ''));} catch (e) {}
return names;}
function recWeaponOf(mesh) {let id = REC.cache.get(mesh);if (id !== undefined) return id;id = '';const names = recMeshNames(mesh);
for (const w of REC_WEAPONS) {const al = recAliases(w);if (al.some((a) => names.some((nm) => nm && nm.indexOf(a) !== -1))) {id = w.id;break;}}
REC.cache.set(mesh,id);return id;}
function recMats(mesh) {const m = mesh.material;if (!m) return [];return m.subMaterials ? m.subMaterials.filter(Boolean) :[m];}
function recPaint(mat,c) {let o = REC.orig.get(mat);if (!o) {o = {col:{},tex:{} };
['albedoColor','diffuseColor'].forEach((p) => {const v = mat[p];if (v && typeof v.r === 'number') o.col[p] = [v.r,v.g,v.b];});
['albedoTexture','diffuseTexture'].forEach((p) => {if (mat[p]) o.tex[p] = mat[p];});REC.orig.set(mat,o);}
const r = parseInt(c.hex.slice(1,3),16) / 255,g = parseInt(c.hex.slice(3,5),16) / 255,b = parseInt(c.hex.slice(5,7),16) / 255;
Object.keys(o.col).forEach((p) => {const v = mat[p];if (v) {v.r = r;v.g = g;v.b = b;} });Object.keys(o.tex).forEach((p) => {
if (c.mode === 'solid') {if (mat[p]) mat[p] = null;}else if (!mat[p]) mat[p] = o.tex[p];});}
function recRestore(mat) {const o = REC.orig.get(mat);if (!o) return;
Object.keys(o.col).forEach((p) => {const v = mat[p];if (v) {v.r = o.col[p][0];v.g = o.col[p][1];v.b = o.col[p][2];} });
Object.keys(o.tex).forEach((p) => {if (!mat[p]) mat[p] = o.tex[p];});}
function recTick() {try {const o = settings.recolor;if (Date.now() - REC.cacheTs > 10000) {REC.cache = new WeakMap();REC.cacheTs = Date.now();}
const want = new Map(),counts = {};{recScenes().forEach((sc) => {(sc.meshes || []).forEach((m) => {const id = recWeaponOf(m);if (!id) return;
counts[id] = (counts[id] || 0) + 1;const c = o.on && o.colors[id];if (c) recMats(m).forEach((mt) => want.set(mt,c));});});}
REC.counts = counts;REC.painted.forEach((mt) => {if (!want.has(mt)) {recRestore(mt);REC.painted.delete(mt);} });
want.forEach((c,mt) => {try {recPaint(mt,c);REC.painted.add(mt);} catch (e) {log('recolor',e);} });} catch (e) {log('recolor',e);}}
setInterval(recTick,600);function recSetColor(hex,save) {const id = recTarget(),o = settings.recolor,prev = o.colors[id];
o.colors[id] = {hex:hex,mode:prev ? prev.mode :'tint' };if (save) saveSettings();recTick();}
function recStatus() {const s = REC.statusEl;if (!s || !recolorWin.isOpen()) return;const id = recTarget();const w = REC_WEAPONS.find((x) => x.id === id);
const nsc = recScenes();if (!nsc.length) {s.textContent = t('recNoBabylon');return;}
const n = REC.counts[id] || 0;s.textContent = t('recEditing') + ': ' + w.name + (settings.recolor.target === 'auto' ? ' (' + t('recAutoTag') + ')' :'')
+ ' · ' + n + ' ' + t('recFound') + ' (' + nsc.length + ' / ' + nsc.reduce((a,x) => a + (x.meshes ? x.meshes.length :0),0) + ')' + (n ? '' :' — ' + t('recNoParts'));
}
setInterval(() => {const sel = recSelected();if (sel && sel !== REC.sel) {REC.sel = sel;
if (settings.recolor.target === 'auto' && recolorWin.isOpen()) {recolorWin.render();return;}}
recStatus();},400);function recDiagText() {const out = [],sc = recScenes();out.push('BABYLON: ' + typeof W.BABYLON);
out.push('parche: ' + JSON.stringify(W.__smmBridge || null));
out.push('escenas capturadas: ' + ((W.__smmScenes || []).length) + ' · candidatas (this.meshes): ' + ((W.__smmCand || []).length) + ' · escenas válidas: ' + sc.length);
sc.forEach((s,i) => out.push('escena ' + i + ': ' + (s.meshes ? s.meshes.length :0) + ' mallas · ' + (s.meshes || []).slice(0,40).map((m) => m.name).join(', ')));
try {out.push('window: ' + Object.keys(W).filter((k) => /babylon|scene|engine|extern|vue/i.test(k)).slice(0,30).join(', '));} catch (e) {}
return out.join('\n');}
const recolorWin = createModuleWindow('recolor','modRecolor',(body,A) => {const REAL = body;if (A) body = document.createElement('div');const o = settings.recolor;const id = recTarget();const cur = o.colors[id];
const onRow = el('div','sw-row');onRow.appendChild(el('span','',t('recOn')));onRow.appendChild(el('div','sw-check' + (o.on ? ' on' :'')));
onRow.onclick = () => {o.on = !o.on;saveSettings();recTick();recolorWin.render();};body.appendChild(onRow);const wRow = el('div','sw-row static');
wRow.appendChild(el('span','',t('recWeapon')));const sel = el('select','sw-input sw-mini');sel.appendChild(sndOption(t('recAuto'),'auto'));
REC_WEAPONS.forEach((x) => sel.appendChild(sndOption(x.name,x.id)));sel.value = o.target;if (sel.value !== o.target) sel.value = 'auto';
sel.onchange = () => {o.target = sel.value;saveSettings();recolorWin.render();};wRow.appendChild(sel);body.appendChild(wRow);
REC.statusEl = el('div','sw-note');body.appendChild(REC.statusEl);recStatus();body.appendChild(el('div','sw-sec',t('recPresets')));
const pbox = el('div','sw-box');const grid = el('div','sw-emos');grid.style.marginTop = '0';REC_PRESETS.forEach((hex) => {
const b = el('button','sw-sw' + (cur && cur.hex.toLowerCase() === hex ? ' sel' :''));b.style.background = hex;b.title = hex;
b.onclick = () => {recSetColor(hex,true);recolorWin.render();};grid.appendChild(b);});pbox.appendChild(grid);body.appendChild(pbox);
const cRow = el('div','sw-row static');cRow.appendChild(el('span','',t('recCustom')));const right = el('div','sw-btns');
right.style.margin = '0';right.style.alignItems = 'center';const cin = el('input');cin.type = 'color';cin.value = cur ? cur.hex :'#ff4040';
cin.style.cssText = 'width:46px;height:24px;border:1px solid #444;background:#141414;cursor:pointer;padding:0';const hexLbl = el('span','sw-mono',cin.value);
cin.oninput = () => {hexLbl.textContent = cin.value;recSetColor(cin.value,false);};cin.onchange = () => {recSetColor(cin.value,true);recolorWin.render();};
const orig = el('button','sw-btn',t('recOriginal'));orig.onclick = () => {delete o.colors[id];saveSettings();recTick();recolorWin.render();};
right.appendChild(hexLbl);right.appendChild(cin);right.appendChild(orig);cRow.appendChild(right);body.appendChild(cRow);const mRow = el('div','sw-row static');
mRow.appendChild(el('span','',t('recMode')));const mb = el('div','sw-btns');mb.style.margin = '0';if (!cur) mb.style.opacity = '.4';
[['tint',t('recTint')],['solid',t('recSolid')]].forEach(([mode,label]) => {const b = el('button','sw-btn' + (cur && cur.mode === mode ? ' on' :''),label);
b.onclick = () => {if (!cur) return;cur.mode = mode;saveSettings();recTick();recolorWin.render();};mb.appendChild(b);});mRow.appendChild(mb);
body.appendChild(mRow);const advHead = el('div','sw-sec sw-click',(o.adv ? '▾ ' :'▸ ') + t('recAdv'));
advHead.onclick = () => {o.adv = !o.adv;saveSettings();recolorWin.render();};if (A) {body = REAL;const box = el('div','sw-box');
box.appendChild(el('div','sw-label',t('recMatch')));const w = REC_WEAPONS.find((x) => x.id === id);const inp = el('input','sw-input');
inp.type = 'text';inp.spellcheck = false;inp.placeholder = w.alias.join(', ');inp.value = o.match[id] || '';inp.onchange = () => {
if (inp.value.trim()) o.match[id] = inp.value.trim();else delete o.match[id];REC.cache = new WeakMap();saveSettings();recTick();};box.appendChild(inp);
const btns = el('div','sw-btns');const list = el('button','sw-btn',t('recList'));const ta = el('textarea','sw-input');
ta.rows = 7;ta.readOnly = true;ta.style.display = 'none';list.onclick = () => {const hit = [],rest = [],seen = new Set();
recScenes().forEach((sc) => (sc.meshes || []).forEach((m) => {const line = (m.name || '?') + (m.material ? '  [' + (m.material.name || '?') + ']' :'');
if (seen.has(line)) return;seen.add(line);(recWeaponOf(m) ? hit :rest).push((recWeaponOf(m) ? '★ ' + recWeaponOf(m) + ' · ' :'') + line);}));
ta.value = hit.concat(rest).slice(0,200).join('\n') || '(0)';ta.style.display = 'block';};btns.appendChild(list);
const diag = el('button','sw-btn',t('diagBtn'));diag.onclick = () => {ta.value = recDiagText();ta.style.display = 'block';ta.focus();ta.select();};
btns.appendChild(diag);box.appendChild(btns);box.appendChild(ta);body.appendChild(box);}
if (A) return;body.appendChild(el('div','sw-note',t('recNote')));const foot = el('div','sw-foot');
foot.appendChild(el('span','sw-hint',Object.keys(o.colors).length + ' / ' + REC_WEAPONS.length));const clr = el('button','sw-btn',t('recClearAll'));
clr.onclick = () => {o.colors = {};saveSettings();recTick();recolorWin.render();};foot.appendChild(clr);body.appendChild(foot);});registerModule({id:'recolor',
category:{id:'color',order:1,label:() => t('catColor') },name:() => t('modRecolor'),isOpen:() => recolorWin.isOpen(),toggle:() => recolorWin.toggle()});
Object.assign(I18N.es,{modNames:'Colores de nombres',nmOn:'Activar colores en la lista de jugadores',nmSilver:'Jugadores normales: plateado',
nmGold:'Jugadores VIP (insignia de huevo): dorado',nmShine:'Brillo que baja de arriba a abajo',nmMe:'Usar mi propio color en mi nombre',
nmMeTitle:'Mi nombre (RGB)',nmPreview:'Vista previa',nmAdv:'Avanzado',nmSelRow:'Selector de la fila del jugador',nmSelName:'Selector del nombre',
nmSelVip:'Selector de la insignia VIP',nmSelMe:'Selector de mi fila',nmReset:'Restablecer selectores',nmStatNames:'nombres',nmStatVip:'VIP',nmStatMe:'mío',
nmDump:'Ver estructura de una fila',
nmNote:'Si algo no se colorea, abre «Avanzado», pulsa «Ver estructura» y ajusta los selectores. Tu nombre se reconoce por el selector o porque coincide con el campo de nombre del menú.'
});Object.assign(I18N.en,{modNames:'Name colors',nmOn:'Enable colors in the player list',nmSilver:'Normal players: silver',
nmGold:'VIP players (egg badge): gold',nmShine:'Shine sweeping from top to bottom',nmMe:'Use my own color on my name',nmMeTitle:'My name (RGB)',
nmPreview:'Preview',nmAdv:'Advanced',nmSelRow:'Player row selector',nmSelName:'Name selector',nmSelVip:'VIP badge selector',nmSelMe:'My row selector',
nmReset:'Reset selectors',nmStatNames:'names',nmStatVip:'VIP',nmStatMe:'me',nmDump:'Show a row’s structure',
nmNote:'If something isn’t colored, open “Advanced”, press “Show structure” and adjust the selectors. Your name is recognised by the selector or by matching the name field in the menu.'
});const NMS = {stats:{names:0,vip:0,me:0 } };const NMS_CLASSES = ['smm-nm','smm-nm-silver','smm-nm-gold','smm-nm-me','smm-shine'];
const nmsStyle = document.createElement('style');
nmsStyle.textContent = ` .smm-nm { -webkit-text-fill-color:transparent !important; color:transparent !important; text-shadow:none !important; -webkit-background-clip:text !important; background-clip:text !important; background-repeat:no-repeat !important; background-image:linear-gradient(var(--smm-b), var(--smm-b)) !important; filter:drop-shadow(0 1px 1px rgba(0,0,0,.55)); } .smm-nm.smm-shine { background-image:linear-gradient(180deg, var(--smm-b) 0%, var(--smm-b) 38%, var(--smm-h) 50%, var(--smm-b) 62%, var(--smm-b) 100%) !important; background-size:100% 300% !important; animation:smm-nm-sweep 2.6s linear infinite; } .smm-nm-silver { --smm-b:#9aa3ae; --smm-h:#ffffff; } .smm-nm-gold { --smm-b:#d79a14; --smm-h:#fff3b0; } .smm-nm-me { --smm-b:var(--smm-meb, #50c8ff); --smm-h:var(--smm-meh, #ffffff); } @keyframes smm-nm-sweep { from { background-position:0 100%; } to { background-position:0 0%; } } .smm-win .sw-prev { padding:8px 12px; font:700 18px 'Segoe UI',Arial,sans-serif; border-bottom:1px solid #1e1e1e; } `;
(document.head || document.documentElement).appendChild(nmsStyle);const nmsMix = (c,k) => Math.round(c + (255 - c) * k);function nmsApplyVars() {
const c = settings.names.rgb,rs = document.documentElement.style;rs.setProperty('--smm-meb','rgb(' + c.r + ',' + c.g + ',' + c.b + ')');
rs.setProperty('--smm-meh','rgb(' + nmsMix(c.r,.7) + ',' + nmsMix(c.g,.7) + ',' + nmsMix(c.b,.7) + ')');}
const nmsHex = () => '#' + ['r','g','b'].map((k) => settings.names.rgb[k].toString(16).padStart(2,'0')).join('');function nmsOwnName() {try {
const inp = Array.from(document.querySelectorAll('input[type=text], input:not([type])')).find(isNameField);return inp ? decodeEntities(inp.value).trim() :'';
} catch (e) {return '';}}
const nmsQuery = (sel) => {try {return Array.from(document.querySelectorAll(sel));} catch (e) {return [];} };
const nmsRowOf = (n) => {try {return n.closest(settings.names.rowSel);} catch (e) {return null;} } ;function nmsWrapper(n,create) {
for (const c of n.children) {if (c.classList.contains('smm-nm-t')) return c;}
if (!create) return null;const texts = Array.from(n.childNodes).filter((x) => x.nodeType === 3 && x.nodeValue.trim() !== '');if (!texts.length) return null;
const w = document.createElement('span');w.className = 'smm-nm-t';n.insertBefore(w,texts[0]);texts.forEach((x) => w.appendChild(x));return w;}
function nmsUnwrap(n) {const w = nmsWrapper(n,false);if (!w) return;while (w.firstChild) n.insertBefore(w.firstChild,w);w.remove();}
function nmsSweep() {const o = settings.names;nmsApplyVars();const myName = (o.on && o.me) ? nmsOwnName() :'';let nNames = 0,nVip = 0,nMe = 0;
nmsQuery(o.nameSel).forEach((n) => {if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) return;
if (n.classList.contains('smm-nm')) NMS_CLASSES.forEach((c) => n.classList.remove(c));nNames++;
const row = nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n.parentElement;let vip = false;
try {vip = !!row && (row.matches(o.vipSel) || Array.from(row.querySelectorAll(o.vipSel)).some((e) => !n.contains(e) && visibleEl(e)));} catch (e) {}
let me = false;try {me = !!n.closest(o.meSel);} catch (e) {}
if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;if (vip) nVip++;if (me) nMe++;let cls = '';if (o.on) {
if (me && o.me) cls = 'smm-nm smm-nm-me';else if (vip) cls = o.gold ? 'smm-nm smm-nm-gold' :'';else cls = o.silver ? 'smm-nm smm-nm-silver' :'';
if (cls && o.shine) cls += ' smm-shine';}
if (!cls) {nmsUnwrap(n);return;}
const w = nmsWrapper(n,true);if (!w) return;if (w.__smmNm === cls && w.classList.contains('smm-nm')) return;NMS_CLASSES.forEach((c) => w.classList.remove(c));
cls.split(' ').forEach((c) => w.classList.add(c));w.__smmNm = cls;});NMS.stats = {names:nNames,vip:nVip,me:nMe };}
setInterval(() => {try {nmsSweep();} catch (e) {log('nombres',e);} },250);let nmsStatEl = null;setInterval(() => {if (!nmsStatEl || !namesWin.isOpen()) return;
const s = NMS.stats;nmsStatEl.textContent = t('nmStatNames') + ': ' + s.names + ' · ' + t('nmStatVip') + ': ' + s.vip + ' · ' + t('nmStatMe') + ': ' + s.me;
},500);const namesWin = createModuleWindow('names','modNames',(body,A) => {const REAL = body;if (A) body = document.createElement('div');const o = settings.names;const toggleRow = (label,key) => {
const row = el('div','sw-row');row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));
row.onclick = () => {o[key] = !o[key];saveSettings();nmsSweep();namesWin.render();};return row;};body.appendChild(toggleRow(t('nmOn'),'on'));
body.appendChild(toggleRow(t('nmSilver'),'silver'));body.appendChild(toggleRow(t('nmGold'),'gold'));body.appendChild(toggleRow(t('nmShine'),'shine'));
body.appendChild(el('div','sw-sec',t('nmMeTitle')));body.appendChild(toggleRow(t('nmMe'),'me'));
const prev = el('div','sw-prev smm-nm smm-nm-me' + (o.shine ? ' smm-shine' :''),'Egg ' + t('nmPreview'));prev.style.display = 'block';body.appendChild(prev);
const hexLbl = el('b','',nmsHex());[['r','R'],['g','G'],['b','B']].forEach(([k,label]) => {const range = el('div','sw-range');
const head = el('div','sw-range-head');head.appendChild(el('span','',label));const val = el('b','',String(o.rgb[k]));head.appendChild(val);
const input = el('input');input.type = 'range';input.min = '0';input.max = '255';input.step = '1';input.value = String(o.rgb[k]);input.oninput = () => {
o.rgb[k] = parseInt(input.value,10);val.textContent = String(o.rgb[k]);hexLbl.textContent = nmsHex();nmsApplyVars();};input.onchange = () => saveSettings();
range.appendChild(head);range.appendChild(input);body.appendChild(range);});const hexRow = el('div','sw-row static');hexRow.appendChild(el('span','','HEX'));
hexRow.appendChild(hexLbl);body.appendChild(hexRow);const advHead = el('div','sw-sec sw-click',(o.adv ? '▾ ' :'▸ ') + t('nmAdv'));
advHead.onclick = () => {o.adv = !o.adv;saveSettings();namesWin.render();};if (A) {body = REAL;const box = el('div','sw-box');
nmsStatEl = el('div','sw-note');nmsStatEl.style.padding = '0 0 6px';box.appendChild(nmsStatEl);
[['rowSel','nmSelRow'],['nameSel','nmSelName'],['vipSel','nmSelVip'],['meSel','nmSelMe']].forEach(([key,label]) => {
box.appendChild(el('div','sw-label',t(label)));const inp = el('input','sw-input');inp.type = 'text';inp.spellcheck = false;
inp.style.cssText = 'font-size:11px;margin-bottom:6px';inp.value = o[key];inp.onchange = () => {const v = inp.value.trim() || defaultNames()[key];
try {document.querySelector(v);} catch (e) {inp.style.borderColor = '#ff4040';return;}
inp.style.borderColor = '';o[key] = v;saveSettings();nmsSweep();};box.appendChild(inp);});const btns = el('div','sw-btns');
const reset = el('button','sw-btn',t('nmReset'));reset.onclick = () => {const d = defaultNames();
['rowSel','nameSel','vipSel','meSel'].forEach((k) => {o[k] = d[k];});saveSettings();namesWin.render();};const dump = el('button','sw-btn',t('nmDump'));
const ta = el('textarea','sw-input');
ta.rows = 7;ta.readOnly = true;ta.style.cssText = 'display:none;font:10px Consolas,monospace;margin-top:6px;resize:vertical';dump.onclick = () => {
const rows = nmsQuery(o.nameSel).map((n) => nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n);
const pick = [rows[0],rows[1],rows[rows.length - 1]].filter((r,i,a) => r && a.indexOf(r) === i);
ta.value = pick.length ? pick.map((r) => r.outerHTML.slice(0,1500)).join('\n\n--- fila ---\n') :'(0)';ta.style.display = 'block';};
btns.appendChild(reset);btns.appendChild(dump);box.appendChild(btns);box.appendChild(ta);body.appendChild(box);}
if (A) return;body.appendChild(el('div','sw-note',t('nmNote')));});registerModule({id:'names',category:{id:'color',order:1,label:() => t('catColor') },
name:() => t('modNames'),isOpen:() => namesWin.isOpen(),toggle:() => namesWin.toggle()});Object.assign(I18N.es,{diagBtn:'Diagnóstico',diagCopy:'Copiar',diagCopied:'¡Copiado!',modMiss:'Inventario de faltantes',
mmBtnOn:'Mostrar el botón «Faltantes» en el inventario',
mmExitNow:'Salir y volver a mi equipamiento',
mmBtnTitle:'Faltantes: skins que no tienes (solo visual; al salir se restaura tu equipamiento)',mmDiag:'Diagnóstico',
mmBridge:'Parche',mmInv:'Inventario real',mmLoad:'Equipamiento',mmMode:'Modo',
mmYes:'sí',mmNo:'no',mmOn:'activo',mmOff:'apagado',mmApplied:'aplicado',mmNotApplied:'no aplicó',mmNotInstalled:'no instalado',
mmTBridge:'El parche del juego no se aplicó. Desactiva «Skin Hacks» (y el puente viejo) y recarga la página.',
mmTInv:'Aún no se leyó tu inventario real. Cambia de pestaña en el inventario y vuelve a intentarlo.',
mmTEntered:'Modo faltantes activo: guardé tu equipamiento y lo restauro al salir.',
mmTNoSave:'No pude guardar tu equipamiento actual, así que no entro al modo faltantes.',
mmTRestoreFail:'No pude restaurar todo tu equipamiento. Abre «Inventario de faltantes» → diagnóstico para ver el registro.',
mmTLeft:(n) => n ? 'Equipamiento restaurado (' + n + ' cambio(s)).' :'Saliste del modo faltantes.',
mmTNoLoadout:'No encontré tu equipamiento; revisa que no quede puesta ninguna skin que no tienes.',
mmNote:'Solo visual: los demás jugadores no ven estas skins. Desactiva «Skin Hacks» y el script puente antiguo: este script ya incluye el parche y solo desbloquea mientras estás en el modo faltantes.'
});Object.assign(I18N.en,{diagBtn:'Diagnostics',diagCopy:'Copy',diagCopied:'Copied!',modMiss:'Missing items inventory',mmBtnOn:'Show the “Missing” button in the inventory',
mmExitNow:'Leave and go back to my loadout',mmBtnTitle:'Missing: skins you don’t own (visual only; your loadout is restored on exit)',mmDiag:'Diagnostics',
mmBridge:'Patch',mmInv:'Real inventory',mmLoad:'Loadout',mmMode:'Mode',
mmYes:'yes',mmNo:'no',mmOn:'on',mmOff:'off',mmApplied:'applied',mmNotApplied:'not applied',mmNotInstalled:'not installed',
mmTBridge:'The game patch wasn’t applied. Turn off “Skin Hacks” (and the old bridge) and reload the page.',
mmTInv:'Your real inventory hasn’t been read yet. Switch tabs in the inventory and try again.',
mmTEntered:'Missing mode on: I saved your loadout and will restore it when you leave.',
mmTNoSave:'I couldn’t save your current loadout, so I’m not entering missing mode.',
mmTRestoreFail:'I couldn’t restore your whole loadout. Open “Missing items inventory” → diagnostics to see the log.',
mmTLeft:(n) => n ? 'Loadout restored (' + n + ' change(s)).' :'Left missing mode.',
mmTNoLoadout:'I couldn’t find your loadout; make sure no skin you don’t own stays equipped.',
mmNote:'Visual only: other players can’t see these skins. Turn off “Skin Hacks” and the old bridge script: this script already includes the patch and only unlocks while you are in missing mode.'
});const MM = {on:false,snap:null,hid:0,toastEl:null,toastT:0,names:{n:-1,set:new Set() },loadout:null,diagEl:null };
const mmStyle = document.createElement('style');
mmStyle.textContent = ` #equip_panel_right .smm-miss-btn { background-image:none !important; position:relative; cursor:pointer; } #equip_panel_right .smm-miss-btn::before { display:none !important; } #equip_panel_right .smm-miss-btn::after { content:'🔓'; position:absolute; left:0; top:0; right:0; bottom:0; display:flex; align-items:center; justify-content:center; font-size:22px; line-height:1; } #equip_panel_right .smm-miss-btn.on { outline:3px solid #ffc928; outline-offset:-3px; filter:brightness(1.15); } #equip_panel_right .smm-miss-hide { display:none !important; } #equip_panel_right.smm-miss-mode .equip-title::before { content:'🔓 '; } #smm-toast { position:fixed; left:50%; bottom:40px; transform:translateX(-50%); z-index:2147483647; display:none; max-width:420px; padding:8px 16px; background:rgba(27,27,27,.95); color:#fff; border-left:4px solid #ffc928; font:600 13px 'Segoe UI',Arial,sans-serif; border-radius:8px; box-shadow:0 6px 18px rgba(0,0,0,.45); pointer-events:none; } `;
(document.head || document.documentElement).appendChild(mmStyle);function mmToast(msg) {if (!document.body) return;
if (!MM.toastEl) {MM.toastEl = el('div');MM.toastEl.id = 'smm-toast';document.body.appendChild(MM.toastEl);}
MM.toastEl.textContent = msg;MM.toastEl.style.display = 'block';clearTimeout(MM.toastT);
MM.toastT = setTimeout(() => {MM.toastEl.style.display = 'none';},3800);}
function mmOwned() {const inv = W.__smmInv;if (!inv || typeof inv !== 'object') return null;const ids = new Set();
(Array.isArray(inv) ? inv :Object.values(inv)).forEach((x) => {if (x && typeof x === 'object' && typeof x.id === 'number') ids.add(x.id);
else if (typeof x === 'number') ids.add(x);});return ids.size ? ids :null;}
const mmItem = (id) => {try {return W.extern.catalog.findItemById(id) || null;} catch (e) {return null;} };
const mmTypeOf = (it) => (it ? (it.item_type_id ?? it.itemTypeId ?? it.type ?? null) :null);
const mmClassOf = (it) => (it ? (it.exclusive_for_class ?? it.exclusiveForClass ?? it.classIdx ?? null) :null);function mmOwnedNames() {const ids = mmOwned();
if (!ids) return null;if (MM.names.n !== ids.size) {const set = new Set();
ids.forEach((id) => {const it = mmItem(id);const n = it && (it.name || it.item_name || it.itemName || it.title);if (n) set.add(norm(n));});
MM.names = {n:ids.size,set };}
return MM.names.set;}
function mmAcc() {try {return W.extern && W.extern.account;} catch (e) {return null;} }
function mmLoadout() {const a = mmAcc();try {if (a && typeof a.generateLoadoutObject === 'function') {const o = a.generateLoadoutObject();
if (o && typeof o === 'object' && (('hatId' in o) || ('primaryId' in o))) return o;}} catch (e) {log('equipamiento',e);}
return null;}
function mmSnapshot() {const L = mmLoadout();if (!L) return null;try {
return JSON.parse(JSON.stringify({hatId:L.hatId,stampId:L.stampId,grenadeId:L.grenadeId,meleeId:L.meleeId,primaryId:L.primaryId,secondaryId:L.secondaryId }));
} catch (e) {return null;}}
function mmDefault(kind,cur,owned) {if (kind === 'hatId' || kind === 'stampId') return null;const it = mmItem(cur);if (!it) return cur;
const ty = mmTypeOf(it),cl = mmClassOf(it);let best = null;owned.forEach((id) => {const o = mmItem(id);
if (!o || mmTypeOf(o) !== ty || mmClassOf(o) !== cl) return;if (best === null || id < best) best = id;});return best === null ? cur :best;}
function mmPlan(L,owned) {const snap = MM.snap || {},plan = [];const bad = (id) => typeof id === 'number' && id > 0 && !owned.has(id);
// lo guardado al entrar manda; solo si falta ese dato se quita lo que no tienes
const want = (k,cur,old) => (old !== undefined ? old :(bad(cur) ? mmDefault(k,cur,owned) :cur));
['hatId','stampId','grenadeId','meleeId'].forEach((k) => {const to = want(k,L[k],snap[k]);if (to !== L[k]) plan.push({kind:k,idx:-1,cur:L[k],to });});
['primaryId','secondaryId'].forEach((k) => {if (!Array.isArray(L[k])) return;
L[k].forEach((v,i) => {const to = want(k,v,snap[k] && snap[k][i]);if (to !== v) plan.push({kind:k,idx:i,cur:v,to });});});return plan;}
function mmRestore() {const a = mmAcc(),L = mmLoadout(),owned = mmOwned();if (!a || !L || !owned) return -1;
const plan = mmPlan(L,owned).filter((p) => p.to !== p.cur);if (!plan.length) return 0;
plan.forEach((p) => {if (p.idx >= 0) L[p.kind][p.idx] = p.to;else L[p.kind] = p.to;});
try {if (typeof a.applyLoadoutObject === 'function') a.applyLoadoutObject(L);} catch (e) {log('applyLoadoutObject',e);}
const L2 = mmLoadout();if (L2 && mmPlan(L2,owned).length) {const direct = {hatId:'hatItem',stampId:'stampItem',grenadeId:'grenadeItem',meleeId:'meleeItem' };
plan.forEach((p) => {if (direct[p.kind]) {try {a[direct[p.kind]] = (p.to == null ? null :mmItem(p.to));} catch (e) {} } });}
return plan.length;}
const mmSleep = (ms) => new Promise((r) => setTimeout(r,ms));
const MM_TAB = {hatId:'hat',stampId:'stamp',grenadeId:'grenade',meleeId:'melee',primaryId:'primary',secondaryId:'secondary' };
async function mmClickItem(kind,id) {
  const panel = document.querySelector('#equip_panel_right'); const it = mmItem(id);
  const nm = it && (it.name || it.item_name || it.itemName || it.title);
  const tab = panel && panel.querySelector('.ico_itemtype.type-selector-' + MM_TAB[kind] + ':not(.smm-miss-btn)');
  if (!tab || !nm) { MM.why = !nm ? 'sin nombre para el id ' + id : (panel ? 'sin pestaña ' + MM_TAB[kind] :'sin panel de inventario'); return false; }
  tab.click(); await mmSleep(170); const key = norm(nm); const hs = Array.from(panel.querySelectorAll('#equip_grid .tool-tip h4'));
  for (const h of hs) {
    if (norm(h.textContent) !== key) continue;
    const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
    if (g) { g.click(); await mmSleep(120); MM.why = ''; return true; }
  }
  MM.why = 'no está en la lista (' + hs.length + ' items; busco «' + nm + '»; ej: ' + hs.slice(0,3).map((h) => h.textContent.trim()).join(' | ') + ')';
  return false;
}
function mmRefresh() {const panel = document.querySelector('#equip_panel_right');if (!panel) return;
const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));const cur = icons.find((x) => x.classList.contains('selected'));
const other = icons.find((x) => x !== cur);if (!cur || !other) return;other.click();setTimeout(() => cur.click(),40);}
async function mmRefreshNow(startTab) {const panel = document.querySelector('#equip_panel_right');if (!panel) return;
const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));
const cur = (startTab && startTab.isConnected) ? startTab :(icons.find((x) => x.classList.contains('selected')) || icons[0]);
const other = icons.find((x) => x !== cur);if (!cur || !other) return;other.click();await mmSleep(90);cur.click();await mmSleep(90);
document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));}
function mmEnter() {if (MM.on) return;if (!W.__smmBridge || !W.__smmBridge.patched) {mmToast(t('mmTBridge'));return;}
if (!mmOwned()) {mmToast(t('mmTInv'));return;}
const snap0 = mmSnapshot();if (!snap0) {mmToast(t('mmTNoSave'));return;}
MM.snap = snap0;MM.on = true;MM.hid = 0;W.__smmOwnAll = true;mmToast(t('mmTEntered'));mmRefresh();mmButtonState();}
function mmFixUi() {
  try {
    const e = W.vueApp && W.vueApp.equip, a = mmAcc(), L = mmLoadout();
    if (!e || !a || !L) return 'sin datos';
    const cls = L.classIdx;
    const ids = [L.hatId,L.stampId,L.grenadeId,L.meleeId,Array.isArray(L.primaryId) ? L.primaryId[cls] :null,Array.isArray(L.secondaryId) ? L.secondaryId[cls] :null];
    const eq = ids.map((id) => (id == null ? null :mmItem(id))).filter(Boolean);
    const changed = [];
    ['selectedItem','posingHat','posingStamp','posingGrenade','posingMelee','posingWeapon'].forEach((k) => {
      const cur = e[k]; if (!cur || typeof cur !== 'object') return;
      const to = eq.find((x) => mmTypeOf(x) === mmTypeOf(cur));
      if (to && to.id !== cur.id) {e[k] = to;changed.push(k + ': ' + cur.id + ' → ' + to.id);}
    });
    return changed.length ? changed.join(', ') :'nada que cambiar';
  } catch (x) { return 'error ' + x; }
}
// Pide al juego que vuelva a dibujar el huevo: clic (como una persona) en el objeto que llevas equipado, dentro de la lista actual
async function mmRepaintEgg() {
  try {
    const panel = document.querySelector('#equip_panel_right'); if (!panel || !visibleEl(panel)) return 'inventario cerrado';
    const e = W.vueApp && W.vueApp.equip, L = mmLoadout(); const sel = e && e.selectedItem;
    if (!sel || !L) return 'sin datos';
    const cls = L.classIdx;
    const ids = [L.hatId,L.stampId,L.grenadeId,L.meleeId,Array.isArray(L.primaryId) ? L.primaryId[cls] :null,Array.isArray(L.secondaryId) ? L.secondaryId[cls] :null];
    const to = ids.map((id) => (id == null ? null :mmItem(id))).filter(Boolean).find((x) => mmTypeOf(x) === mmTypeOf(sel));
    if (!to) return 'sin objeto equipado de ese tipo';
    const nm = to.name || to.item_name || to.itemName || to.title; if (!nm) return 'sin nombre';
    const key = norm(nm);
    for (const h of panel.querySelectorAll('#equip_grid .tool-tip h4')) {
      if (norm(h.textContent) !== key) continue;
      const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
      if (g) { g.click(); await mmSleep(150); return 'clic en «' + nm + '» (' + to.id + ')'; }
    }
    return '«' + nm + '» no está en la lista visible';
  } catch (x) { return 'error ' + x; }
}
function mmUiState() {
  try {
    const e = W.vueApp && W.vueApp.equip; if (!e) return 'sin vueApp.equip';
    const f = (v) => { try { if (v == null) return String(v); if (Array.isArray(v)) return '[' + v.map((x) => x && x.id).join(',') + ']'; return v.id !== undefined ? v.id :JSON.stringify(v).slice(0,60); } catch (x) { return '?'; } };
    return ['selectedItem','posingHat','posingStamp','posingWeapon','posingGrenade','posingMelee','equippedPrimary','equippedHat'].map((k) => k + '=' + f(e[k])).join(' · ');
  } catch (x) { return 'error ' + x; }
}
async function mmExit(silent) {
  if (!MM.on || MM.exiting) return; MM.exiting = true;
  const panel = document.querySelector('#equip_panel_right');
  document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));
  const startTab = panel && panel.querySelector('.ico_itemtype.selected:not(.smm-miss-btn)');
  const L = mmLoadout(), owned = mmOwned();
  const plan0 = (L && owned) ? mmPlan(L,owned) : null;
  const nBad = plan0 ? plan0.length : -1;
  MM.log = ['guardado al entrar: ' + JSON.stringify(MM.snap),'al salir: ' + JSON.stringify(L ? {hatId:L.hatId,stampId:L.stampId,grenadeId:L.grenadeId,meleeId:L.meleeId,primaryId:L.primaryId,secondaryId:L.secondaryId } :null),'por restaurar: ' + (plan0 ? JSON.stringify(plan0) :'?'),'visual al salir: ' + mmUiState()];
  MM.on = false; W.__smmOwnAll = false; if (panel) panel.classList.remove('smm-miss-mode');
  // 1) devolver el equipamiento guardado en los datos de la cuenta
  const r = mmRestore(); MM.log.push('restauración de datos: ' + r);
  // 2) applyLoadoutObject refresca la pantalla ANTES de colocar las armas, así que se vuelve a refrescar después
  if (r > 0) {
    const acc = mmAcc();
    try { if (acc && typeof acc.setClass === 'function') { acc.setClass(acc.classIdx); MM.log.push('setClass(' + acc.classIdx + '): ok'); } else MM.log.push('setClass: no existe'); } catch (e) { MM.log.push('setClass: error ' + e); }
    try { if (acc && typeof acc.syncToServer === 'function') { acc.syncToServer(); MM.log.push('syncToServer: ok'); } } catch (e) { MM.log.push('syncToServer: error ' + e); }
  }
  const L4 = mmLoadout(); const left = (L4 && owned) ? mmPlan(L4,owned) : null;
  MM.log.push('quedan por restaurar: ' + (left ? left.length + ' ' + JSON.stringify(left) :'?'));
  MM.log.push('selección visual → ' + mmFixUi());
  MM.snap = null; MM.exiting = false; mmButtonState(); await mmRefreshNow(startTab);
  MM.log.push('selección visual (2) → ' + mmFixUi());
  MM.log.push('repintar huevo → ' + await mmRepaintEgg());
  MM.log.push('visual al terminar: ' + mmUiState());
  if (nBad < 0) { if (!silent) mmToast(t('mmTNoLoadout')); return; }
  if (left && left.length) { mmToast(t('mmTRestoreFail')); return; }
  if (!silent || nBad) mmToast(t('mmTLeft')(nBad));
}
window.addEventListener('beforeunload',() => {if (MM.on) {W.__smmOwnAll = false;mmRestore();} });function mmButtonState() {
const b = document.getElementById('smm-miss-btn');if (b) b.classList.toggle('on',MM.on);}
function mmEnsureButton() {const existing = document.getElementById('smm-miss-btn');if (!settings.miss.on) {if (existing) existing.remove();return;}
const panel = document.querySelector('#equip_panel_right');if (!panel) return;const icons = panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)');
if (!icons.length) return;const first = icons[0],parent = first.parentElement;let b = existing;if (!b || b.parentElement !== parent) {if (b) b.remove();
b = first.cloneNode(false);b.removeAttribute('id');b.className = 'ico_itemtype smm-miss-btn' + (MM.on ? ' on' :'');b.id = 'smm-miss-btn';
b.onclick = (e) => {e.stopPropagation();if (MM.on) mmExit(false);else mmEnter();};parent.appendChild(b);}
b.title = t('mmBtnTitle');const cs = getComputedStyle(parent);if (cs.position === 'static') parent.style.position = 'relative';
if (cs.overflow !== 'visible') parent.style.overflow = 'visible';const pr = parent.getBoundingClientRect(),fr = first.getBoundingClientRect();
b.style.position = 'absolute';b.style.margin = '0';b.style.width = fr.width + 'px';b.style.height = fr.height + 'px';
b.style.left = (fr.left - pr.left - parent.clientLeft - fr.width - 8) + 'px';b.style.top = (fr.top - pr.top - parent.clientTop) + 'px';}
function mmSweep() {mmEnsureButton();if (!MM.on || MM.exiting) return;const panel = document.querySelector('#equip_panel_right');
if (!panel || !visibleEl(panel)) {if (++MM.hid >= 2) mmExit(true);return;}
MM.hid = 0;panel.classList.add('smm-miss-mode');const own = mmOwnedNames();
panel.querySelectorAll('#equip_grid .tool-tip h4').forEach((h) => {
const item = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);if (!item) return;
item.classList.toggle('smm-miss-hide',!!(own && own.has(norm(h.textContent))));});}
setInterval(() => {try {mmSweep();} catch (e) {log('faltantes',e);} },300);function mmDiagText() {const out = [],ids = mmOwned(),L = mmLoadout();out.push('versión del script: 3.13.7');out.push('estado visual del inventario: ' + mmUiState());if (MM.log && MM.log.length) {out.push('— última restauración —');MM.log.forEach((x) => out.push(x));out.push('———');}
out.push('parche: ' + JSON.stringify(W.__smmBridge || null) + ' · modo: ' + (MM.on ? 'activo' :'apagado'));
out.push('inventario real: ' + (ids ? ids.size + ' · ' + Array.from(ids).slice(0,8).join(',') :'no capturado'));
out.push('equipamiento (generateLoadoutObject): ' + (L ? JSON.stringify(L).slice(0,500) :'NO ENCONTRADO'));
try {const a1 = mmAcc();['applyLoadoutObject','generateLoadoutObject'].forEach((k) => {out.push(k + ': ' + (a1 && typeof a1[k] === 'function' ? String(a1[k]).replace(/\s+/g,' ').slice(0,700) :'NO EXISTE'));});} catch (e) {}
try {const a2 = mmAcc();['tryEquipItem','setClass','syncToServer'].forEach((k) => {out.push(k + ': ' + (a2 && typeof a2[k] === 'function' ? String(a2[k]).replace(/\s+/g,' ').slice(0,500) :'NO EXISTE'));});} catch (e) {}
try {const v0 = W.vueApp;['showItem','autoSelectItem','showItemOnEquipScreen','equipSwitchTo'].forEach((k) => {out.push('vueApp.' + k + ': ' + (v0 && typeof v0[k] === 'function' ? String(v0[k]).replace(/\s+/g,' ').slice(0,500) :'NO EXISTE'));});} catch (e) {}
try {const v = W.vueApp;if (v) {out.push('vueApp claves: ' + Object.keys(v).filter((k) => /equip|item|loadout|inventory/i.test(k)).slice(0,40).join(', '));
if (v.equip && typeof v.equip === 'object') out.push('vueApp.equip claves: ' + Object.keys(v.equip).slice(0,60).join(', '));} else out.push('vueApp: no existe');} catch (e) {}
try {if (MM.snap) {const nm = (id) => {const it = mmItem(id);return it ? (it.name || it.item_name || it.itemName || it.title) :'?';};
out.push('guardado (nombres): ' + ['hatId','stampId','grenadeId','meleeId'].map((k) => k + '=' + nm(MM.snap[k])).join(' · '));}} catch (e) {}
try {const a0 = mmAcc();if (a0 && typeof a0.getEquippedItems === 'function') out.push('getEquippedItems: ' + JSON.stringify(a0.getEquippedItems()).slice(0,300));} catch (e) {out.push('getEquippedItems: error ' + e);}
try {const a = W.extern && W.extern.account;out.push('extern.account claves: ' + (a ? Object.keys(a).slice(0,60).join(', ') :'(no existe)'));if (a) {
const fn = [];let o = a,d = 0;while (o && d++ < 3) {
Object.getOwnPropertyNames(o).forEach((k) => {try {if (typeof a[k] === 'function' && /loadout|equip|item|save|sync/i.test(k)) fn.push(k);} catch (e) {} });
o = Object.getPrototypeOf(o);}
out.push('extern.account funciones: ' + Array.from(new Set(fn)).slice(0,40).join(', '));}} catch (e) {}
try {const id = ids && Array.from(ids)[0];const it = id && mmItem(id);out.push('item de ejemplo: ' + (it ? JSON.stringify(it).slice(0,400) :'(ninguno)'));} catch (e) {}
const panel = document.querySelector('#equip_panel_right');if (panel) {
const sel = Array.from(panel.querySelectorAll('#equip_grid [class*="select" i], #equip_grid [class*="equip" i], #equip_grid [class*="active" i]')).slice(0,3);
out.push('seleccionados en la lista: ' + sel.length);sel.forEach((e) => out.push(e.outerHTML.slice(0,500)));
const g = panel.querySelector('#equip_grid .grid-item');out.push('primer item de la lista: ' + (g ? g.outerHTML.slice(0,500) :'(ninguno)'));
const tab = panel.querySelector('.ico_itemtype:not(.smm-miss-btn)');
out.push('primer icono: ' + (tab ? tab.outerHTML.slice(0,300) + ' | padre: ' + tab.parentElement.className :'(ninguno)'));}
return out.join('\n');}
function mmDiagUpdate() {if (!MM.diagEl || !missWin.isOpen()) return;const br = W.__smmBridge;const ids = mmOwned();
MM.diagEl.textContent = t('mmBridge') + ': ' + (br ? (br.patched ? t('mmApplied') :t('mmNotApplied')) :t('mmNotInstalled'))
+ ' · ' + t('mmInv') + ': ' + (ids ? ids.size :t('mmNo'))
+ ' · ' + t('mmLoad') + ': ' + (mmLoadout() ? t('mmYes') :t('mmNo'))
+ ' · ' + t('mmMode') + ': ' + (MM.on ? t('mmOn') :t('mmOff'));}
setInterval(mmDiagUpdate,500);const missWin = createModuleWindow('miss','modMiss',(body,A) => {const REAL = body;if (A) body = document.createElement('div');const o = settings.miss;const toggleRow = (label,key) => {
const row = el('div','sw-row');row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));
row.onclick = () => {o[key] = !o[key];saveSettings();mmEnsureButton();missWin.render();};return row;};body.appendChild(toggleRow(t('mmBtnOn'),'on'));

if (!A) {body.appendChild(diagBox(mmDiagText));body.appendChild(el('div','sw-note',t('mmNote')));return;}body = REAL;body.appendChild(el('div','sw-sec',t('mmDiag')));MM.diagEl = el('div','sw-note');body.appendChild(MM.diagEl);mmDiagUpdate();const box = el('div','sw-box');
const btns = el('div','sw-btns');btns.style.marginTop = '0';const exit = el('button','sw-btn',t('mmExitNow'));exit.onclick = () => mmExit(false);
btns.appendChild(exit);box.appendChild(btns);body.appendChild(box);body.appendChild(diagBox(mmDiagText));body.appendChild(el('div','sw-note',t('mmNote')));});
Object.assign(I18N.es,{modStamp:'Cambiar estampa',stpId:'ID de la estampa',stpMine:'La que llevo',stpPick:'Elegir imagen…',stpPad:'Margen transparente',
stpApply:'Aplicar y recargar',stpActive:'Cambios activos',stpNoRead:'No pude leer tu estampa; escribe el ID.',stpIdBad:'Escribe el ID de la estampa (solo números).',
stpNoImg:'Primero elige una imagen.',stpReady:(n) => 'Imagen lista: ' + n,stpBadImg:'No pude leer esa imagen.',stpNoSave:'No se pudo guardar (almacenamiento lleno o bloqueado).',
stpRemove:'Quitar y recargar',stpStamp:(id) => 'Estampa ' + id,
stpNote:'Solo lo ves tú: los demás jugadores siguen viendo la estampa original. El margen transparente evita la raya vertical en el huevo (si la ves, súbelo). Tras aplicar se recarga la página; la imagen queda guardada en este navegador. No cambia las miniaturas de la lista del inventario.'});
Object.assign(I18N.en,{modStamp:'Swap stamp',stpId:'Stamp ID',stpMine:'Mine',stpPick:'Choose image…',stpPad:'Transparent margin',
stpApply:'Apply and reload',stpActive:'Active swaps',stpNoRead:'I couldn’t read your stamp; type the ID.',stpIdBad:'Type the stamp ID (numbers only).',
stpNoImg:'Choose an image first.',stpReady:(n) => 'Image ready: ' + n,stpBadImg:'I couldn’t read that image.',stpNoSave:'Couldn’t save (storage full or blocked).',
stpRemove:'Remove and reload',stpStamp:(id) => 'Stamp ' + id,
stpNote:'Only you see it: other players still see the original stamp. The transparent margin prevents the vertical line on the egg (raise it if you see it). The page reloads after applying; the image is saved in this browser. It does not change the thumbnails in the inventory list.'});
const STPN = {img:null,pad:8,id:'',msg:'',err:false };const STP_SIZE = 256;
const stampWin = createModuleWindow('stamp','modStamp',(body) => {
  const wrap = el('div','sw-scroll');body.appendChild(wrap);
  const say = (m,err) => {STPN.msg = m;STPN.err = !!err;stampWin.render();};
  // ID de la estampa
  const idRow = el('div','sw-row static');idRow.appendChild(el('span','',t('stpId')));
  const idIn = el('input','sw-input');idIn.type = 'text';idIn.placeholder = '2002';idIn.value = STPN.id;idIn.style.cssText = 'width:70px;flex:none;margin:0 6px';
  idIn.oninput = () => {STPN.id = idIn.value.trim();};idRow.appendChild(idIn);
  const mine = el('button','sw-btn',t('stpMine'));mine.style.flex = 'none';
  mine.onclick = () => {const a = mmAcc();const id = a && a.stampItem && a.stampItem.id;if (id) {STPN.id = String(id);STPN.msg = '';stampWin.render();} else say(t('stpNoRead'),true);};
  idRow.appendChild(mine);wrap.appendChild(idRow);
  if (!STPN.id) {const a0 = mmAcc();const id0 = a0 && a0.stampItem && a0.stampItem.id;if (id0) {STPN.id = String(id0);idIn.value = STPN.id;}}
  // elegir imagen
  const file = el('input');file.type = 'file';file.accept = 'image/*';file.style.display = 'none';
  const pickBox = el('div','sw-box');const pb = el('div','sw-btns');const pick = el('button','sw-btn',t('stpPick'));pick.onclick = () => file.click();
  pb.appendChild(pick);pickBox.appendChild(pb);pickBox.appendChild(file);wrap.appendChild(pickBox);
  // margen transparente
  const range = el('div','sw-range');const head = el('div','sw-range-head');head.appendChild(el('span','',t('stpPad')));const val = el('b','',STPN.pad + '%');head.appendChild(val);
  const inp = el('input');inp.type = 'range';inp.min = '0';inp.max = '25';inp.step = '1';inp.value = String(STPN.pad);range.appendChild(head);range.appendChild(inp);wrap.appendChild(range);
  // vista previa
  const cv = el('canvas');cv.width = cv.height = STP_SIZE;
  cv.style.cssText = 'display:block;margin:8px auto;width:120px;height:120px;border-radius:6px;background:repeating-conic-gradient(#8a8f98 0% 25%,#6c7179 0% 50%) 50%/16px 16px;';
  wrap.appendChild(cv);
  const draw = () => {
    const c = cv.getContext('2d');c.clearRect(0,0,STP_SIZE,STP_SIZE);const img = STPN.img;if (!img) return;
    const p = STPN.pad / 100,box = STP_SIZE * (1 - 2 * p),k = Math.min(box / img.width,box / img.height),w = img.width * k,h = img.height * k;
    c.imageSmoothingEnabled = true;c.imageSmoothingQuality = 'high';c.drawImage(img,(STP_SIZE - w) / 2,(STP_SIZE - h) / 2,w,h);
    // el borde exterior siempre transparente: así el juego no estira un píxel y no sale la raya en el huevo
    c.clearRect(0,0,STP_SIZE,2);c.clearRect(0,STP_SIZE - 2,STP_SIZE,2);c.clearRect(0,0,2,STP_SIZE);c.clearRect(STP_SIZE - 2,0,2,STP_SIZE);
  };
  inp.oninput = () => {STPN.pad = parseInt(inp.value,10);val.textContent = STPN.pad + '%';draw();};
  file.onchange = () => {
    const f = file.files && file.files[0];if (!f) return;const r = new FileReader();
    r.onload = () => {const im = new Image();im.onload = () => {STPN.img = im;say(t('stpReady')(f.name),false);};im.onerror = () => say(t('stpBadImg'),true);im.src = r.result;};
    r.readAsDataURL(f);
  };
  draw();
  // aplicar
  const ab = el('div','sw-btns');const apply = el('button','sw-btn',t('stpApply'));
  apply.onclick = () => {
    const id = STPN.id.trim();
    if (!/^\d+$/.test(id)) return say(t('stpIdBad'),true);
    if (!STPN.img) return say(t('stpNoImg'),true);
    STP.stamps[id] = cv.toDataURL('image/png');
    if (!stpSave()) {delete STP.stamps[id];return say(t('stpNoSave'),true);}
    W.location.reload();
  };
  ab.appendChild(apply);wrap.appendChild(ab);
  if (STPN.msg) wrap.appendChild(el('div',STPN.err ? 'sw-err' :'sw-note',STPN.msg));
  // cambios activos
  const ids = Object.keys(STP.stamps);
  if (ids.length) {
    wrap.appendChild(el('div','sw-sec',t('stpActive')));
    ids.forEach((id) => {
      const row = el('div','sw-row static');const th = el('img');th.src = STP.stamps[id];th.style.cssText = 'width:24px;height:24px;border-radius:4px;margin-right:8px;background:#444;';
      row.appendChild(th);row.appendChild(el('span','sw-snd',t('stpStamp')(id)));
      const x = el('button','sw-x2','✕');x.title = t('stpRemove');x.onclick = () => {delete STP.stamps[id];stpSave();W.location.reload();};
      row.appendChild(x);wrap.appendChild(row);
    });
  }
  wrap.appendChild(el('div','sw-note',t('stpNote')));
});
registerModule({id:'stamp',category:{id:'inv',order:3,label:() => t('catInv') },name:() => t('modStamp'),isOpen:() => stampWin.isOpen(),toggle:() => stampWin.toggle()});
registerModule({id:'miss',category:{id:'inv',order:3,label:() => t('catInv') },name:() => t('modMiss'),isOpen:() => missWin.isOpen(),
toggle:() => missWin.toggle()});Object.assign(I18N.es,{modEmote:'Emotes rápidos',emOn:'Activar emotes rápidos',
emDirect:'Pulsar la tecla del emote directamente (sin abrir el menú)',emMenuKey:'Tecla del menú',emPress:'pulsa una tecla…',emSecs:'Duración',
emSlots:'Emotes (tecla → emoji)',emAdd:'＋ Añadir emote',emNoH:'La tecla H está reservada para el menú del script.',emMenuTitle:'Emotes',
emNote:'Se muestra junto a tu nombre en la lista de jugadores y solo lo ves tú: los demás jugadores no lo ven. Con el menú abierto, las teclas no llegan al juego. En modo directo elige teclas que el juego no use (los números cambian de arma).'
});Object.assign(I18N.en,{modEmote:'Quick emotes',emOn:'Enable quick emotes',emDirect:'Press the emote key directly (without opening the menu)',
emMenuKey:'Menu key',emPress:'press a key…',emSecs:'Duration',emSlots:'Emotes (key → emoji)',emAdd:'＋ Add emote',
emNoH:'The H key is reserved for the script menu.',emMenuTitle:'Emotes',
emNote:'It shows next to your name in the player list and only you can see it: other players can’t. While the menu is open, keys don’t reach the game. In direct mode pick keys the game doesn’t use (numbers switch weapons).'
});Object.assign(I18N.es,{emChat:'Enviar el emote también al chat de la partida',emChatEnc:'Enviarlo como código &#…; (recomendado)',
  emChatOk:'Enviado al chat.',emChatFail:'No se pudo enviar al chat: el juego no aceptó el Enter simulado.',
  emChatNo:'No encontré el chat (solo funciona dentro de una partida).',
  emNote:'El emote aparece a la derecha de tu nombre en la lista de jugadores y solo tú lo ves ahí. Si activas el envío al chat, los demás también ven el emoji en el chat. Con el menú abierto, las teclas no llegan al juego. En modo directo elige teclas que el juego no use (los números cambian de arma).'});
Object.assign(I18N.en,{emChat:'Also send the emote to the match chat',emChatEnc:'Send it as &#…; code (recommended)',
  emChatOk:'Sent to chat.',emChatFail:'Could not send to chat: the game didn’t accept the simulated Enter.',
  emChatNo:'Chat not found (only works inside a match).',
  emNote:'The emote shows to the right of your name in the player list and only you see it there. If chat sending is on, everyone else also sees the emoji in the chat. While the menu is open, keys don’t reach the game. In direct mode pick keys the game doesn’t use (numbers switch weapons).'});
Object.assign(I18N.es,{emChatFmt:'Formato en el chat',emFmtRaw:'Emoji',emFmtEnt:'Código &#…;',emFmtTxt:'Texto :)'});
Object.assign(I18N.en,{emChatFmt:'Chat format',emFmtRaw:'Emoji',emFmtEnt:'&#…; code',emFmtTxt:'Text :)'});
const EM = {menuOpen:false,panel:null,closeT:0,capture:null,msg:'',sel:0,badge:null,float:null,cur:null };const emStyle = document.createElement('style');
emStyle.textContent = ` #smm-emote-menu { position:fixed; left:50%; bottom:110px; transform:translateX(-50%); z-index:2147483646; display:none; gap:6px; align-items:stretch; padding:8px 10px; background:rgba(27,27,27,.94); color:#fff; border:1px solid #333; border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.5); font:600 12px 'Segoe UI',Arial,sans-serif; user-select:none; } #smm-emote-menu .em-title { align-self:center; color:#888; font-size:10px; letter-spacing:.8px; text-transform:uppercase; margin-right:4px; } #smm-emote-menu .em-slot { display:flex; flex-direction:column; align-items:center; min-width:44px; padding:4px 8px; border-radius:8px; background:#222; cursor:pointer; } #smm-emote-menu .em-slot:hover { background:#2d2d2d; } #smm-emote-menu .em-slot b { font-size:10px; color:#4a9eff; text-transform:uppercase; } #smm-emote-menu .em-slot span { font-size:24px; line-height:1.25; } .smm-emote-badge { display:inline-block; margin-left:6px; font-size:1.3em; line-height:1; vertical-align:middle; animation:smm-em-pop .25s ease-out; -webkit-text-fill-color:initial; color:initial; text-shadow:none; } @keyframes smm-em-pop { from { transform:scale(.3); opacity:0; } to { transform:scale(1); opacity:1; } } #smm-emote-float { position:fixed; left:50%; bottom:150px; transform:translateX(-50%); z-index:2147483646; display:none; font-size:46px; line-height:1; pointer-events:none; filter:drop-shadow(0 2px 4px rgba(0,0,0,.6)); animation:smm-em-pop .25s ease-out; } `;
(document.head || document.documentElement).appendChild(emStyle);
const emStyle2 = document.createElement('style');
emStyle2.textContent = ` #smm-emote-tag { position:fixed; z-index:2147483645; display:none; pointer-events:none; line-height:1; filter:drop-shadow(0 1px 2px rgba(0,0,0,.55)); } .em-grid { display:grid; grid-template-columns:1fr 1fr; } .em-cell { display:flex; align-items:center; gap:6px; padding:5px 10px; border-bottom:1px solid #1e1e1e; } .em-cell:nth-child(odd) { border-right:1px solid #1e1e1e; } .em-cell .sw-input { width:58px; padding:3px 4px; text-align:center; font-size:18px; } .em-cell .sw-btn { flex:1; min-width:0; } `;
(document.head || document.documentElement).appendChild(emStyle2);
const emNorm = (k) => (typeof k === 'string' && k.length === 1 ? k.toLowerCase() :k);
const emLabel = (k) => (!k ? '–' :(k.length === 1 ? k.toUpperCase() :(k === ' ' ? 'Space' :k)));function emEnsurePanel() {
if (EM.panel || !document.body) return;EM.panel = el('div');EM.panel.id = 'smm-emote-menu';document.body.appendChild(EM.panel);EM.float = el('div');
EM.float.id = 'smm-emote-float';document.body.appendChild(EM.float);}
function emRenderPanel() {emEnsurePanel();if (!EM.panel) return;EM.panel.innerHTML = '';EM.panel.appendChild(el('div','em-title',t('emMenuTitle')));
settings.emote.slots.forEach((s) => {if (!s.emoji) return;const d = el('div','em-slot');d.appendChild(el('b','',emLabel(s.key)));
d.appendChild(el('span','',s.emoji));d.onclick = () => emFire(s);EM.panel.appendChild(d);});}
function emSetMenu(v) {emEnsurePanel();if (!EM.panel) return;EM.menuOpen = v;clearTimeout(EM.closeT);
if (v) {emRenderPanel();EM.panel.style.display = 'flex';EM.closeT = setTimeout(() => emSetMenu(false),8000);}else EM.panel.style.display = 'none';}
function emMyNameEl() {const o = settings.names,myName = nmsOwnName();for (const n of nmsQuery(o.nameSel)) {
if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) continue;let me = false;try {me = !!n.closest(o.meSel);} catch (e) {}
if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;if (me) return n;}
return null;}
const EMX_KEY = 'smmEmoteX_v1';
const EMX = (function () {
  const d = {chat:true,mode:'raw'};
  try {
    const r = JSON.parse(localStorage.getItem(EMX_KEY));
    if (r && typeof r === 'object') {
      if (typeof r.chat === 'boolean') d.chat = r.chat;
      if (['raw','ent','text'].indexOf(r.mode) !== -1) d.mode = r.mode;
    }
  } catch (e) {}
  return d;
})();
const emxSave = () => { try { localStorage.setItem(EMX_KEY,JSON.stringify(EMX)); } catch (e) {} };
// Equivalentes en texto por si el chat no deja pasar emojis
const EM_TEXT = {'🤑':'$_$','💀':'x_x','👍':'(y)','🤡':':o)','👀':'o_o','😀':':D','😂':'XD','😎':'B)','🥳':'\\o/','😈':'>:)','👑':'<|:)',
  '🔥':'(fire)','⭐':'(*)','❤':'<3','🥚':'(egg)','🐔':'(chick)','🐣':'(chick)','🎯':'(+)','💎':'<>','⚡':'(!)','🌈':'(rainbow)','🍀':'(clover)',
  '🎮':'(game)','👻':'(boo)','🤖':'[bot]','🦄':'(unicorn)','🐱':':3','🍳':'(egg)','🙂':':)'};
function emChatText(emoji) {
  if (EMX.mode === 'ent') return encodeEmojis(emoji);
  if (EMX.mode === 'text') return EM_TEXT[emoji.replace(/\uFE0F/g,'')] || ':)';
  return emoji;
}
function emTag() {
  if (EM.tag || !document.body) return EM.tag;
  EM.tag = el('div'); EM.tag.id = 'smm-emote-tag'; document.body.appendChild(EM.tag);
  return EM.tag;
}
function emClear() {
  EM.cur = null;
  if (EM.tag) EM.tag.style.display = 'none';
  if (EM.float) EM.float.style.display = 'none';
}
function emSetVal(inp,v) {
  try { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(inp,v); } catch (e) { inp.value = v; }
  inp.dispatchEvent(new Event('input',{bubbles:true}));
}
function emKey(inp,type) {
  const ev = new KeyboardEvent(type,{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true});
  ['keyCode','which'].forEach((k) => { try { Object.defineProperty(ev,k,{get:() => 13}); } catch (e) {} });
  inp.dispatchEvent(ev);
}
function emSendChat(emoji) {
  if (!EMX.chat) return;
  const inp = document.getElementById('chatIn');
  if (!inp || getComputedStyle(inp).display === 'none') { EM.chatMsg = t('emChatNo'); if (emoteWin.isOpen()) emoteWin.render(); return; }
  const text = emChatText(emoji);
  try {
    inp.dispatchEvent(new MouseEvent('click',{bubbles:true}));   // extern.startChat(event)
    inp.focus();
    emSetVal(inp,text);
    emKey(inp,'keydown'); emKey(inp,'keypress'); emKey(inp,'keyup');
    setTimeout(() => {
      if (inp.value === text) {
        try {
          if (W.extern && typeof W.extern.onChatKeyDown === 'function') {
            W.extern.onChatKeyDown({key:'Enter',code:'Enter',keyCode:13,which:13,target:inp,currentTarget:inp,
              preventDefault() {},stopPropagation() {}});
          }
        } catch (e) { log('chat',e); }
      }
      setTimeout(() => {
        if (inp.value === text) { EM.chatMsg = t('emChatFail'); emSetVal(inp,''); } else EM.chatMsg = t('emChatOk') + ' «' + text + '»';
        if (document.activeElement === inp) inp.blur();   // extern.stopChat(event)
        if (emoteWin.isOpen()) emoteWin.render();
      },120);
    },150);
  } catch (e) { log('chat',e); EM.chatMsg = t('emChatFail'); if (emoteWin.isOpen()) emoteWin.render(); }
}
function emFire(slot) {
  emSetMenu(false);
  if (!slot || !slot.emoji) return;
  emClear();
  EM.cur = {emoji:slot.emoji,until:Date.now() + settings.emote.secs * 1000};
  emKeep();
  emSendChat(slot.emoji);
}
function emKeep() {
  if (!EM.cur) return;
  if (Date.now() > EM.cur.until) { emClear(); return; }
  const n = emMyNameEl();
  const r = n ? n.getBoundingClientRect() : null;
  if (r && r.width > 0 && r.height > 0) {
    // etiqueta flotante, aparte de la caja del nombre, justo a su derecha
    const tag = emTag();
    if (EM.float) EM.float.style.display = 'none';
    if (tag) {
      const fs = Math.max(16,Math.min(34,r.height * 1.2));
      if (tag.textContent !== EM.cur.emoji) tag.textContent = EM.cur.emoji;
      tag.style.fontSize = fs + 'px';
      tag.style.left = Math.min(r.right + 6,window.innerWidth - fs - 6) + 'px';
      tag.style.top = (r.top + r.height / 2 - fs / 2) + 'px';
      tag.style.display = 'block';
    }
    return;
  }
  if (EM.tag) EM.tag.style.display = 'none';
  emEnsurePanel();
  if (EM.float) { EM.float.textContent = EM.cur.emoji; EM.float.style.display = 'block'; }
}
setInterval(() => {try {emKeep();} catch (e) {log('emote',e);} },100);document.addEventListener('keydown',(e) => {const o = settings.emote;if (EM.capture) {
e.preventDefault();e.stopImmediatePropagation();const k = e.key;if (['Shift','Control','Alt','Meta','CapsLock'].indexOf(k) !== -1) return;
const cap = EM.capture;EM.capture = null;EM.msg = '';if (k !== 'Escape') {if (emNorm(k) === 'h') EM.msg = t('emNoH');
else if (cap.type === 'menu') o.menuKey = emNorm(k);else if (o.slots[cap.i]) o.slots[cap.i].key = emNorm(k);saveSettings();}
emoteWin.render();return;}
if (!o.on || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;const tg = e.target;
if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;const k = emNorm(e.key);
const stop = () => {e.preventDefault();e.stopImmediatePropagation();};if (k === emNorm(o.menuKey)) {stop();emSetMenu(!EM.menuOpen);return;}
if (EM.menuOpen) {if (k === 'Escape') {stop();emSetMenu(false);return;}
const s = o.slots.find((x) => x.key && emNorm(x.key) === k);if (s) {stop();emFire(s);}
return;}
if (o.direct) {const s = o.slots.find((x) => x.key && emNorm(x.key) === k);if (s) {stop();emFire(s);}}},true);
const emoteWin = createModuleWindow('emote','modEmote',(body,A) => {const REAL = body;if (A) body = document.createElement('div');const o = settings.emote;const toggleRow = (label,key) => {const row = el('div','sw-row');
row.appendChild(el('span','',label));row.appendChild(el('div','sw-check' + (o[key] ? ' on' :'')));
row.onclick = () => {o[key] = !o[key];saveSettings();emoteWin.render();};return row;};body.appendChild(toggleRow(t('emOn'),'on'));
body.appendChild(toggleRow(t('emDirect'),'direct'));
const cRow = el('div','sw-row');cRow.appendChild(el('span','',t('emChat')));cRow.appendChild(el('div','sw-check' + (EMX.chat ? ' on' :'')));
cRow.onclick = () => {EMX.chat = !EMX.chat;emxSave();emoteWin.render();};body.appendChild(cRow);
const fRow = el('div','sw-row static');fRow.appendChild(el('span','',t('emChatFmt')));const fb = el('div','sw-btns');fb.style.margin = '0';
[['raw',t('emFmtRaw')],['ent',t('emFmtEnt')],['text',t('emFmtTxt')]].forEach(([k,label]) => {
const b = el('button','sw-btn' + (EMX.mode === k ? ' on' :''),label);b.onclick = () => {EMX.mode = k;emxSave();emoteWin.render();};fb.appendChild(b);});
fRow.appendChild(fb);body.appendChild(fRow);
if (EM.chatMsg) body.appendChild(el('div','sw-note',EM.chatMsg));
const mRow = el('div','sw-row static');mRow.appendChild(el('span','',t('emMenuKey')));
const mBtn = el('button','sw-btn',(EM.capture && EM.capture.type === 'menu') ? t('emPress') :emLabel(o.menuKey));
mBtn.onclick = () => {EM.capture = {type:'menu' };EM.msg = '';emoteWin.render();};mRow.appendChild(mBtn);body.appendChild(mRow);
const range = el('div','sw-range');const head = el('div','sw-range-head');head.appendChild(el('span','',t('emSecs')));const val = el('b','',o.secs + ' s');
head.appendChild(val);const input = el('input');input.type = 'range';input.min = '1';input.max = '8';input.step = '1';input.value = String(o.secs);
input.oninput = () => {o.secs = parseInt(input.value,10);val.textContent = o.secs + ' s';};input.onchange = () => saveSettings();
range.appendChild(head);range.appendChild(input);body.appendChild(range);if (!A) {body.appendChild(el('div','sw-note',t('emNote')));return;}body = REAL;body.appendChild(el('div','sw-sec',t('emSlots')));const inputs = [];const slotGrid = el('div','em-grid');body.appendChild(slotGrid);
o.slots.forEach((s,i) => {const row = el('div','em-cell');
const kb = el('button','sw-btn',(EM.capture && EM.capture.type === 'slot' && EM.capture.i === i) ? t('emPress') :emLabel(s.key));kb.style.minWidth = '0';
kb.onclick = () => {EM.capture = {type:'slot',i };EM.msg = '';emoteWin.render();};const em = el('input','sw-input');
em.type = 'text';em.spellcheck = false;em.value = s.emoji;em.style.cssText = '';em.onfocus = () => {EM.sel = i;};
em.oninput = () => {s.emoji = Array.from(em.value).slice(0,4).join('');saveSettings();if (EM.menuOpen) emRenderPanel();};inputs.push(em);
const x = el('button','sw-x2','✕');x.onclick = () => {o.slots.splice(i,1);saveSettings();emoteWin.render();};
row.appendChild(em);row.appendChild(kb);row.appendChild(x);slotGrid.appendChild(row);});const addRow = el('div','sw-row static');
const add = el('button','sw-btn',t('emAdd'));add.onclick = () => {if (o.slots.length >= 9) return;
const free = '123456789'.split('').find((d) => !o.slots.some((x) => x.key === d)) || '';o.slots.push({key:free,emoji:'🙂' });saveSettings();emoteWin.render();};
addRow.appendChild(add);body.appendChild(addRow);const box = el('div','sw-box');const grid = el('div','sw-emos');grid.style.marginTop = '0';
QUICK_EMOJIS.forEach((q) => {const b = el('button','sw-emo',q);b.onclick = () => {const i = Math.min(EM.sel,o.slots.length - 1);if (i < 0) return;
o.slots[i].emoji = q;if (inputs[i]) inputs[i].value = q;saveSettings();if (EM.menuOpen) emRenderPanel();};grid.appendChild(b);});box.appendChild(grid);
body.appendChild(box);if (EM.msg) body.appendChild(el('div','sw-err',EM.msg));body.appendChild(el('div','sw-note',t('emNote')));});registerModule({id:'emote',
category:{id:'emoji',order:2,label:() => t('catEmoji') },name:() => t('modEmote'),isOpen:() => emoteWin.isOpen(),toggle:() => emoteWin.toggle()});
const TH_PARTS = [
  {id:'win',img:true,rec:'1000×700'},{id:'head'},{id:'box'},{id:'panel',img:true,rec:'800×500'},
  {id:'btnBlue'},{id:'btnRed'},{id:'btnYolk'},{id:'btnGreen'},{id:'tab'},{id:'nav'},
  {id:'textBlue'},{id:'textWhite'},{id:'textYellow'},{id:'card'},{id:'invIcon'},{id:'shadow'},{id:'scroll'},{id:'app',img:true,rec:'1920×1080'}];

// Selectores por defecto de las partes con fondo (editables en "Avanzado")
const TH_SELD = {win:'.popup_window',head:'.bg_blue3',box:'.bg_blue2',panel:'.bg_blue6, .bg_blue5',card:'.media-item, .news_item',app:'#app'};

// Ajustes extra del tema (guardados aparte para no tocar loadSettings)
const TX_KEY = 'smmThemeX_v1';
const TX = (function () {
  const d = {op:{},fit:'cover',sel:{},raw:false};
  try {
    const r = JSON.parse(localStorage.getItem(TX_KEY));
    if (r && typeof r === 'object') {
      if (r.op && typeof r.op === 'object') Object.keys(r.op).slice(0,20).forEach((k) => {
        const v = r.op[k]; if (/^\w{1,12}$/.test(k) && typeof v === 'number' && v >= 0 && v <= 100) d.op[k] = Math.round(v); });
      if (['cover','contain','stretch'].indexOf(r.fit) !== -1) d.fit = r.fit;
      if (r.sel && typeof r.sel === 'object') Object.keys(r.sel).slice(0,20).forEach((k) => {
        if (/^\w{1,12}$/.test(k) && typeof r.sel[k] === 'string') d.sel[k] = r.sel[k].slice(0,200); });
      if (r.raw === true) d.raw = true;
    }
  } catch (e) {}
  return d;
})();
function txSave() { try { localStorage.setItem(TX_KEY,JSON.stringify(TX)); } catch (e) {} }
const thSel = (id) => TX.sel[id] || TH_SELD[id] || '';

const TH_STR = {
  es:{mod:'Custom theme',title:'Custom theme',close:'Cerrar',on:'Tema activado',off:'Tema desactivado',presets:'Temas rápidos',
    original:'Original',reset:'Restablecer todo',png:'Imagen PNG…',rmImg:'Quitar imagen',rmCol:'Quitar color',
    big:'Imagen muy grande (máx. 4 MB).',bad:'No se pudo leer esa imagen.',pick:'Haz clic para elegir el color',
    expName:'Nombre del tema',expDl:'Descargar como script',expCopy:'Copiar script',
    expEmpty:'Aún no hay nada que exportar: elige algún color o imagen.',
    expDone:(mb) => 'Script descargado (' + mb + ' MB). Impórtalo en Tampermonkey (Utilidades → Importar) o aquí con «Importar tema».',
    expCopied:'Script copiado. Pégalo en un script nuevo de Tampermonkey.',expFail:'No se pudo crear el script.',
    fit:'Ajuste de las imágenes',fitCover:'Cubrir',fitContain:'Contener',fitStretch:'Estirar',
    opac:'Opacidad de la imagen',rec:'Recomendado',
    imp:'Importar tema…',impPaste:'Pegar tema',impDone:'Tema importado.',
    impRaw:'Tema de terceros importado como capa de CSS (no editable). Puedes quitarlo abajo.',
    impFail:'No se pudo leer ese tema.',impUnsafe:'El tema trae CSS no permitido (enlaces externos o @import).',
    rmRaw:'Quitar tema importado',adv:'Avanzado',selTitle:'Selectores CSS de cada parte',selReset:'Restablecer selectores',
    detect:'Detectar clases del juego',
    note:'Haz clic en el ejemplo de cada fila para elegir el color. Las imágenes se guardan en este navegador. Solo cambia lo que ves tú.',
    parts:{win:'Ventanas',head:'Encabezados de ventana',box:'Cajas interiores',panel:'Paneles',btnBlue:'Botones azules',
      btnRed:'Botones rojos',btnYolk:'Botones amarillos',btnGreen:'Botones verdes',tab:'Pestañas (grandes y pequeñas)',
      nav:'Barra de navegación',textBlue:'Texto azul',card:'Tarjetas de noticias',textWhite:'Texto blanco y títulos',textYellow:'Texto amarillo',invIcon:'Inventario: iconos y selectores',shadow:'Sombras',scroll:'Barras de desplazamiento',app:'Fondo de todos los menús'}},
  en:{mod:'Custom theme',title:'Custom theme',close:'Close',on:'Theme on',off:'Theme off',presets:'Quick themes',
    original:'Original',reset:'Reset everything',png:'PNG image…',rmImg:'Remove image',rmCol:'Remove color',
    big:'Image too big (max 4 MB).',bad:'Could not read that image.',pick:'Click to pick the color',
    expName:'Theme name',expDl:'Download as script',expCopy:'Copy script',
    expEmpty:'Nothing to export yet: pick a color or an image first.',
    expDone:(mb) => 'Script downloaded (' + mb + ' MB). Import it in Tampermonkey (Utilities → Import) or here with “Import theme”.',
    expCopied:'Script copied. Paste it into a new Tampermonkey script.',expFail:'Could not create the script.',
    fit:'Image fit',fitCover:'Cover',fitContain:'Contain',fitStretch:'Stretch',
    opac:'Image opacity',rec:'Recommended',
    imp:'Import theme…',impPaste:'Paste theme',impDone:'Theme imported.',
    impRaw:'Third-party theme imported as a CSS layer (not editable). You can remove it below.',
    impFail:'Could not read that theme.',impUnsafe:'The theme has disallowed CSS (external links or @import).',
    rmRaw:'Remove imported theme',adv:'Advanced',selTitle:'CSS selectors for each part',selReset:'Reset selectors',
    detect:'Detect game classes',
    note:'Click the example in each row to pick its color. Images are stored in this browser. Only changes what you see.',
    parts:{win:'Windows',head:'Window headers',box:'Inner boxes',panel:'Panels',btnBlue:'Blue buttons',
      btnRed:'Red buttons',btnYolk:'Yellow buttons',btnGreen:'Green buttons',tab:'Tabs (big and small)',
      nav:'Navigation bar',textBlue:'Blue text',card:'News cards',textWhite:'White text & titles',textYellow:'Yellow text',invIcon:'Inventory: icons & selectors',shadow:'Shadows',scroll:'Scrollbars',app:'Background of all menus'}}};
const thS = () => TH_STR[settings.lang] || TH_STR.en;
const TH = {urls:{},msg:'',ok:false,fileEl:null,impEl:null,pendingPart:'',rawCss:'',diag:'',adv:false};

// ---------- colores ----------
const thHex2rgb = (h) => [1,3,5].map((i) => parseInt(h.slice(i,i + 2),16));
const thMix = (h,to,a) => '#' + thHex2rgb(h).map((v,i) => Math.round(v + (to[i] - v) * a).toString(16).padStart(2,'0')).join('');
function thHsl(h,s,l) {
  s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l,1 - l);
  const f = (n) => l - a * Math.max(-1,Math.min(k(n) - 3,Math.min(9 - k(n),1)));
  return '#' + [f(0),f(8),f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2,'0')).join('');
}
const thPalette = (h) => ({win:thHsl(h,72,42),head:thHsl(h,68,30),box:thHsl(h,66,24),panel:thHsl(h,45,52),
  btnBlue:thHsl(h,75,48),tab:thHsl(h,75,48),nav:thHsl(h,72,38),textBlue:thHsl(h,70,28),scroll:thHsl(h,60,45)});
function thRgbToHex(rgb) {
  const m = String(rgb).match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/);
  if (!m || (m[4] !== undefined && parseFloat(m[4]) === 0)) return null;
  return '#' + [m[1],m[2],m[3]].map((x) => parseInt(x,10).toString(16).padStart(2,'0')).join('');
}

// ---------- CSS del tema ----------
// "html body" sube la especificidad para ganarle a las reglas del juego
const thPre = (sel) => String(sel).split(',').map((s) => s.trim()).filter(Boolean).map((s) => 'html body ' + s).join(',');
function thBgValue(id,gradient,urls) {
  const c = settings.theme.colors, im = urls || TH.urls;
  const fit = {cover:'center/cover no-repeat',contain:'center/contain no-repeat',stretch:'center/100% 100% no-repeat'}[TX.fit] || 'center/cover no-repeat';
  if (im[id]) {
    const base = c[id] || (id === 'app' ? '#1192bc' : '#101820');
    const op = (TX.op[id] === undefined ? 100 : TX.op[id]) / 100;
    let veil = '';
    if (op < 1) { const rgb = thHex2rgb(base).join(','), a = (1 - op).toFixed(2); veil = 'linear-gradient(rgba(' + rgb + ',' + a + '),rgba(' + rgb + ',' + a + ')),'; }
    return veil + 'url("' + im[id] + '") ' + fit + ' ' + base;
  }
  if (c[id]) return gradient ? 'linear-gradient(' + thMix(c[id],[255,255,255],.14) + ',' + c[id] + ')' : c[id];
  return '';
}
function themeCss(urls,force) {
  const o = settings.theme; if (!o.on && !force) return '';
  const c = o.colors, im = urls || TH.urls; let css = '';
  const bg = (id,gradient) => {
    const sel = thPre(thSel(id)); if (!sel) return;
    const v = thBgValue(id,gradient,im); if (v) css += sel + '{background:' + v + ' !important}';
  };
  bg('win',true); bg('head'); bg('box'); bg('panel'); bg('card'); bg('app');
  const btn = (id,key) => {
    if (!c[id]) return; const d = thMix(c[id],[0,0,0],.38);
    css += thPre('[class*="btn_' + key + '"]') + '{background:' + c[id] + ' !important}'
      + thPre('[class*="bevel_' + key + '"]') + '{box-shadow:0 .22em 0 ' + d + ',0 .34em .55em rgba(0,0,0,.28) !important;border-color:' + d + ' !important}'
      + thPre('[class*="btn_' + key + '"]:hover') + '{filter:brightness(1.07)}';
  };
  btn('btnBlue','blue'); btn('btnRed','red'); btn('btnYolk','yolk'); btn('btnGreen','green');
  if (c.tab) {
    const d = thMix(c.tab,[0,0,0],.38);
    css += thPre('.ss_bigtab,.ss_smtab') + '{background:' + c.tab + ' !important;box-shadow:0 .22em 0 ' + d + ',0 .34em .55em rgba(0,0,0,.28) !important;border-color:' + d + ' !important}'
      + thPre('.ss_smtab.selected') + '{background:' + thMix(c.tab,[255,255,255],.22) + ' !important}';
  }
  if (c.nav) css += thPre('.main-nav-item-bg') + '{fill:' + c.nav + ' !important;stroke:' + thMix(c.nav,[0,0,0],.38) + ' !important}';
  if (c.textBlue) css += thPre('[class*="text_blue"]') + '{color:' + c.textBlue + ' !important}';
  if (c.textWhite) css += thPre('.text_white,.equip-title,.main-menu-button') + '{color:' + c.textWhite + ' !important}';
  if (c.textYellow) css += thPre('[class*="text_yellow"],.text_yolk,.text_gold') + '{color:' + c.textYellow + ' !important}';
  if (c.invIcon) css += thPre('.ico_itemtype:not(.smm-miss-btn),.weapon_img,.egg-color-select') + '{background:' + c.invIcon + ' !important}'
    + thPre('.ico_itemtype.selected:not(.smm-miss-btn),.weapon_selected') + '{background:' + thMix(c.invIcon,[255,255,255],.22) + ' !important}';
  {
    const shPath = c.shadow || (c.nav ? thMix(c.nav,[0,0,0],.3) : '');
    if (shPath) css += thPre('.main-menu-button svg:not(.menu-icon) path:not(.main-nav-item-bg)') + '{fill:' + shPath + ' !important}';
    if (c.shadow) css += thPre('.common-box-shadow') + '{box-shadow:0 .25em .8em rgba(' + thHex2rgb(c.shadow).join(',') + ',.6) !important}';
  }
  if (c.scroll) {
    const th = c.scroll, tr = thMix(c.scroll,[0,0,0],.55);
    css += 'html body *::-webkit-scrollbar-thumb{background:' + th + ' !important;border-radius:8px !important}'
      + 'html body *::-webkit-scrollbar-thumb:hover{background:' + thMix(th,[255,255,255],.2) + ' !important}'
      + 'html body *::-webkit-scrollbar-track{background:' + tr + ' !important}'
      + 'html body *{scrollbar-color:' + th + ' ' + tr + ' !important}';
  }
  return css;
}
// Pintado en línea (style="... !important"): le gana a cualquier regla del juego, sin importar su especificidad
const THP = new Set();
const thQuery = (sel) => { try { return Array.from(document.querySelectorAll(sel)); } catch (e) { return []; } };
function thPaint() {
  if (!document.body) return;
  const o = settings.theme, want = new Map();
  const add = (e,p,v) => {
    if (e.closest('#smm, #cwt-win, #cwt-corner, .smm-win')) return;
    const m = want.get(e) || {}; m[p] = v; want.set(e,m);
  };
  if (o.on) {
    ['head','box','panel','card'].forEach((id) => { const v = thBgValue(id,false); if (v) thQuery(thSel(id)).forEach((e) => add(e,'background',v)); });
    if (o.colors.textBlue) thQuery('[class*="text_blue"]').forEach((e) => add(e,'color',o.colors.textBlue));
    if (o.colors.textWhite) thQuery('.text_white,.equip-title,.main-menu-button').forEach((e) => add(e,'color',o.colors.textWhite));
    if (o.colors.textYellow) thQuery('[class*="text_yellow"],.text_yolk,.text_gold').forEach((e) => add(e,'color',o.colors.textYellow));
    if (o.colors.invIcon) thQuery('.ico_itemtype:not(.smm-miss-btn),.weapon_img,.egg-color-select').forEach((e) => add(e,'background',(e.classList.contains('selected') || e.classList.contains('weapon_selected')) ? thMix(o.colors.invIcon,[255,255,255],.22) : o.colors.invIcon));
    if (o.colors.tab) thQuery('.ss_smtab').forEach((e) => add(e,'background',e.classList.contains('selected') ? thMix(o.colors.tab,[255,255,255],.22) : o.colors.tab));
    if (o.colors.card) thQuery(thSel('card')).forEach((e) => add(e,'border-color',thMix(o.colors.card,[255,255,255],.25)));
  }
  THP.forEach((e) => {
    const w = want.get(e);
    if (!e.isConnected) { THP.delete(e); return; }
    (e.__smmP || []).forEach((p) => { if (!w || !(p in w)) e.style.removeProperty(p); });
    if (!w) THP.delete(e);
  });
  want.forEach((m,e) => {
    Object.keys(m).forEach((p) => { if (e.style.getPropertyValue(p) !== m[p] || e.style.getPropertyPriority(p) !== 'important') e.style.setProperty(p,m[p],'important'); });
    e.__smmP = Object.keys(m); THP.add(e);
  });
}
setInterval(() => { try { thPaint(); } catch (e) { log('tema pintado',e); } },500);
let thStyleEl = null, thRawEl = null;
function applyTheme() {
  if (!thStyleEl) { thStyleEl = document.createElement('style'); thStyleEl.id = 'smm-theme-style'; (document.head || document.documentElement).appendChild(thStyleEl); }
  if (!thRawEl) { thRawEl = document.createElement('style'); thRawEl.id = 'smm-theme-raw'; (document.head || document.documentElement).appendChild(thRawEl); }
  thStyleEl.textContent = themeCss();
  thRawEl.textContent = (settings.theme.on && TX.raw) ? TH.rawCss : '';
  thRefreshSwatches();
  thPaint();
}
const thWinStyle = document.createElement('style');
thWinStyle.textContent = ` #smm-theme-win { position:fixed !important; left:50%; top:50%; transform:translate(-50%,-50%); width:min(720px,94vw) !important; max-height:88vh !important; overflow:auto !important; margin:0 !important; z-index:2147483645 !important; display:none; box-sizing:border-box; } #smm-theme-win .smm-th-sw { width:92px; height:30px; border:2px solid rgba(255,255,255,.4); box-sizing:border-box; } #smm-theme-win svg { display:block; } #smm-theme-win .smm-th-chip { width:28px; height:28px; border-radius:50%; border:2px solid rgba(255,255,255,.6); cursor:pointer; padding:0; } #smm-theme-win .smm-th-chip:hover { transform:scale(1.12); } #smm-theme-win textarea { width:100%; font:10px Consolas,monospace; background:rgba(0,0,0,.3); color:#fff; border:2px solid rgba(255,255,255,.3); border-radius:8px; padding:6px; box-sizing:border-box; } `;
(document.head || document.documentElement).appendChild(thWinStyle);

function thPreview(id) {
  let d;
  const sw = (cls) => { d = el('div','smm-th-sw roundme_sm' + (cls ? ' ' + cls : '')); d.dataset.part = id; return d; };
  if (id === 'win' || id === 'app' || id === 'card' || id === 'invIcon' || id === 'shadow') return sw('');
  if (id === 'scroll') { sw(''); d.style.height = '12px'; d.style.borderRadius = '8px'; return d; }
  if (id === 'head') return sw('bg_blue3');
  if (id === 'box') return sw('bg_blue2');
  if (id === 'panel') return sw('bg_blue6');
  if (id === 'btnBlue') {
    d = document.createElement('button');
    d.className = 'ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1';
    d.innerHTML = '<i class="fas fa-cog"></i>'; return d;
  }
  if (id === 'btnRed') return el('button','ss_button btn_sm btn_red bevel_red','OK');
  if (id === 'btnYolk') return el('button','ss_button btn_sm btn_yolk bevel_yolk','OK');
  if (id === 'btnGreen') return el('button','ss_button btn_sm btn_green bevel_green','OK');
  if (id === 'tab') { d = el('button','ss_bigtab bevel_blue roundme_md font-sigmar','🎮'); d.style.cssText = 'width:56px;height:34px'; return d; }
  if (id === 'nav') {
    d = el('div');
    d.innerHTML = '<svg viewBox="0 0 350 66" width="120" height="23"><path class="main-nav-item-bg" d="M289.124 64H2V2h338.08c11.045 0 16.429 13.48 8.42 21.084L317.213 52.79A40.795 40.795 0 0 1 289.123 64Z" style="stroke-miterlimit: 10; stroke-width: 4px; fill-rule: evenodd;"></path></svg>';
    return d;
  }
  if (id === 'textWhite' || id === 'textYellow') { d = el('span',(id === 'textWhite' ? 'text_white' : 'text_yellow') + ' font-800','Aa'); d.style.fontSize = '24px'; return d; }
  d = el('span','text_blue1 font-800','Aa'); d.style.fontSize = '24px'; return d;
}
function thRefreshSwatches() {
  const c = settings.theme.colors, im = TH.urls;
  document.querySelectorAll('#smm-theme-win .smm-th-sw').forEach((d) => {
    const id = d.dataset.part; let v = '';
    if (im[id]) v = 'url("' + im[id] + '") center/cover no-repeat ' + (c[id] || 'transparent');
    else if (c[id]) v = id === 'win' ? 'linear-gradient(' + thMix(c[id],[255,255,255],.14) + ',' + c[id] + ')' : c[id];
    else if (id === 'win' || id === 'app') v = 'linear-gradient(#1192bc,#5bb2d2)';
    else if (id === 'scroll') v = '#8a8a8a'; else if (id === 'card') v = '#1b5a7a'; else if (id === 'invIcon') v = '#2f8fb5'; else if (id === 'shadow') v = '#0a3a52';
    if (v) d.style.setProperty('background',v,'important'); else d.style.removeProperty('background');
  });
}
function thCurrentHex(id,prev) {
  const o = settings.theme.colors[id]; if (o) return o;
  if (id === 'scroll') return '#8a8a8a';
  try {
    const cs = getComputedStyle(prev), p = prev.querySelector && prev.querySelector('.main-nav-item-bg');
    if (id === 'nav' && p) return thRgbToHex(getComputedStyle(p).fill) || '#4a9eff';
    if (id === 'textBlue' || id === 'textWhite' || id === 'textYellow') return thRgbToHex(cs.color) || '#4a9eff';
    return thRgbToHex(cs.backgroundColor) || '#4a9eff';
  } catch (e) { return '#4a9eff'; }
}

// ---------- imágenes ----------
function thSetUrl(id,bytes,type) {
  if (TH.urls[id]) { try { URL.revokeObjectURL(TH.urls[id]); } catch (e) {} }
  TH.urls[id] = URL.createObjectURL(new Blob([bytes],{type:type || 'image/png'}));
}
async function thDropImage(id) {
  delete settings.theme.imgs[id];
  if (TH.urls[id]) { try { URL.revokeObjectURL(TH.urls[id]); } catch (e) {} delete TH.urls[id]; }
  await idbDel('theme-' + id);
}
async function thLoadRaw() {
  TH.rawCss = '';
  try {
    const v = await idbGet('theme-raw');
    if (v && typeof v.css === 'string') {
      let css = v.css;
      Object.keys(v.imgs || {}).forEach((id) => {
        const i = v.imgs[id];
        if (!i || !/^image\/(png|jpeg|webp|gif)$/.test(i.type) || typeof i.b64 !== 'string') return;
        const bytes = Uint8Array.from(atob(i.b64),(ch) => ch.charCodeAt(0));
        css = css.split('__SMM_IMG_' + id + '__').join(URL.createObjectURL(new Blob([bytes],{type:i.type})));
      });
      TH.rawCss = css;
    }
  } catch (e) { log('tema raw',e); }
  applyTheme();
}
async function thLoadImages() {
  for (const p of TH_PARTS) {
    if (!settings.theme.imgs[p.id]) continue;
    try { const v = await idbGet('theme-' + p.id); if (v && v.bytes) thSetUrl(p.id,v.bytes,v.type); } catch (e) { log('tema',e); }
  }
  if (TX.raw) await thLoadRaw();
  applyTheme(); themeWin.render();
}
async function thAddImage(id,file) {
  TH.msg = ''; TH.ok = false;
  try {
    if (file.size > 4 * 1024 * 1024) TH.msg = thS().big;
    else {
      const bytes = await file.arrayBuffer();
      await idbPut('theme-' + id,{bytes,type:file.type || 'image/png'});
      thSetUrl(id,bytes,file.type); settings.theme.imgs[id] = true; saveSettings(); applyTheme();
    }
  } catch (e) { TH.msg = thS().bad; }
  themeWin.render();
}
async function thRemoveImage(id) {
  await thDropImage(id); delete TX.op[id]; txSave(); saveSettings(); applyTheme(); themeWin.render();
}

// ---------- exportar / importar ----------
const TH_MATCHES = ["*://*.shellshock.io/*","*://*.shell.onlypuppy7.online/*","*://*.algebra.best/*","*://*.algebra.vip/*","*://*.biologyclass.club/*","*://*.deadlyegg.com/*","*://*.deathegg.world/*","*://*.eggboy.club/*","*://*.eggboy.xyz/*","*://*.eggcombat.com/*","*://*.egg.dance/*","*://*.eggfacts.fun/*","*://*.egghead.institute/*","*://*.eggisthenewblack.com/*","*://*.eggsarecool.com/*","*://*.geometry.best/*","*://*.geometry.monster/*","*://*.geometry.pw/*","*://*.geometry.report/*","*://*.hardboiled.life/*","*://*.hardshell.life/*","*://*.humanorganising.org/*","*://*.mathactivity.xyz/*","*://*.mathactivity.club/*","*://*.mathdrills.info/*","*://*.mathdrills.life/*","*://*.mathfun.rocks/*","*://*.mathgames.world/*","*://*.math.international/*","*://*.mathlete.fun/*","*://*.mathlete.pro/*","*://*.overeasy.club/*","*://*.risenegg.com/*","*://*.scrambled.tech/*","*://*.scrambled.today/*","*://*.scrambled.us/*","*://*.scrambled.world/*","*://*.shellshockers.club/*","*://*.shellshockers.life/*","*://*.shellshockers.site/*","*://*.shellshockers.us/*","*://*.shellshockers.world/*","*://*.shellshockers.xyz/*","*://*.shellsocks.com/*","*://*.softboiled.club/*","*://*.urbanegger.com/*","*://*.violentegg.club/*","*://*.violentegg.fun/*","*://*.yolk.best/*","*://*.yolk.life/*","*://*.yolk.rocks/*","*://*.yolk.tech/*","*://*.yolk.quest/*","*://*.yolk.today/*","*://*.zygote.cafe/*","*://*.shellshockers.best/*","*://*.eggboy.me/*","*://*.shellshock.guru/*"];
function thB64(bytes) {
  const u = new Uint8Array(bytes); let str = '';
  for (let i = 0; i < u.length; i += 0x8000) str += String.fromCharCode.apply(null,u.subarray(i,i + 0x8000));
  return btoa(str);
}
async function thBuildScript() {
  const o = settings.theme, urls = {}, imgs = {};
  for (const id of Object.keys(o.imgs).filter((k) => o.imgs[k])) {
    const v = await idbGet('theme-' + id);
    if (v && v.bytes) { urls[id] = '__SMM_IMG_' + id + '__'; imgs[id] = {type:v.type || 'image/png',b64:thB64(v.bytes)}; }
  }
  const css = themeCss(urls,true); if (!css) return null;
  const nm = (o.name || 'My theme').replace(/[\r\n]+/g,' ').trim().slice(0,40) || 'My theme';
  const data = {colors:o.colors,op:TX.op,fit:TX.fit,sel:TX.sel};
  const head = ['// ==UserScript==','// @name         Shell Shockers | Theme - ' + nm,'// @namespace    http://tampermonkey.net/',
    '// @version      2.0','// @description  Custom theme exported from Shell Mod Menu (visual only)','// @license      MIT']
    .concat(TH_MATCHES.map((m) => '// @match        ' + m),['// @grant        none','// @run-at       document-start','// ==/UserScript==','']);
  const code = ['(function () {','\t"use strict";','\tvar CSS = ' + JSON.stringify(css) + ';','\tvar IMGS = ' + JSON.stringify(imgs) + ';',
    '\tvar SMM_DATA = ' + JSON.stringify(data) + ';','\tfunction blobUrl(i) {',
    '\t\tvar b = atob(i.b64), u = new Uint8Array(b.length);','\t\tfor (var k = 0; k < b.length; k++) u[k] = b.charCodeAt(k);',
    '\t\treturn URL.createObjectURL(new Blob([u], { type: i.type }));','\t}',
    '\tObject.keys(IMGS).forEach(function (id) { CSS = CSS.split("__SMM_IMG_" + id + "__").join(blobUrl(IMGS[id])); });',
    '\tvar st = document.createElement("style");','\tst.id = "smm-exported-theme";','\tst.textContent = CSS;',
    '\t(document.head || document.documentElement).appendChild(st);','})();',''];
  return {text:head.concat(code).join('\n'),name:nm};
}
async function thExport(copy) {
  const S = thS(); TH.msg = ''; TH.ok = false;
  try {
    const r = await thBuildScript();
    if (!r) TH.msg = S.expEmpty;
    else if (copy) { TH.ok = await copyText(r.text); TH.msg = TH.ok ? S.expCopied : S.expFail; }
    else {
      const url = URL.createObjectURL(new Blob([r.text],{type:'text/javascript'}));
      const a = document.createElement('a'); a.href = url;
      a.download = (r.name.replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-') || 'my-theme') + '.user.js';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),4000);
      TH.ok = true; TH.msg = S.expDone((r.text.length / 1048576).toFixed(1));
    }
  } catch (e) { TH.msg = S.expFail; log('tema',e); }
  themeWin.render();
}
const TH_BADCSS = /@import|image-set\(|\bsrc\(|url\(\s*["']?(?!blob:|data:|__SMM_IMG_)/i;
async function thImport(text) {
  const S = thS(); TH.msg = ''; TH.ok = false;
  try {
    if (typeof text !== 'string' || text.length > 14 * 1024 * 1024) throw new Error('size');
    const mI = text.match(/var IMGS = (\{.*\});/), imgs = mI ? JSON.parse(mI[1]) : {};
    const mD = text.match(/var SMM_DATA = (\{.*\});/);
    const o = settings.theme;
    if (mD) {
      // Tema hecho con este menú: se restaura editable
      const d = JSON.parse(mD[1]);
      for (const p of TH_PARTS) { if (o.imgs[p.id]) await thDropImage(p.id); }
      o.colors = {}; TX.op = {}; TX.sel = {};
      Object.keys(d.colors || {}).slice(0,24).forEach((k) => {
        const v = d.colors[k]; if (/^\w{1,12}$/.test(k) && /^#[0-9a-fA-F]{6}$/.test(v)) o.colors[k] = v; });
      Object.keys(d.op || {}).slice(0,24).forEach((k) => {
        const v = d.op[k]; if (/^\w{1,12}$/.test(k) && typeof v === 'number' && v >= 0 && v <= 100) TX.op[k] = Math.round(v); });
      Object.keys(d.sel || {}).slice(0,24).forEach((k) => {
        if (/^\w{1,12}$/.test(k) && typeof d.sel[k] === 'string') TX.sel[k] = d.sel[k].slice(0,200); });
      if (['cover','contain','stretch'].indexOf(d.fit) !== -1) TX.fit = d.fit;
      for (const id of Object.keys(imgs)) {
        const def = TH_PARTS.find((p) => p.id === id && p.img), im = imgs[id];
        if (!def || !im || typeof im.b64 !== 'string' || im.b64.length > 6000000 || !/^image\/(png|jpeg|webp|gif)$/.test(im.type)) continue;
        const bytes = Uint8Array.from(atob(im.b64),(ch) => ch.charCodeAt(0)).buffer;
        await idbPut('theme-' + id,{bytes,type:im.type}); thSetUrl(id,bytes,im.type); o.imgs[id] = true;
      }
      TX.raw = false; TH.rawCss = ''; await idbDel('theme-raw'); TH.msg = S.impDone;
    } else {
      // Tema de terceros: se guarda como capa de CSS
      const mC = text.match(/var CSS = ("(?:[^"\\]|\\.)*");/); if (!mC) throw new Error('nocss');
      const css = JSON.parse(mC[1]);
      if (TH_BADCSS.test(css)) { TH.msg = S.impUnsafe; themeWin.render(); return; }
      await idbPut('theme-raw',{css,imgs}); TX.raw = true; await thLoadRaw(); TH.msg = S.impRaw;
    }
    TH.ok = true; o.on = true; txSave(); saveSettings(); applyTheme();
  } catch (e) { TH.msg = S.impFail; log('importar tema',e); }
  themeWin.render();
}

// ---------- diagnóstico ----------
function thDetect() {
  const found = {}, extra = [];
  const walk = (rs) => Array.from(rs).forEach((r) => {
    if (r.cssRules && !r.selectorText) { walk(r.cssRules); return; }
    if (!r.selectorText || !r.style) return;
    const m = r.selectorText.match(/\.(?:bg|text|btn|bevel|box)_[\w-]+/g); if (!m) return;
    const v = r.style.backgroundColor || r.style.background || r.style.color || '';
    m.forEach((cl) => { if (!found[cl]) found[cl] = v.slice(0,60); if (/^\.(bg_blue[2356]|popup_window)$/.test(cl) && extra.length < 14) extra.push(r.cssText.slice(0,260)); });
  });
  Array.from(document.styleSheets).forEach((ss) => { try { walk(ss.cssRules); } catch (e) {} });
  const rows = Object.keys(found).map((cl) => { let n = 0; try { n = document.querySelectorAll(cl).length; } catch (e) {} return {cl,n,v:found[cl]}; });
  rows.sort((a,b) => ((b.n > 0) - (a.n > 0)) || a.cl.localeCompare(b.cl));
  const out = [], app = document.querySelector('#app');
  out.push('#app class: ' + (app ? app.className : '(no existe)'));
  out.push('--- elementos grandes con fondo (casi pantalla completa) ---');
  let big = 0;
  document.body.querySelectorAll('*').forEach((e) => {
    if (big >= 15 || e.closest('#smm, .smm-win, #smm-theme-win')) return;
    const r = e.getBoundingClientRect();
    if (r.width < innerWidth * .85 || r.height < innerHeight * .85) return;
    const cs = getComputedStyle(e);
    if (cs.backgroundImage === 'none' && !thRgbToHex(cs.backgroundColor)) return;
    big++;
    out.push(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/\s+/g,'.') : '')
      + ' | ' + cs.backgroundColor + ' ' + cs.backgroundImage.slice(0,60));
  });
  out.push('--- clases (nombre · cuántos elementos las usan ahora · color) ---');
  return out.concat(rows.slice(0,150).map((x) => x.cl + '  ·  ' + x.n + '  ·  ' + x.v),['--- reglas ---'],extra).join('\n');
}

// ---------- ventana ----------
const themeWin = (function () {
  let w = null, bodyEl = null, titleEl = null, closeBtn = null;
  let open = false;
  function ensure() {
    if (w || !document.body) return;
    w = el('div','popup_window popup_lg roundme_md'); w.id = 'smm-theme-win';
    const head = el('section','display-grid grid-column-2-eq paddings_xl bg_blue3 gap-sm'); head.style.cursor = 'move';
    const h = el('header','f_row align-items-center'); titleEl = el('h1','text-shadow-black-40 text_white nospace'); h.appendChild(titleEl);
    const aside = el('aside','justify-self-end text-right'); closeBtn = el('button','ss_button btn_md font-800 btn_yolk bevel_yolk');
    closeBtn.onmousedown = (e) => e.stopPropagation(); closeBtn.onclick = () => api.set(false); aside.appendChild(closeBtn);
    head.appendChild(h); head.appendChild(aside);
    bodyEl = el('section','paddings_xl bg_blue6'); w.appendChild(head); w.appendChild(bodyEl); document.body.appendChild(w);
    let drag = null;
    head.addEventListener('mousedown',(e) => {
      const r = w.getBoundingClientRect(); drag = {dx:e.clientX - r.left,dy:e.clientY - r.top};
      w.style.setProperty('transform','none','important'); w.style.left = r.left + 'px'; w.style.top = r.top + 'px'; e.preventDefault();
    });
    document.addEventListener('mousemove',(e) => {
      if (!drag) return;
      w.style.left = Math.max(0,Math.min(window.innerWidth - 80,e.clientX - drag.dx)) + 'px';
      w.style.top = Math.max(0,Math.min(window.innerHeight - 40,e.clientY - drag.dy)) + 'px';
    });
    document.addEventListener('mouseup',() => { drag = null; });
  }
  function row(id) {
    const o = settings.theme, def = TH_PARTS.find((p) => p.id === id), S = thS();
    const r = el('div','bg_blue2 roundme_lg');
    r.style.cssText = 'display:grid;grid-template-columns:1fr auto auto;gap:8px 12px;align-items:center;padding:10px 14px;margin-bottom:8px';
    r.appendChild(el('div','text_white font-600',S.parts[id]));
    const mid = el('div'); mid.style.cssText = 'display:flex;align-items:center;gap:10px;position:relative';
    const prev = thPreview(id); prev.style.cursor = 'pointer'; prev.title = S.pick;
    const inp = el('input'); inp.type = 'color';
    inp.style.cssText = 'position:absolute;left:0;bottom:0;opacity:0;width:1px;height:1px;pointer-events:none';
    const hex = el('span','text_white opacity-7',o.colors[id] || '—'); hex.style.minWidth = '62px';
    prev.onclick = (e) => {
      e.preventDefault(); e.stopPropagation(); inp.value = thCurrentHex(id,prev);
      if (typeof inp.showPicker === 'function') { try { inp.showPicker(); return; } catch (err) {} }
      inp.click();
    };
    inp.oninput = () => { o.colors[id] = inp.value; hex.textContent = inp.value; applyTheme(); };
    inp.onchange = () => saveSettings();
    mid.appendChild(prev); mid.appendChild(inp); mid.appendChild(hex); r.appendChild(mid);
    const act = el('div'); act.style.cssText = 'display:flex;gap:6px;align-items:center';
    if (o.colors[id]) {
      const x = el('button','ss_button btn_sm btn_yolk bevel_yolk','✕'); x.title = S.rmCol;
      x.onclick = () => { delete o.colors[id]; saveSettings(); applyTheme(); api.render(); }; act.appendChild(x);
    }
    if (def.img) {
      const up = el('button','ss_button btn_sm btn_blue bevel_blue',S.png);
      up.onclick = () => { TH.pendingPart = id; if (TH.fileEl) TH.fileEl.click(); }; act.appendChild(up);
      if (o.imgs[id]) {
        const rm = el('button','ss_button btn_sm btn_yolk bevel_yolk','🖼✕'); rm.title = S.rmImg;
        rm.onclick = () => thRemoveImage(id); act.appendChild(rm);
      }
    }
    r.appendChild(act);
    if (def.img) {
      const ext = el('div'); ext.style.cssText = 'grid-column:1/-1;display:flex;align-items:center;gap:10px;flex-wrap:wrap';
      ext.appendChild(el('span','text_white opacity-7',S.rec + ': ' + def.rec + ' px'));
      if (o.imgs[id]) {
        const cur = TX.op[id] === undefined ? 100 : TX.op[id];
        ext.appendChild(el('span','text_white',S.opac));
        const val = el('b','text_white',cur + '%');
        const rg = el('input'); rg.type = 'range'; rg.min = '0'; rg.max = '100'; rg.step = '5'; rg.value = String(cur); rg.style.flex = '1';
        rg.oninput = () => { TX.op[id] = parseInt(rg.value,10); val.textContent = rg.value + '%'; applyTheme(); };
        rg.onchange = () => txSave();
        ext.appendChild(rg); ext.appendChild(val);
      }
      r.appendChild(ext);
    }
    return r;
  }
  const api = {
    isOpen: () => open,
    render() {
      if (!w) return;
      const S = thS(), o = settings.theme;
      titleEl.textContent = S.title; closeBtn.textContent = S.close; bodyEl.innerHTML = '';
      if (!TH.fileEl) {
        TH.fileEl = el('input'); TH.fileEl.type = 'file'; TH.fileEl.accept = 'image/png,image/jpeg,image/webp'; TH.fileEl.style.display = 'none';
        TH.fileEl.onchange = () => { const f = TH.fileEl.files && TH.fileEl.files[0]; TH.fileEl.value = ''; if (f && TH.pendingPart) thAddImage(TH.pendingPart,f); };
        document.body.appendChild(TH.fileEl);
      }
      if (!TH.impEl) {
        TH.impEl = el('input'); TH.impEl.type = 'file'; TH.impEl.accept = '.js,.txt,.json,text/javascript,text/plain'; TH.impEl.style.display = 'none';
        TH.impEl.onchange = async () => { const f = TH.impEl.files && TH.impEl.files[0]; TH.impEl.value = ''; if (f) thImport(await f.text()); };
        document.body.appendChild(TH.impEl);
      }
      // barra superior
      const top = el('div','bg_blue2 roundme_lg');
      top.style.cssText = 'padding:10px 14px;margin-bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
      const tg = el('button','ss_button btn_sm ' + (o.on ? 'btn_green bevel_green' : 'btn_yolk bevel_yolk'),o.on ? S.on : S.off);
      tg.onclick = () => { o.on = !o.on; saveSettings(); applyTheme(); api.render(); }; top.appendChild(tg);
      top.appendChild(el('span','text_white font-600',S.presets));
      const chips = el('div'); chips.style.cssText = 'display:flex;gap:6px;align-items:center';
      const orig = el('button','ss_button btn_sm btn_blue bevel_blue',S.original);
      orig.onclick = () => { o.colors = {}; saveSettings(); applyTheme(); api.render(); }; chips.appendChild(orig);
      [[0,'Rojo'],[25,'Naranja'],[130,'Verde'],[175,'Turquesa'],[270,'Morado'],[320,'Rosa']].forEach(([hue,name]) => {
        const ch = el('button','smm-th-chip'); ch.style.background = thHsl(hue,72,45); ch.title = name;
        ch.onclick = () => { Object.assign(o.colors,thPalette(hue)); saveSettings(); applyTheme(); api.render(); }; chips.appendChild(ch);
      });
      top.appendChild(chips); bodyEl.appendChild(top);
      // ajuste de imágenes
      const fitRow = el('div','bg_blue2 roundme_lg');
      fitRow.style.cssText = 'padding:10px 14px;margin-bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
      fitRow.appendChild(el('span','text_white font-600',S.fit));
      [['cover',S.fitCover],['contain',S.fitContain],['stretch',S.fitStretch]].forEach(([k,label]) => {
        const b = el('button','ss_button btn_sm ' + (TX.fit === k ? 'btn_green bevel_green' : 'btn_blue bevel_blue'),label);
        b.onclick = () => { TX.fit = k; txSave(); applyTheme(); api.render(); }; fitRow.appendChild(b);
      });
      bodyEl.appendChild(fitRow);
      TH_PARTS.forEach((p) => bodyEl.appendChild(row(p.id)));
      if (TH.msg) {
        const m = el('div','text_white',TH.msg);
        m.style.cssText = (TH.ok ? 'color:#c8ffd0' : 'color:#ffd1cc') + ';margin:6px 2px'; bodyEl.appendChild(m);
      }
      // importar / exportar
      const ex = el('div','bg_blue2 roundme_lg');
      ex.style.cssText = 'padding:10px 14px;margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
      ex.appendChild(el('span','text_white font-600',S.expName));
      const nm = el('input'); nm.type = 'text'; nm.maxLength = 40; nm.placeholder = 'My theme'; nm.value = o.name || ''; nm.spellcheck = false;
      nm.style.cssText = 'flex:1;min-width:140px;padding:6px 8px;border-radius:8px;border:2px solid rgba(255,255,255,.4);background:rgba(0,0,0,.25);color:#fff;font-weight:600;font-size:13px;outline:none';
      nm.oninput = () => { o.name = nm.value.slice(0,40); }; nm.onchange = () => saveSettings();
      const dl = el('button','ss_button btn_sm btn_green bevel_green',S.expDl); dl.onclick = () => thExport(false);
      const cp = el('button','ss_button btn_sm btn_blue bevel_blue',S.expCopy); cp.onclick = () => thExport(true);
      ex.appendChild(nm); ex.appendChild(dl); ex.appendChild(cp); bodyEl.appendChild(ex);
      const im = el('div','bg_blue2 roundme_lg');
      im.style.cssText = 'padding:10px 14px;margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
      const bi = el('button','ss_button btn_sm btn_green bevel_green',S.imp); bi.onclick = () => TH.impEl.click();
      const bp = el('button','ss_button btn_sm btn_blue bevel_blue',S.impPaste);
      bp.onclick = () => { navigator.clipboard.readText().then(thImport).catch(() => { TH.msg = S.impFail; TH.ok = false; api.render(); }); };
      im.appendChild(bi); im.appendChild(bp);
      if (TX.raw) {
        const br = el('button','ss_button btn_sm btn_red bevel_red',S.rmRaw);
        br.onclick = async () => { TX.raw = false; TH.rawCss = ''; await idbDel('theme-raw'); txSave(); applyTheme(); api.render(); };
        im.appendChild(br);
      }
      bodyEl.appendChild(im);
      // avanzado
      const adv = el('div','bg_blue2 roundme_lg'); adv.style.cssText = 'padding:10px 14px;margin-top:8px';
      const ah = el('div','text_white font-600',(TH.adv ? '▾ ' : '▸ ') + S.adv); ah.style.cursor = 'pointer';
      ah.onclick = () => { TH.adv = !TH.adv; api.render(); }; adv.appendChild(ah);
      if (TH.adv) {
        adv.appendChild(el('div','text_white opacity-7',S.selTitle));
        Object.keys(TH_SELD).forEach((id) => {
          const rowE = el('div'); rowE.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:6px';
          const lb = el('span','text_white',S.parts[id]); lb.style.minWidth = '150px';
          const inp = el('input'); inp.type = 'text'; inp.spellcheck = false; inp.value = thSel(id);
          inp.style.cssText = 'flex:1;padding:5px 7px;border-radius:8px;border:2px solid rgba(255,255,255,.35);background:rgba(0,0,0,.25);color:#fff;font-size:12px;outline:none';
          inp.onchange = () => {
            const v = inp.value.trim();
            try { if (v) document.querySelector(v); } catch (e) { inp.style.borderColor = '#ff4040'; return; }
            inp.style.borderColor = ''; if (!v || v === TH_SELD[id]) delete TX.sel[id]; else TX.sel[id] = v; txSave(); applyTheme();
          };
          rowE.appendChild(lb); rowE.appendChild(inp); adv.appendChild(rowE);
        });
        const bt = el('div'); bt.style.cssText = 'display:flex;gap:8px;margin-top:8px';
        const rs = el('button','ss_button btn_sm btn_yolk bevel_yolk',S.selReset);
        rs.onclick = () => { TX.sel = {}; txSave(); applyTheme(); api.render(); };
        const dt = el('button','ss_button btn_sm btn_blue bevel_blue',S.detect);
        const ta = el('textarea'); ta.rows = 10; ta.readOnly = true; ta.style.marginTop = '8px'; ta.style.display = TH.diag ? 'block' : 'none'; ta.value = TH.diag;
        dt.onclick = () => { TH.diag = thDetect(); ta.value = TH.diag; ta.style.display = 'block'; ta.focus(); ta.select(); };
        bt.appendChild(rs); bt.appendChild(dt); adv.appendChild(bt); adv.appendChild(ta);
      }
      bodyEl.appendChild(adv);
      // pie
      const foot = el('div'); foot.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px';
      const note = el('p','text_white opacity-7 nospace',S.note); note.style.fontSize = '12px';
      const rs2 = el('button','ss_button btn_sm btn_yolk bevel_yolk',S.reset);
      rs2.onclick = async () => {
        for (const p of TH_PARTS) { if (settings.theme.imgs[p.id]) await thDropImage(p.id); }
        settings.theme.colors = {}; settings.theme.imgs = {}; TX.op = {}; TX.sel = {}; TX.fit = 'cover'; TX.raw = false; TH.rawCss = '';
        await idbDel('theme-raw'); txSave(); saveSettings(); applyTheme(); api.render();
      };
      foot.appendChild(note); foot.appendChild(rs2); bodyEl.appendChild(foot);
      thRefreshSwatches();
    },
    sync() { if (open) { ensure(); api.render(); } if (w) w.style.display = open ? 'block' : 'none'; },
    set(v) { if (v && SX.closeOthers) exCloseAll(); open = v; api.sync(); renderMenu(); },
    toggle() { api.set(!open); }
  };
  return api;
})();
registerModule({id:'theme',category:{id:'color',order:1,label:() => t('catColor')},name:() => thS().mod,
  isOpen:() => themeWin.isOpen(),toggle:() => themeWin.toggle()});
applyTheme();
Object.assign(I18N.es,{modGen:'Generador de nombres',gnName:'Tu nombre',
gnFromField:'Usar el del campo',gnDeco:'Decoración',gnNone:'Ninguna',gnRandom:'🎲 Aleatorio',gnUse:'Usar',gnCopy:'Copiar',gnCopied:'¡Copiado!',
gnFont:'Fuente detectada',gnFontUnknown:'no se pudo leer (abre la pantalla de inicio)',gnLimit:'Límite del campo',gnNoLimit:'sin límite visible',
gnChars:'caracteres',gnOk:'Parece verse bien en la fuente',gnWarn:'Puede que falten caracteres en la fuente del juego',gnUnk:'No se pudo comprobar',
gnTooLong:'Más largo que el límite: se recorta al usarlo',gnNoInput:'No encontré el campo de nombre del juego (abre la pantalla de inicio).',
gnApplied:'Puesto en el campo de nombre.',gnChanged:(v) => 'El juego cambió el nombre a: «' + v + '». Ese estilo no lo acepta.',
gnEmpty:'Escribe un nombre arriba.',gnStyles:'Estilos',
gnNote:'La comprobación de la fuente es una estimación. Lo que ven los demás jugadores lo decide el servidor: si no acepta un carácter, mostrará un nombre predeterminado.'
});Object.assign(I18N.en,{modGen:'Name generator',gnName:'Your name',gnFromField:'Use the one in the field',gnDeco:'Decoration',gnNone:'None',
gnRandom:'🎲 Random',gnUse:'Use',gnCopy:'Copy',gnCopied:'Copied!',gnFont:'Detected font',gnFontUnknown:'could not be read (open the home screen)',
gnLimit:'Field limit',gnNoLimit:'no visible limit',gnChars:'characters',gnOk:'Seems to render fine in the font',
gnWarn:'Some characters may be missing in the game’s font',gnUnk:'Could not check',gnTooLong:'Longer than the limit: it will be trimmed when used',
gnNoInput:'I couldn’t find the game’s name field (open the home screen).',gnApplied:'Put in the name field.',
gnChanged:(v) => 'The game changed the name to: “' + v + '”. It doesn’t accept that style.',gnEmpty:'Type a name above.',gnStyles:'Styles',
gnNote:'The font check is an estimate. What other players see is decided by the server: if it doesn’t accept a character, it shows a default name.'});
const GS = {msg:'',ok:false,rand:null };const GS_A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',GS_a = 'abcdefghijklmnopqrstuvwxyz',GS_0 = '0123456789';
const gsSeq = (start,n) => Array.from({length:n },(_,i) => String.fromCodePoint(start + i));const gsMk = (id,n,U,L,D,ex) => ({id,n,
fn:(text) => Array.from(text).map((ch) => {if (ex && ex[ch]) return ex[ch];const i = GS_A.indexOf(ch);if (i >= 0) return U[i];
const j = GS_a.indexOf(ch);if (j >= 0) return L[j];const k = GS_0.indexOf(ch);if (k >= 0 && D) return D[k];return ch;}).join('')});
const GS_LEET = {a:'4',e:'3',i:'1',o:'0',s:'5',t:'7',A:'4',E:'3',I:'1',O:'0',S:'5',T:'7' };const GS_STYLES = [{id:'plain',n:['Normal','Plain'],fn:(x) => x },
{id:'upper',n:['MAYÚSCULAS','UPPERCASE'],fn:(x) => x.toUpperCase() },{id:'lower',n:['minúsculas','lowercase'],fn:(x) => x.toLowerCase() },
{id:'alt',n:['aLtErNaDo','aLtErNaTiNg'],fn:(x) => Array.from(x).map((c,i) => (i % 2 ? c.toLowerCase() :c.toUpperCase())).join('') },
{id:'leet',n:['Leet (4SC11)','Leet (4SC11)'],fn:(x) => Array.from(x).map((c) => GS_LEET[c] || c).join('') },
gsMk('full',['Ancho completo','Fullwidth'],gsSeq(0xFF21,26),gsSeq(0xFF41,26),gsSeq(0xFF10,10)),
gsMk('circ',['Círculos','Circled'],gsSeq(0x24B6,26),gsSeq(0x24D0,26),['⓪','①','②','③','④','⑤','⑥','⑦','⑧','⑨']),
gsMk('caps',['Versalitas','Small caps'],Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'),Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'),null),
gsMk('sup',['Superíndice','Superscript'],Array.from('ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ'),Array.from('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ'),Array.from('⁰¹²³⁴⁵⁶⁷⁸⁹')),
gsMk('bold',['Negrita','Bold'],gsSeq(0x1D400,26),gsSeq(0x1D41A,26),gsSeq(0x1D7CE,10)),
gsMk('ital',['Cursiva','Italic'],gsSeq(0x1D434,26),gsSeq(0x1D44E,26),null,{h:'ℎ' }),
gsMk('bital',['Negrita cursiva','Bold italic'],gsSeq(0x1D468,26),gsSeq(0x1D482,26),null),
gsMk('scr',['Manuscrita','Script'],gsSeq(0x1D49C,26),gsSeq(0x1D4B6,26),null,{B:'ℬ',E:'ℰ',F:'ℱ',H:'ℋ',I:'ℐ',L:'ℒ',M:'ℳ',R:'ℛ',e:'ℯ',g:'ℊ',o:'ℴ' }),
gsMk('bscr',['Manuscrita negrita','Bold script'],gsSeq(0x1D4D0,26),gsSeq(0x1D4EA,26),null),
gsMk('frak',['Gótica','Fraktur'],gsSeq(0x1D504,26),gsSeq(0x1D51E,26),null,{C:'ℭ',H:'ℌ',I:'ℑ',R:'ℜ',Z:'ℨ' }),
gsMk('bfrak',['Gótica negrita','Bold fraktur'],gsSeq(0x1D56C,26),gsSeq(0x1D586,26),null),
gsMk('dbl',['Doble trazo','Double-struck'],gsSeq(0x1D538,26),gsSeq(0x1D552,26),gsSeq(0x1D7D8,10),{C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ' }),
gsMk('sans',['Sans','Sans'],gsSeq(0x1D5A0,26),gsSeq(0x1D5BA,26),gsSeq(0x1D7E2,10)),
gsMk('sansb',['Sans negrita','Sans bold'],gsSeq(0x1D5D4,26),gsSeq(0x1D5EE,26),gsSeq(0x1D7EC,10)),
gsMk('mono',['Monoespaciada','Monospace'],gsSeq(0x1D670,26),gsSeq(0x1D68A,26),gsSeq(0x1D7F6,10))];const GS_DECOS = [
{id:'none',l:'',r:'' },{id:'star',l:'★',r:'★' },{id:'spark',l:'✦',r:'✦' },{id:'crown',l:'♛',r:'♛' },
{id:'skull',l:'☠',r:'☠' },{id:'swords',l:'⚔',r:'⚔' },{id:'heart',l:'♥',r:'♥' },{id:'br1',l:'『',r:'』' },{id:'br2',l:'【',r:'】' },{id:'ang',l:'«',r:'»' },
{id:'xx',l:'xX',r:'Xx' },{id:'dash',l:'-',r:'-' },{id:'und',l:'_',r:'_' }];const gsStyleName = (st) => st.n[settings.lang === 'es' ? 0 :1];
const gsDeco = () => GS_DECOS.find((d) => d.id === settings.gen.deco) || GS_DECOS[0];
const gsBuild = (st,text) => {const d = gsDeco();return d.l + st.fn(text) + d.r;};function gsNameInput() {
const all = Array.from(document.querySelectorAll('input[type=text], input:not([type])')).filter(isNameField);return all.find(visibleEl) || all[0] || null;}
const gsFirstFamily = (ff) => (String(ff || '').split(',')[0] || '').replace(/["']/g,'').trim();function gsFonts() {
const f = (e) => (e ? getComputedStyle(e).fontFamily :'');return {input:f(gsNameInput()),list:f(document.querySelector('.playerSlot--name')) };}
let gsCtx = null;function gsHasGlyph(ch,family) {if (ch === ' ') return true;if (!gsCtx) gsCtx = document.createElement('canvas').getContext('2d');
gsCtx.font = '32px "' + family + '", serif';const a = gsCtx.measureText(ch).width;gsCtx.font = '32px "' + family + '", monospace';
const b = gsCtx.measureText(ch).width;return Math.abs(a - b) < 0.01;}
function gsCompat(text) {const fam = gsFirstFamily(gsFonts().input);
if (!fam || /^(sans-serif|serif|monospace|system-ui|cursive|fantasy)$/i.test(fam)) return 'unk';
return Array.from(text).every((ch) => gsHasGlyph(ch,fam)) ? 'ok' :'warn';}
// El juego (igual que el módulo «Emojis en nombres») entiende códigos &#NNN;
// así que los estilos Unicode se envían codificados.
const GX_KEY = 'smmGenX_v1';
const GX = (function () {
  const d = {enc:false,only:true,cache:{}};
  try { const r = JSON.parse(localStorage.getItem(GX_KEY)); if (r && typeof r.enc === 'boolean') d.enc = r.enc; if (r && typeof r.only === 'boolean') d.only = r.only; if (r && r.cache && typeof r.cache === 'object') Object.keys(r.cache).slice(0,2500).forEach((k) => { if (Array.from(k).length === 1 && (r.cache[k] === 0 || r.cache[k] === 1)) d.cache[k] = r.cache[k]; }); } catch (e) {}
  return d;
})();
const gxSave = () => { try { localStorage.setItem(GX_KEY,JSON.stringify(GX)); } catch (e) {} };
const gsOut = (s) => (GX.enc ? encodeEmojis(s) : s);
const gsTokens = (s) => s.match(/&#\d+;|[\s\S]/gu) || [];
function gsTrim(s,max) {
  if (!max || s.length <= max) return s;
  let out = '';
  for (const tk of gsTokens(s)) { if ((out + tk).length > max) break; out += tk; }
  return out;
}
function gsSet(inp,v) {
  try { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(inp,v); } catch (e) { inp.value = v; }
  inp.dispatchEvent(new Event('input',{bubbles:true}));
  inp.dispatchEvent(new Event('change',{bubbles:true}));
}
function gsApply(txt) {
  const inp = gsNameInput();
  if (!inp) { GS.msg = t('gnNoInput'); GS.ok = false; genWin.render(); return; }
  const max = inp.maxLength > 0 ? inp.maxLength : 0;
  const out = gsTrim(txt,max);
  gsSet(inp,out);
  GS.msg = t('gnApplied'); GS.ok = true; genWin.render();
  setTimeout(() => { if (inp.value !== out) { GS.msg = t('gnChanged')(inp.value); GS.ok = false; genWin.render(); } },400);
}
// Prueba qué acepta realmente el campo de nombre del juego
async function gsProbe() {
  const inp = gsNameInput();
  if (!inp) { GS.msg = t('gnNoInput'); GS.ok = false; genWin.render(); return; }
  const old = inp.value, lines = [t('gnPHead')];
  const test = async (label,sample) => {
    const sent = sample + '.';
    gsSet(inp,''); await new Promise((r) => setTimeout(r,120));
    gsSet(inp,sent);
    await new Promise((r) => setTimeout(r,350));
    const got = inp.value;
    lines.push((got === sent ? '✓ ' : '✗ ') + label + ':  ' + sent + '  →  ' + got);
  };
  const base = [[t('gnPPlain'),'Abc123'],[t('gnPRaw'),'𝐀𝐁𝐂'],[t('gnPFull'),'ＡＢＣ'],[t('gnPEmoji'),'😀'],[t('gnPEnt'),'&#119808;']];
  for (const [label,v] of base) await test(label,v);
  lines.push('— ' + t('gnStyles') + ' —');
  for (const st of GS_STYLES) await test(gsStyleName(st),st.fn('Ab1'));
  gsSet(inp,old);
  GS.probe = lines.join('\n'); genWin.render();
}
Object.assign(I18N.es,{gnPHead:'✓ = el campo lo dejó igual · ✗ = cambió. El punto final deja ver qué caracteres desaparecen. Ojo: solo mide el campo; el servidor puede filtrar después, y el límite de largo también recorta.',gnEnc:'Enviar como código &#…; (recomendado)',gnProbe:'Probar qué acepta el campo',
  gnPPlain:'Texto normal',gnPRaw:'Negrita matemática',gnPFull:'Ancho completo',gnPEmoji:'Emoji directo',gnPEnt:'Código &#…;',
  gnPOk:'el campo lo conserva',gnPNo:(v) => 'el juego lo cambió a «' + v + '»',
  gnEncNote:'Con el código &#…; el juego muestra el estilo aunque el campo no acepte el carácter directo. Activa «Emojis en nombres» para verlo decodificado en tu pantalla. Ojo: cada carácter ocupa ~9 de la longitud máxima.'});
Object.assign(I18N.en,{gnPHead:'✓ = the field kept it · ✗ = changed. The trailing dot shows which characters disappear. Note: this only measures the field; the server may filter later, and the length limit also trims.',gnEnc:'Send as &#…; code (recommended)',gnProbe:'Test what the field accepts',
  gnPPlain:'Plain text',gnPRaw:'Math bold',gnPFull:'Fullwidth',gnPEmoji:'Direct emoji',gnPEnt:'&#…; code',
  gnPOk:'the field keeps it',gnPNo:(v) => 'the game changed it to “' + v + '”',
  gnEncNote:'With the &#…; code the game shows the style even if the field rejects the raw character. Turn on “Emoji names” to see it decoded on your screen. Note: each character takes ~9 of the max length.'});

const genStyle = document.createElement('style');
genStyle.textContent = ` #smm-win-gen { width:420px; } .smm-win .gn-prev { flex:1; min-width:0; font-size:16px; color:#fff; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; user-select:text; } .smm-win .gn-meta { font-size:9px; color:#777; white-space:nowrap; } .smm-win .gn-meta.bad { color:#ff8a80; } .smm-win .gn-ic { width:16px; text-align:center; font-size:12px; } .smm-win .gn-rand { background:#202a36; } `;
(document.head || document.documentElement).appendChild(genStyle);

// ---- Compatibilidad con el campo del juego: reglas conocidas + caracteres comprobados en tu campo real ----
function gsHeur(cp) {
  if (cp <= 0x24F) return true;                     // ASCII, Latin-1, Latin extendido A/B (Ƥ Ɇ Ƨ ł Ø…)
  if (cp >= 0x2C60 && cp <= 0x2C7F) return true;    // Latin extendido C (Ⱡ)
  if (cp >= 0x3000 && cp <= 0x303F) return true;    // puntuación CJK (『 】 【)
  if (cp >= 0x4E00 && cp <= 0x9FFF) return true;    // ideogramas (卩 乇 乙)
  if (cp > 0xFFFF) return false;                    // matemáticas, emoji
  if (cp >= 0x250 && cp <= 0x2FF) return false;     // IPA / modificadores
  if (cp >= 0x1D00 && cp <= 0x1DBF) return false;   // versalitas / superíndices
  if (cp >= 0x2460 && cp <= 0x24FF) return false;   // círculos
  if (cp >= 0xFF00 && cp <= 0xFFEF) return false;   // ancho completo
  return null;                                      // sin información: usa «Comprobar con el campo»
}
const gsCharState = (ch) => { const k = GX.cache[ch]; if (k === 1) return true; if (k === 0) return false; return gsHeur(ch.codePointAt(0)); };
function gsFieldState(text) {
  let unk = false;
  for (const ch of Array.from(text)) { const st = gsCharState(ch); if (st === false) return false; if (st === null) unk = true; }
  return unk ? null : true;
}
const gsSleep = (ms) => new Promise((r) => setTimeout(r,ms));
async function gsLearn(chars) {
  const inp = gsNameInput();
  if (!inp) { GS.msg = t('gnNoInput'); GS.ok = false; genWin.render(); return; }
  const list = Array.from(new Set(chars)).filter((c) => { const cp = c.codePointAt(0); return cp > 127 && cp <= 0xFFFF && GX.cache[c] === undefined; });
  const max = inp.maxLength > 0 ? inp.maxLength : 16, per = Math.max(2,Math.floor(max / 2)), old = inp.value;
  for (let i = 0; i < list.length; i += per) {
    const batch = list.slice(i,i + per), sent = batch.map((c) => c + '.').join('');
    gsSet(inp,''); await gsSleep(90); gsSet(inp,sent); await gsSleep(300);
    const got = inp.value; batch.forEach((c) => { GX.cache[c] = got.indexOf(c) !== -1 ? 1 : 0; });
    if (GS.learnEl && GS.learnEl.isConnected) GS.learnEl.textContent = t('gnLearning')(Math.min(i + per,list.length),list.length);
  }
  gsSet(inp,old); gxSave(); genWin.render();
}
const GS_ACC = {A:'Å',C:'Ç',D:'Ð',E:'Ê',I:'Î',N:'Ñ',O:'Ö',U:'Ü',Y:'Ý',B:'ß',S:'§',a:'å',c:'ç',d:'ð',e:'ë',i:'ï',n:'ñ',o:'ö',u:'ü',y:'ÿ',b:'ß',s:'§'};
const GS_LX = {A:'\u019B',B:'Ƀ',C:'Ƈ',D:'Đ',E:'Ɇ',F:'Ƒ',G:'Ǥ',H:'Ħ',I:'Ɩ',J:'Ɉ',K:'Ƙ',L:'Ⱡ',M:'Ɯ',N:'Ǹ',O:'Ø',P:'Ƥ',Q:'Q',R:'Ɽ',S:'Ƨ',T:'Ƭ',U:'Ʉ',V:'Ʋ',W:'Ŵ',X:'Ẍ',Y:'Ɏ',Z:'Ƶ'};
const GS_LXL = {a:'ⱥ',b:'ƀ',c:'ȼ',d:'đ',e:'ɇ',f:'ƒ',g:'ǥ',h:'ħ',i:'ı',j:'ɉ',k:'ƙ',l:'ł',m:'ṁ',n:'ñ',o:'ø',p:'ƥ',q:'ɋ',r:'ɍ',s:'ƨ',t:'ŧ',u:'ū',v:'ṽ',w:'ŵ',x:'ẋ',y:'ɏ',z:'ƶ'};
const GS_CJK = {A:'卂',B:'乃',C:'匚',D:'刀',E:'乇',F:'下',G:'厶',H:'卄',I:'工',J:'丁',K:'长',L:'乚',M:'从',N:'几',O:'口',P:'卩',R:'尺',S:'丂',T:'丅',U:'凵',W:'山',X:'乂',Y:'丫',Z:'乙'};
GS_STYLES.push({id:'acc',n:['Acentos','Accents'],fn:(x) => Array.from(x).map((c) => GS_ACC[c] || c).join('')},
  {id:'dots',n:['Con puntos','Dotted'],fn:(x) => Array.from(x).join('·')},
  {id:'sp',n:['Espaciado','Spaced'],fn:(x) => Array.from(x).join(' ')},
  {id:'cross',n:['Con cruces','Crossed'],fn:(x) => Array.from(x).join('×')},
  {id:'lx',n:['Latin extendido','Extended Latin'],fn:(x) => Array.from(x).map((c) => (c === 'l' ? 'ł' : (GS_LX[c.toUpperCase()] || c))).join('')},
  {id:'lxl',n:['Latin barrado (minúsculas)','Barred Latin (lowercase)'],fn:(x) => Array.from(x).map((c) => GS_LXL[c] || GS_LX[c] || c).join('')},
  {id:'cjk',n:['Trazos CJK','CJK strokes'],fn:(x) => Array.from(x).map((c) => GS_CJK[c.toUpperCase()] || c).join('')},
  {id:'mixc',n:['Mezcla CJK + Latin','CJK + Latin mix'],fn:(x) => Array.from(x).map((c,i) => { const u = c.toUpperCase(); return (i % 2 ? GS_LX[u] : GS_CJK[u]) || c; }).join('')});
GS_DECOS.push({id:'cur',l:'¤',r:'¤'},{id:'mul',l:'×',r:'×'},{id:'mid',l:'·',r:'·'},{id:'deg',l:'°',r:'°'},{id:'sec',l:'§',r:'§'},{id:'bar',l:'¦',r:'¦'},{id:'inv',l:'¡',r:'!'},
  {id:'br3',l:'「',r:'」'},{id:'br4',l:'《',r:'》'},{id:'br5',l:'〖',r:'〗'},{id:'br6',l:'〔',r:'〕'},{id:'br7',l:'〈',r:'〉'},{id:'brL',l:'『',r:''},{id:'brR',l:'',r:'』'});
const gsMark = (st) => (st === true ? '✓' : (st === false ? '✗' : '?'));
const genWin = createModuleWindow('gen','modGen',(body,A) => {
  const o = settings.gen;
  const fonts = gsFonts(), inp0 = gsNameInput();
  const max = inp0 && inp0.maxLength > 0 ? inp0.maxLength : 0;
  if (A) {
    const toggle = (label,key) => {
      const r = el('div','sw-row'); r.appendChild(el('span','',label)); r.appendChild(el('div','sw-check' + (GX[key] ? ' on' : '')));
      r.onclick = () => { GX[key] = !GX[key]; gxSave(); genWin.render(); }; return r;
    };
    body.appendChild(toggle(t('gnOnly'),'only'));
    body.appendChild(toggle(t('gnEnc'),'enc'));
    const pRow = el('div','sw-row static'); const pb = el('button','sw-btn',t('gnProbe')); pb.onclick = gsProbe; pRow.appendChild(pb);
    const cb = el('button','sw-btn',t('gnForget')); cb.onclick = () => { GX.cache = {}; gxSave(); genWin.render(); }; pRow.appendChild(cb); body.appendChild(pRow);
    if (GS.probe) { const pn = el('div','sw-note',GS.probe); pn.style.cssText = 'white-space:pre;font:11px Consolas,monospace;max-height:260px;overflow:auto;color:#9fd0ff;user-select:text'; body.appendChild(pn); }
    const fam = gsFirstFamily(fonts.input);
    body.appendChild(el('div','sw-note',t('gnFont') + ': ' + (fam || t('gnFontUnknown'))
      + (fonts.list && gsFirstFamily(fonts.list) !== fam ? ' · ' + gsFirstFamily(fonts.list) : '')
      + ' · ' + t('gnLimit') + ': ' + (max ? max + ' ' + t('gnChars') : t('gnNoLimit'))
      + ' · ' + t('gnKnown') + ': ' + Object.keys(GX.cache).length));
    body.appendChild(el('div','sw-note',t('gnEncNote')));
    body.appendChild(el('div','sw-note',t('gnNote')));
    return;
  }
  const box = el('div','sw-box'); box.appendChild(el('div','sw-label',t('gnName')));
  const input = el('input','sw-input'); input.type = 'text'; input.spellcheck = false; input.maxLength = 40; input.value = o.text;
  const row = el('div','sw-btns'); row.style.marginTop = '6px';
  const fromField = el('button','sw-btn',t('gnFromField'));
  fromField.onclick = () => { const f = gsNameInput(); o.text = f ? decodeEntities(f.value).slice(0,40) : ''; saveSettings(); genWin.render(); };
  const rnd = el('button','sw-btn',t('gnRandom'));
  rnd.onclick = () => {
    const text = o.text.trim() || 'Ab';
    const sts = GS_STYLES.filter((st) => !GX.only || gsFieldState(st.fn(text)) !== false), dcs = GS_DECOS.filter((d) => !GX.only || gsFieldState(d.l + d.r) !== false);
    GS.rand = {st:sts[Math.floor(Math.random() * sts.length)] || GS_STYLES[0],d:dcs[Math.floor(Math.random() * dcs.length)] || GS_DECOS[0]};
    genWin.render();
  };
  const chk = el('button','sw-btn',t('gnCheck'));
  chk.onclick = () => {
    const text = o.text.trim() || 'Abc'; const chars = [];
    GS_STYLES.forEach((st) => Array.from(gsBuild(st,text)).forEach((c) => chars.push(c)));
    GS_DECOS.forEach((d) => Array.from(d.l + d.r).forEach((c) => chars.push(c)));
    gsLearn(chars);
  };
  row.appendChild(fromField); row.appendChild(rnd); row.appendChild(chk); box.appendChild(input); box.appendChild(row); body.appendChild(box);
  GS.learnEl = el('div','sw-note',''); body.appendChild(GS.learnEl);
  const dRow = el('div','sw-row static'); dRow.appendChild(el('span','',t('gnDeco')));
  const sel = el('select','sw-input sw-mini');
  GS_DECOS.forEach((d) => sel.appendChild(sndOption(d.id === 'none' ? t('gnNone') : d.l + ' … ' + d.r + '  ' + gsMark(gsFieldState(d.l + d.r)),d.id)));
  sel.value = o.deco; sel.onchange = () => { o.deco = sel.value; saveSettings(); genWin.render(); };
  dRow.appendChild(sel); body.appendChild(dRow);
  if (GS.msg) body.appendChild(el('div',GS.ok ? 'sw-note' : 'sw-err',GS.msg));
  const list = el('div'); const previewFont = fonts.input || 'inherit';
  const addRow = (label,text,highlight) => {
    const code = gsOut(text), len = code.length;
    const r = el('div','sw-row static' + (highlight ? ' gn-rand' : ''));
    const prev = el('span','gn-prev',text); prev.style.fontFamily = previewFont; prev.title = label + '\n' + code; r.appendChild(prev);
    const meta = el('span','gn-meta' + (max && len > max ? ' bad' : ''),len + (max ? '/' + max : ''));
    if (max && len > max) meta.title = t('gnTooLong'); r.appendChild(meta);
    const stt = gsFieldState(text);
    const ic = el('span','gn-ic',gsMark(stt)); ic.title = stt === true ? t('gnOkF') : (stt === false ? t('gnBad') : t('gnUnknown'));
    ic.style.color = stt === true ? '#7be07b' : (stt === false ? '#ff8a80' : '#ffc928'); r.appendChild(ic);
    const use = el('button','sw-btn',t('gnUse')); use.onclick = () => gsApply(code);
    const cp = el('button','sw-btn',t('gnCopy'));
    cp.onclick = async () => { const ok = await copyText(code); cp.textContent = ok ? t('gnCopied') : '✕'; setTimeout(() => { cp.textContent = t('gnCopy'); },1200); };
    r.appendChild(use); r.appendChild(cp); list.appendChild(r);
  };
  const render = () => {
    list.innerHTML = ''; const text = o.text.trim();
    if (!text) { list.appendChild(el('div','sw-note',t('gnEmpty'))); return; }
    if (GS.rand) addRow(gsStyleName(GS.rand.st),GS.rand.d.l + GS.rand.st.fn(text) + GS.rand.d.r,true);
    let hidden = 0;
    GS_STYLES.forEach((st) => { const out = gsBuild(st,text); if (GX.only && gsFieldState(out) === false) { hidden++; return; } addRow(gsStyleName(st),out,false); });
    if (hidden) list.appendChild(el('div','sw-note',t('gnHiddenN')(hidden)));
  };
  input.oninput = () => { o.text = input.value; saveSettings(); render(); };
  body.appendChild(el('div','sw-sec',t('gnStyles'))); body.appendChild(list); render();
});
registerModule({id:'gen',category:{id:'emoji',order:2,label:() => t('catEmoji')},name:() => t('modGen'),
  isOpen:() => genWin.isOpen(),toggle:() => genWin.toggle()});
function renderModules() {softWin.render();emojiWin.render();countWin.render();soundWin.render();recolorWin.render();namesWin.render();missWin.render();emoteWin.render();themeWin.render();genWin.render();applyTheme();}
const init = setInterval(() => {if (!document.body) return;clearInterval(init);buildWindow();buildMenu();applySoft();softWin.sync();emojiWin.sync();
countWin.sync();soundWin.sync();recolorWin.sync();namesWin.sync();missWin.sync();emoteWin.sync();themeWin.sync();genWin.sync();thLoadImages();startEmoji();
startSound();renderMenu();},100);})();
