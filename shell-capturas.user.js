// ==UserScript==
// @name         Shell Shockers - Capturas (atajos)
// @namespace    shellmod
// @version      0.6.0
// @description  Captura de pantalla del juego con un atajo ajustable (F7 por defecto). Guarda el PNG solo, sin preguntar.
// @match        *://shellshock.io/*
// @match        *://*.shellshock.io/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  /* ───────────── Configuración guardada ───────────── */
  const CFG_KEY = 'ssShotCfg_v1';
  const DEFAULTS = {
    binds: { screenshot: 'F7', selfie: 'F8', third: 'F6', panel: 'F9', probe: 'F10' },
    save: true,        // guardar PNG en Descargas
    clipboard: false,  // copiar también al portapapeles
    mode: 'canvas',    // 'canvas' (solo el juego) | 'display' (captura de pantalla del navegador)
    fallback: false,   // si el canvas falla, usar captura de pantalla (pide permiso de compartir)
    forceBuffer: true, // forzar preserveDrawingBuffer en los canvas WebGL (necesita recargar)
    hookWorker: true,  // inyectar el gancho dentro del Worker del motor (necesita recargar)
    selfieMode: 'front', // 'front' (cámara delante, mirándote) | 'behind' (detrás)
    selfieDist: 2.5,   // distancia de la cámara
    selfieUp: 0.2      // altura extra de la cámara
  };
  function loadCfg() {
    try {
      const o = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
      return { ...DEFAULTS, ...o, binds: { ...DEFAULTS.binds, ...(o.binds || {}) } };
    } catch { return { ...DEFAULTS, binds: { ...DEFAULTS.binds } }; }
  }
  let cfg = loadCfg();
  const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch {} };

  /* ───────────── Ganchos tempranos (antes de que el juego cree su canvas) ───────────── */
  const SID = Math.random().toString(36).slice(2);
  let engineWorker = null;
  const diag = { ctx: new Set(), offscreen: 0, workers: [], hooked: false, wmsg: { n: 0, types: {} }, werrs: [], loaded: false, term: null, created: 0, wtype: '-' };

  // Hace que los canvas WebGL conserven la imagen para poder leerla en cualquier momento
  const origGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, attrs) {
    try {
      if (typeof type === 'string') {
        diag.ctx.add(type);
        if (cfg.forceBuffer && /webgl/i.test(type)) attrs = Object.assign({}, attrs, { preserveDrawingBuffer: true });
      }
    } catch {}
    return origGetContext.call(this, type, attrs);
  };

  // Solo para el diagnóstico: saber si el juego dibuja desde un Worker (OffscreenCanvas)
  if (HTMLCanvasElement.prototype.transferControlToOffscreen) {
    const origTransfer = HTMLCanvasElement.prototype.transferControlToOffscreen;
    HTMLCanvasElement.prototype.transferControlToOffscreen = function () {
      diag.offscreen++;
      return origTransfer.call(this);
    };
  }
  const nativeWorkerPost = window.Worker.prototype.postMessage;
  try {
    window.Worker = new Proxy(window.Worker, {
      construct(target, args, nt) {
        let isEngine = false;
        try {
          const u = String(args[0]);
          diag.workers.push(u.slice(0, 90));
          // El motor (Rust/WASM + WebGL2) corre en rust/worker.js: se le antepone nuestro gancho
          if (cfg.hookWorker && /\/rust\/worker\.js/.test(u)) {
            const abs = new URL(u, location.href).href;
            const src = 'self.__SID=' + JSON.stringify(SID) + ';self.__kit=(' + glKit.toString() + ')(self);(' + workerHook.toString() + ')();\n' +
              'try{importScripts(' + JSON.stringify(abs) + ');self.postMessage({__ss:1,d:{t:"loaded"}});}' +
              'catch(e){self.postMessage({__ss:1,d:{t:"err",msg:"importScripts: "+(e&&e.message||e)}});throw e;}';
            // El juego lo pide como módulo, pero importScripts exige un Worker clásico (worker.js no usa import/export)
            const opts = Object.assign({}, args[1] || {});
            diag.wtype = String(opts.type || 'classic');
            opts.type = 'classic';
            args = [URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), opts];
            diag.hooked = true;
            isEngine = true;
          }
        } catch (e) { console.warn('[Capturas] no se pudo inyectar en el Worker', e); }
        const w = Reflect.construct(target, args, nt);
        if (isEngine) {
          engineWorker = w;
          // Se registra antes que el onmessage del juego; los mensajes nuestros (__ss) no le llegan
          diag.created = performance.now();
          w.addEventListener('message', (ev) => {
            const m = ev.data;
            if (m && m.__ss) { ev.stopImmediatePropagation(); handleWorkerMsg(m.d || {}); return; }
            diag.wmsg.n++;
            const ty = Array.isArray(m) ? String(m[0]) : typeof m;
            diag.wmsg.types[ty] = (diag.wmsg.types[ty] || 0) + 1;
          });
          w.addEventListener('error', (ev) => { diag.werrs.push('error: ' + ev.message + ' @' + String(ev.filename || '').slice(-40) + ':' + ev.lineno); });
          w.addEventListener('messageerror', () => { diag.werrs.push('messageerror'); });
          const t0 = w.terminate;
          w.terminate = function () { diag.term = Math.round(performance.now() - diag.created) + ' ms después de crearlo'; return t0.call(this); };
        }
        return w;
      }
    });
  } catch {}

  /* ───────────── Captura del canvas (WebGL) ─────────────
     Un canvas WebGL suele salir en negro si se lee fuera del frame de render.
     Por eso se engancha requestAnimationFrame y se lee justo después de cada callback
     hasta obtener un frame que no esté vacío. */
  let pending = null;
  const origRAF = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (cb) {
    return origRAF((t) => {
      try { return cb(t); }
      finally { if (pending) tryCapture(); }
    });
  };

  const probe = document.createElement('canvas');
  probe.width = probe.height = 16;
  const pctx = probe.getContext('2d', { willReadFrequently: true });

  function findCanvas() {
    return [...document.querySelectorAll('canvas')]
      .filter(c => c.width > 0 && c.height > 0 && c.clientWidth > 0)
      .sort((a, b) => b.width * b.height - a.width * a.height)[0] || null;
  }

  function dataURLToBlob(url) {
    const [head, b64] = url.split(',');
    const mime = head.match(/:(.*?);/)[1];
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function finish(p, blob, err) {
    if (pending === p) pending = null;
    blob ? p.res(blob) : p.rej(err || new Error('sin resultado'));
  }

  function tryCapture() {
    const p = pending;
    if (!p) return;
    p.frames++;
    const c = findCanvas();
    if (!c) { if (p.frames > 5) finish(p, null, new Error('no hay canvas')); return; }
    try {
      pctx.clearRect(0, 0, 16, 16);
      pctx.drawImage(c, 0, 0, 16, 16);
      const d = pctx.getImageData(0, 0, 16, 16).data;
      let any = false;
      for (let i = 0; i < d.length; i += 4) { if (d[i] | d[i + 1] | d[i + 2]) { any = true; break; } }
      if (any) finish(p, dataURLToBlob(c.toDataURL('image/png')));
      else if (p.frames >= p.max) finish(p, null, new Error('el canvas sale vacío'));
    } catch (e) {
      finish(p, null, e); // p. ej. canvas transferido a OffscreenCanvas
    }
  }

  function captureCanvas() {
    return new Promise((res, rej) => {
      const p = { res, rej, frames: 0, max: 20 };
      pending = p;
      tryCapture(); // intento inmediato (funciona si el buffer se conserva)
      setTimeout(() => { if (pending === p) finish(p, null, new Error('tiempo agotado')); }, 1500);
    });
  }

  /* ───────────── Captura de pantalla del navegador (respaldo) ───────────── */
  let dstream = null;
  async function captureDisplay() {
    if (!dstream || !dstream.getVideoTracks().some(t => t.readyState === 'live')) {
      dstream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false, preferCurrentTab: true });
    }
    const v = document.createElement('video');
    v.srcObject = dstream;
    v.muted = true;
    await v.play();
    await new Promise(r => setTimeout(r, 150));
    const c = document.createElement('canvas');
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext('2d').drawImage(v, 0, 0);
    v.srcObject = null;
    return new Promise(r => c.toBlob(r, 'image/png'));
  }

  /* ───────────── Entrega: archivo / portapapeles ───────────── */
  const pad = n => String(n).padStart(2, '0');
  function fileName() {
    const d = new Date();
    return `shellshock_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}.png`;
  }

  async function deliver(blob) {
    if (cfg.save) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName();
      document.documentElement.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
    if (cfg.clipboard) {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); }
      catch { toast('No se pudo copiar al portapapeles'); }
    }
  }

  function diagnose() {
    const L = [];
    const cs = [...document.querySelectorAll('canvas')];
    L.push('canvas en la página: ' + cs.length);
    cs.forEach((c, i) => {
      let st = 'ok';
      try {
        pctx.clearRect(0, 0, 16, 16);
        pctx.drawImage(c, 0, 0, 16, 16);
        const d = pctx.getImageData(0, 0, 16, 16).data;
        let any = false;
        for (let k = 0; k < d.length; k += 4) { if (d[k] | d[k + 1] | d[k + 2]) { any = true; break; } }
        st = any ? 'legible' : 'VACÍO (negro/transparente)';
        c.toDataURL('image/png');
      } catch (e) { st = 'ERROR ' + e.name + ': ' + e.message; }
      L.push('#' + i + ' ' + c.width + 'x' + c.height + ' id=' + (c.id || '-') + ' → ' + st);
    });
    L.push('contextos pedidos: ' + ([...diag.ctx].join(', ') || 'ninguno'));
    L.push('transferControlToOffscreen: ' + diag.offscreen + ' vez/veces');
    L.push('Worker del motor inyectado: ' + diag.hooked + ' · listo: ' + workerReady);
    L.push('latido del Worker: ' + (lastHB ? 'mensajes que ve=' + lastHB.rxAll + ', nuestros=' + lastHB.rxOurs + ', partida=' + lastHB.hasGame : 'ninguno'));
    L.push('tipo original del Worker: ' + diag.wtype + ' (se inyecta como clásico)');
    L.push('cámara (Worker): ' + (lastHB && lastHB.cam ? JSON.stringify(lastHB.cam) : '-') + ' · (página): ' + JSON.stringify(mainKit.stats()));
    L.push('importScripts del motor OK: ' + diag.loaded);
    L.push('mensajes del motor a la página: ' + diag.wmsg.n + ' ' + JSON.stringify(diag.wmsg.types));
    L.push('errores del Worker: ' + (diag.werrs.join(' | ') || 'ninguno'));
    L.push('terminate() llamado: ' + (diag.term || 'no'));
    L.push('Workers creados: ' + diag.workers.length);
    diag.workers.forEach(w => L.push('  · ' + w));
    L.push('forzar buffer: ' + cfg.forceBuffer);
    return L.join('\n');
  }

  let busy = false;
  async function takeScreenshot() {
    if (busy) return;
    busy = true;
    try {
      let blob = null;
      if (cfg.mode === 'canvas') {
        try { blob = await captureCanvas(); }
        catch (e) {
          console.warn('[Capturas] canvas falló:', e);
          if (!cfg.fallback) { toast('No se pudo leer el canvas (' + (e && e.message || e) + '). F9 → Diagnóstico'); return; }
          toast('Canvas no disponible, usando captura de pantalla…');
        }
      }
      if (!blob) blob = await captureDisplay();
      await deliver(blob);
      toast('📸 Captura guardada');
    } catch (e) {
      toast('Error: ' + (e && e.message || e));
    } finally { busy = false; }
  }

  /* ───────────── Kit de medición de WebGL2 (autocontenido) ─────────────
     Se usa tanto en la página como dentro del Worker (se serializa con toString).
     Desde el arranque recuerda el NOMBRE de cada uniform (getUniformLocation), para
     poder decir cuál es la vista, la proyección, etc. */
  function glKit(g) {
    const names = new WeakMap(), seenNames = new Set();
    const P = g.WebGL2RenderingContext && g.WebGL2RenderingContext.prototype;
    if (P && P.getUniformLocation) {
      const o = P.getUniformLocation;
      P.getUniformLocation = function (prog, name) {
        const loc = o.call(this, prog, name);
        try { if (loc) { names.set(loc, name); if (seenNames.size < 300) seenNames.add(name); } } catch (e) {}
        return loc;
      };
    }
    /* ── Cámara: modifica viewProjection / view / viewRotationProjection mientras cam.mode != 'off' ──
       viewProjection = P·V, con P = [a 0 0 0; 0 f 0 0; 0 0 -1 k; 0 0 -1 0] (proyección de far infinito).
       De las filas de VP se recuperan a, f, k y las filas de V (ejes de la cámara + traslación). */
    const cam = { mode: 'off', d: 2.5, up: 0.2 };
    const stats = { vp: 0, vrp: 0, view: 0, skip: 0 };
    let camTimer = null, lastCam = null;
    const nrm = (v) => Math.hypot(v[0], v[1], v[2]);
    const camPos = (x, y, z) => [0, 1, 2].map(i => -(x[i] * x[3] + y[i] * y[3] + z[i] * z[3]));
    const near = (c) => !!lastCam && Math.hypot(c[0] - lastCam[0], c[1] - lastCam[1], c[2] - lastCam[2]) < 1.5;
    function modRows(x, y, z, tr) {
      x = x.slice(); y = y.slice(); z = z.slice();
      if (cam.mode === 'front') {          // selfie: cámara delante del jugador, mirándolo
        x = x.map(v => -v);
        z = z.map(v => -v);
        if (tr) z[3] -= cam.d;
      } else if (tr) {                      // detrás del jugador
        z[3] -= cam.d;
      }
      if (tr) y[3] -= cam.up;
      return [x, y, z];
    }
    const build = (rows) => {              // rows[i][j] -> columna-mayor
      const out = new Float32Array(16);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out[4 * j + i] = rows[i][j];
      return out;
    };
    function modMatrix(name, m) {
      const R = (i) => [m[i], m[4 + i], m[8 + i], m[12 + i]];
      if (name === 'view') {
        const x = R(0), y = R(1), z = R(2), w = R(3);
        if (Math.abs(w[3] - 1) > 1e-3 || Math.abs(nrm(z) - 1) > 0.05 || Math.abs(nrm(x) - 1) > 0.05) return null;
        if (!near(camPos(x, y, z))) return null;
        const r = modRows(x, y, z, true);
        stats.view++;
        return build([r[0], r[1], r[2], [0, 0, 0, 1]]);
      }
      const r0 = R(0), r1 = R(1), r2 = R(2), r3 = R(3);
      const a = nrm(r0), f = nrm(r1);
      if (!(a > 1e-4 && f > 1e-4)) return null;
      const x = r0.map(v => v / a), y = r1.map(v => v / f), z = r3.map(v => -v);
      if (Math.abs(nrm(z) - 1) > 0.05) return null;
      const k = r2[3] - r3[3];
      const tr = name === 'viewProjection';
      if (!tr && cam.mode === 'behind') return null;        // el cielo no cambia al alejarse
      if (tr && !near(camPos(x, y, z))) return null;        // otra pasada (p. ej. el arma): no tocar
      const r = modRows(x, y, z, tr);
      const nz = r[2].map(v => -v);
      const row2 = nz.slice(); row2[3] += k;
      tr ? stats.vp++ : stats.vrp++;
      return build([r[0].map(v => a * v), r[1].map(v => f * v), row2, nz]);
    }
    if (P && P.uniformMatrix4fv && P.uniform3f) {
      const oM = P.uniformMatrix4fv, o3 = P.uniform3f;
      P.uniform3f = function (l, x, y, z) {
        try { if (names.get(l) === 'cameraPosition') lastCam = [x, y, z]; } catch (e) {}
        return o3.apply(this, arguments);
      };
      P.uniformMatrix4fv = function (l, t, d, so, len) {
        if (cam.mode !== 'off') {
          try {
            const nmx = names.get(l);
            if (nmx === 'viewProjection' || nmx === 'viewRotationProjection' || nmx === 'view') {
              const o = so | 0;
              const src = ArrayBuffer.isView(d) ? d.subarray(o, o + (len || 16)) : null;
              if (src && src.length >= 16) {
                const m2 = modMatrix(nmx, src);
                if (m2) return oM.call(this, l, t, m2);
                stats.skip++;
              }
            }
          } catch (e) {}
        }
        return oM.apply(this, arguments);
      };
    }
    function setCam(o) {
      cam.mode = o.mode || 'off';
      if (typeof o.d === 'number') cam.d = o.d;
      if (typeof o.up === 'number') cam.up = o.up;
      clearTimeout(camTimer);
      // tope de seguridad: nunca más de 5 s seguidos
      if (cam.mode !== 'off') camTimer = setTimeout(() => { cam.mode = 'off'; }, Math.min(o.ms || 5000, 5000));
    }
    const getStats = () => Object.assign({ mode: cam.mode }, stats);

    let busy = false;
    function run(ms, done) {
      if (busy) return;
      busy = true;
      const seen = {}, undo = [];
      const nm = (l) => (l && names.get(l)) || '?';
      const recS = (k, arr) => {
        const e = seen[k] || (seen[k] = { n: 0 });
        e.n++;
        const f = Array.from(arr).slice(0, 32).map(x => +Number(x).toFixed(2));
        if (e.n === 1) e.m0 = f; else if (e.n % 10 === 0) e.m = f;
      };
      const rec = (k, d, so, len) => {
        if (Array.isArray(d)) return recS(k, d);
        if (!d || !ArrayBuffer.isView(d)) return;
        const e = seen[k] || (seen[k] = { n: 0 });
        e.n++;
        if (e.n === 1 || e.n % 10 === 0) {
          try {
            const bpe = d.BYTES_PER_ELEMENT || 1;
            const off = (so | 0) * bpe;
            const total = len ? len * bpe : d.byteLength - off;
            if (total >= 4 && total <= 8192) {
              const nb = (total <= 128 ? total : 64) & ~3;
              const f = Array.from(new Float32Array(new Uint8Array(d.buffer, d.byteOffset + off, nb).slice().buffer)).map(x => +x.toFixed(2));
              if (e.n === 1) e.m0 = f; else e.m = f;
            }
          } catch (err) {}
        }
      };
      const hook = (name, fn) => {
        if (!P || !P[name]) return;
        const o = P[name];
        P[name] = function () { try { fn.apply(this, arguments); } catch (e) {} return o.apply(this, arguments); };
        undo.push(() => { P[name] = o; });
      };
      hook('uniformMatrix4fv', (l, t, d, so, len) => rec('uniformMatrix4fv ' + nm(l) + ' n=' + (d && d.length), d, so, len));
      hook('uniform4fv', (l, d, so, len) => rec('uniform4fv ' + nm(l) + ' n=' + (d && d.length), d, so, len));
      hook('uniform3fv', (l, d, so, len) => rec('uniform3fv ' + nm(l) + ' n=' + (d && d.length), d, so, len));
      hook('uniform4f', (l, x, y, z, w) => recS('uniform4f ' + nm(l), [x, y, z, w]));
      hook('uniform3f', (l, x, y, z) => recS('uniform3f ' + nm(l), [x, y, z]));
      // buffers de uniforms (UBO, target 35345): ahí podría estar la cámara
      hook('bufferSubData', (t, off, d, so, len) => { if (t === 35345) rec('UBO bufferSubData off=' + off + ' ' + (d && d.byteLength) + 'B', d, so, len); });
      hook('bufferData', (t, d, u, so, len) => { if (t === 35345) rec('UBO bufferData ' + (d && d.byteLength) + 'B', d, so, len); });
      setTimeout(() => {
        busy = false;
        try { undo.forEach(u => u()); } catch (e) {}
        const rows = Object.entries(seen).map(([k, v]) => ({
          k, n: v.n, m0: v.m0, m: v.m,
          cambia: !!(v.m0 && v.m && JSON.stringify(v.m0) !== JSON.stringify(v.m))
        }));
        rows.sort((a, b) => (b.cambia - a.cambia) || (b.n - a.n));
        done({ total: rows.length, rows: rows.slice(0, 40), names: [...seenNames].sort() });
      }, ms);
    }
    return { run, setCam, stats: getStats };
  }

  /* ───────────── Gancho DENTRO del Worker del motor ─────────────
     Se serializa (toString) y se ejecuta en el Worker, antes del código del juego.
     Debe ser autocontenido. Usa self.__kit (glKit) que se antepone en el mismo Worker. */
  function workerHook() {
    const kit = self.__kit;
    const post = (o) => { try { self.postMessage({ __ss: 1, d: o }); } catch (e) {} };

    const methods = () => {
      try {
        const g = self.engine && self.engine.match && self.engine.match.game;
        if (!g) return null;
        const names = new Set();
        for (let p = Object.getPrototypeOf(g); p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
          Object.getOwnPropertyNames(p).forEach(n => names.add(n));
        }
        return [...names].filter(n => n !== 'constructor' && !/^__/.test(n)).sort();
      } catch (e) { return 'ERROR ' + e.message; }
    };

    let rxAll = 0, rxOurs = 0;
    const hasGame = () => !!(self.engine && self.engine.match && self.engine.match.game);
    const sendMethods = () => {
      try { post({ t: 'methods', methods: methods(), hasGame: hasGame() }); }
      catch (e) { post({ t: 'err', msg: 'methods: ' + (e && e.message || e) }); }
    };
    const runAll = (ms) => {
      sendMethods();
      try { kit.run(ms, (res) => post({ t: 'rows', total: res.total, rows: res.rows, names: res.names })); }
      catch (e) { post({ t: 'err', msg: 'probe: ' + (e && e.message || e) }); }
    };
    self.addEventListener('message', (ev) => {
      rxAll++;
      const w = ev.data;
      // medición automática: unos segundos después de que empiece una partida
      if (Array.isArray(w) && w[0] === 'matchStart') setTimeout(() => runAll(4000), 6000);
      if (!w || !w.__ss) return;
      rxOurs++;
      ev.stopImmediatePropagation(); // que el motor del juego no vea este mensaje
      const m = w.d || {};
      if (m.t === 'probe') runAll(m.ms || 4000);
      else if (m.t === 'cam') kit.setCam(m);
    });
    self.addEventListener('error', (e) => post({ t: 'err', msg: 'error en Worker: ' + e.message }));
    setInterval(() => post({ t: 'hb', rxAll, rxOurs, hasGame: hasGame(), cam: kit.stats() }), 1000);
    post({ t: 'hello' });
  }

  const mainKit = glKit(window);

  /* ───────────── Sonda: se pide al Worker y se muestra el resultado ───────────── */
  let probing = false, workerReady = false, probeData = null, lastProbe = null, lastHB = null;
  function handleWorkerMsg(m) {
    if (m.t === 'hello') { workerReady = true; return; }
    if (m.t === 'hb') { lastHB = m; return; }
    if (m.t === 'loaded') { diag.loaded = true; return; }
    if (m.t === 'err' && !probeData) { diag.werrs.push('Worker: ' + m.msg); return; }
    // Si no hay F10 en curso, se guarda como medición automática (inicio de partida)
    const d = probeData || (lastProbe = lastProbe && !lastProbe.rows ? lastProbe : { ack: false, methods: null, hasGame: null, rows: null, errs: [], auto: true });
    if (m.t === 'methods') { d.ack = true; d.methods = m.methods; d.hasGame = m.hasGame; }
    else if (m.t === 'rows') { d.ack = true; d.rows = m; if (d === probeData) finishProbe(); }
    else if (m.t === 'err') d.errs.push(m.msg);
  }

  let mainRows = null;
  function mainProbe(ms) {
    mainRows = null;
    mainKit.run(ms, (res) => { mainRows = res; });
  }

  const fmtRow = r => r.k + ' | n=' + r.n + ' | cambia=' + (r.cambia ? 'SI' : 'no') +
    (r.m0 ? ' | m0=' + JSON.stringify(r.m0) : '') + (r.m ? ' | m=' + JSON.stringify(r.m) : '');

  function finishProbe(dd) {
    const d = dd || probeData;
    if (!d) return;
    probeData = null;
    probing = false;
    const lines = d.rows ? (d.rows.rows || []).map(fmtRow) : ['(la medición de GL no llegó)'];
    showText([
      '=== SONDA (dentro del Worker)' + (d.auto ? ' · medición AUTOMÁTICA del inicio de partida' : '') + ' ===',
      'el Worker respondió: ' + d.ack + ' · partida activa: ' + d.hasGame + ' · filas totales: ' + (d.rows ? d.rows.total : '-'),
      'errores del Worker: ' + (d.errs.length ? d.errs.join(' | ') : 'ninguno'),
      ...lines, '',
      '=== SONDA EN LA PÁGINA (hilo principal) ===',
      'filas totales: ' + (mainRows ? mainRows.total : '(no terminó)'),
      ...(mainRows ? mainRows.rows.map(fmtRow) : []), '',
      '=== NOMBRES DE UNIFORMS (getUniformLocation) ===',
      ((d.rows && d.rows.names && d.rows.names.length ? d.rows.names : (mainRows && mainRows.names) || []).join(', ') || '(ninguno)'), '',
      '=== MÉTODOS DE Game ===',
      Array.isArray(d.methods) ? d.methods.join(', ') : String(d.methods),
      '', '=== DIAGNÓSTICO ===', diagnose()].join('\n'));
  }

  function runProbe() {
    if (probing) return;
    if (!engineWorker || !workerReady) {
      showText('El gancho del Worker no está activo (Worker inyectado: ' + diag.hooked + ').\n' +
        'Activa "Inyectar en el Worker" en este panel, recarga la página (F5) y entra a una partida.\n\n' + diagnose());
      return;
    }
    probing = true;
    probeData = { ack: false, methods: null, hasGame: null, rows: null, errs: [] };
    mainProbe(4000);
    toast('🔬 Midiendo 4 s… camina y gira la cámara');
    nativeWorkerPost.call(engineWorker, { __ss: 1, d: { t: 'probe', ms: 4000 } });
    setTimeout(() => {
      if (!probing) return;
      // si la orden no llegó pero hubo medición automática, se muestra esa
      finishProbe(!probeData.ack && lastProbe && lastProbe.rows ? lastProbe : probeData);
    }, 7000);
  }

  // Abre el panel con un texto ya seleccionado para copiarlo con Ctrl+C
  function showText(txt) {
    if (!panel) buildPanel();
    try { document.exitPointerLock(); } catch {}
    renderPanel();
    panel.style.display = 'block';
    let ta = panel.querySelector('textarea');
    if (!ta) { ta = document.createElement('textarea'); ta.readOnly = true; panel.appendChild(ta); }
    ta.value = txt;
    ta.focus();
    ta.select();
    try { navigator.clipboard.writeText(txt); } catch {}
  }

  /* ───────────── Cámara en 3ª persona / selfie ───────────── */
  let camOn = false, camOffTimer = null, selfieBusy = false;
  function setCamera(on) {
    const msg = { t: 'cam', mode: on ? cfg.selfieMode : 'off', d: Number(cfg.selfieDist) || 0, up: Number(cfg.selfieUp) || 0, ms: 5000 };
    camOn = on;
    clearTimeout(camOffTimer);
    if (on) camOffTimer = setTimeout(() => { camOn = false; }, 5000);
    try { mainKit.setCam(msg); } catch (e) {}                       // si el motor corre en la página
    if (engineWorker) { try { nativeWorkerPost.call(engineWorker, { __ss: 1, d: msg }); } catch (e) {} }
  }
  function toggleThird() {
    setCamera(!camOn);
    toast(camOn ? '🎥 3ª persona (se apaga sola en 5 s)' : '🎥 Cámara normal');
  }
  async function takeSelfie() {
    if (selfieBusy || busy) return;
    selfieBusy = true;
    try {
      setCamera(true);
      await new Promise(r => setTimeout(r, 450));   // deja que se dibujen frames con la cámara nueva
      await takeScreenshot();
    } finally {
      setCamera(false);
      selfieBusy = false;
    }
  }

  /* ───────────── Acciones ───────────── */
  const ACTIONS = {
    screenshot: { label: 'Captura de pantalla', run: takeScreenshot },
    selfie: { label: 'Selfie 3ª persona (5 s máx.)', run: takeSelfie },
    third: { label: 'Ver en 3ª persona (5 s máx.)', run: toggleThird },
    panel: { label: 'Abrir / cerrar este panel', run: () => togglePanel() },
    probe: { label: 'Sonda GPU (4 s)', run: runProbe }
  };

  /* ───────────── Atajos ───────────── */
  const MOD_CODES = ['ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'];
  function combo(e) {
    if (MOD_CODES.includes(e.code)) return null;
    const p = [];
    if (e.ctrlKey) p.push('Ctrl');
    if (e.altKey) p.push('Alt');
    if (e.shiftKey) p.push('Shift');
    if (e.metaKey) p.push('Meta');
    p.push(e.code);
    return p.join('+');
  }
  const pretty = c => c ? c.split('+').map(s => s.replace(/^Key/, '').replace(/^Digit/, '')).join(' + ') : '— sin asignar —';

  let listening = null; // { id, btn }

  window.addEventListener('keydown', (e) => {
    if (listening) {
      e.preventDefault();
      e.stopPropagation();
      const { id } = listening;
      if (e.code === 'Escape') { listening = null; renderPanel(); return; }
      let c;
      if (e.code === 'Backspace' || e.code === 'Delete') c = '';
      else { c = combo(e); if (c === null) return; }
      if (c) for (const k of Object.keys(cfg.binds)) if (k !== id && cfg.binds[k] === c) cfg.binds[k] = '';
      cfg.binds[id] = c;
      saveCfg();
      listening = null;
      renderPanel();
      return;
    }
    if (e.repeat) return;
    const c = combo(e);
    if (!c) return;
    const t = e.target;
    const typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    for (const [id, a] of Object.entries(ACTIONS)) {
      if (cfg.binds[id] && cfg.binds[id] === c) {
        if (typing && !/^F\d+$/.test(c.split('+').pop())) continue;
        e.preventDefault();
        e.stopPropagation();
        a.run();
        return;
      }
    }
  }, true);

  /* ───────────── Interfaz: aviso y panel ───────────── */
  let styleAdded = false;
  function addStyle() {
    if (styleAdded) return;
    styleAdded = true;
    const s = document.createElement('style');
    s.textContent = `
      #ssShotToast{position:fixed;left:50%;bottom:8%;transform:translateX(-50%);background:rgba(20,20,28,.92);color:#fff;
        padding:8px 16px;border-radius:8px;font:600 14px sans-serif;z-index:2147483647;pointer-events:none;
        opacity:0;transition:opacity .2s}
      #ssShotToast.on{opacity:1}
      #ssShotPanel{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:340px;background:#1b1d27;color:#eee;
        border:2px solid #3d4259;border-radius:12px;padding:14px 16px;font:14px sans-serif;z-index:2147483647;
        box-shadow:0 8px 30px rgba(0,0,0,.6);display:none}
      #ssShotPanel h3{margin:0 0 10px;font-size:16px}
      #ssShotPanel .row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:7px 0}
      #ssShotPanel button{background:#2f3550;color:#fff;border:1px solid #4a5175;border-radius:6px;padding:5px 10px;
        font:600 13px sans-serif;cursor:pointer;min-width:88px}
      #ssShotPanel button:hover{background:#3b4366}
      #ssShotPanel button.listen{background:#b8860b;border-color:#e0a82e}
      #ssShotPanel select{background:#2f3550;color:#fff;border:1px solid #4a5175;border-radius:6px;padding:4px}
      #ssShotPanel textarea{width:100%;height:200px;box-sizing:border-box;background:#12141c;color:#cfd3e6;
        border:1px solid #3d4259;border-radius:6px;font:11px monospace;margin-top:6px}
      #ssShotPanel hr{border:0;border-top:1px solid #3d4259;margin:10px 0}
      #ssShotPanel .hint{font-size:12px;color:#9aa0b8;margin-top:6px}
    `;
    document.documentElement.appendChild(s);
  }

  let toastEl, toastTimer;
  function toast(msg) {
    addStyle();
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'ssShotToast';
      document.documentElement.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2200);
  }

  let panel;
  function buildPanel() {
    addStyle();
    panel = document.createElement('div');
    panel.id = 'ssShotPanel';
    document.documentElement.appendChild(panel);
    // evita que el juego reciba clics del panel
    ['mousedown', 'mouseup', 'click', 'wheel'].forEach(ev => panel.addEventListener(ev, e => e.stopPropagation()));
  }

  function renderPanel() {
    if (!panel) return;
    panel.textContent = '';
    const h = document.createElement('h3');
    h.textContent = '📸 Capturas · atajos';
    panel.appendChild(h);

    for (const [id, a] of Object.entries(ACTIONS)) {
      const row = document.createElement('div');
      row.className = 'row';
      const lb = document.createElement('span');
      lb.textContent = a.label;
      const btn = document.createElement('button');
      const isL = listening && listening.id === id;
      btn.textContent = isL ? 'Pulsa una tecla…' : pretty(cfg.binds[id]);
      if (isL) btn.classList.add('listen');
      btn.onclick = () => { listening = { id }; renderPanel(); };
      row.append(lb, btn);
      panel.appendChild(row);
    }
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = 'Clic en la tecla para cambiarla · Esc cancela · Retroceso la borra.';
    panel.appendChild(hint);
    panel.appendChild(document.createElement('hr'));

    const mkCheck = (label, key) => {
      const row = document.createElement('label');
      row.className = 'row';
      const sp = document.createElement('span');
      sp.textContent = label;
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!cfg[key];
      cb.onchange = () => { cfg[key] = cb.checked; saveCfg(); };
      row.append(sp, cb);
      panel.appendChild(row);
    };
    mkCheck('Guardar PNG en Descargas', 'save');
    mkCheck('Copiar al portapapeles', 'clipboard');
    mkCheck('Respaldo: captura de pantalla (pide permiso)', 'fallback');
    mkCheck('Forzar buffer WebGL (recargar la página)', 'forceBuffer');
    mkCheck('Inyectar en el Worker del motor (recargar)', 'hookWorker');

    const row = document.createElement('div');
    row.className = 'row';
    const sp = document.createElement('span');
    sp.textContent = 'Método de captura';
    const sel = document.createElement('select');
    [['canvas', 'Canvas del juego'], ['display', 'Pantalla (pide permiso)']].forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = t;
      if (cfg.mode === v) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => { cfg.mode = sel.value; saveCfg(); };
    row.append(sp, sel);
    panel.appendChild(row);

    const rowM = document.createElement('div');
    rowM.className = 'row';
    const spM = document.createElement('span');
    spM.textContent = 'Selfie: cámara';
    const selM = document.createElement('select');
    [['front', 'Delante (te mira)'], ['behind', 'Detrás']].forEach(([v, t]) => {
      const o = document.createElement('option');
      o.value = v; o.textContent = t;
      if (cfg.selfieMode === v) o.selected = true;
      selM.appendChild(o);
    });
    selM.onchange = () => { cfg.selfieMode = selM.value; saveCfg(); };
    rowM.append(spM, selM);
    panel.appendChild(rowM);
    [['Selfie: distancia', 'selfieDist', 0.5, 12], ['Selfie: altura', 'selfieUp', -2, 3]].forEach(([lab, key, mn, mx]) => {
      const r = document.createElement('div');
      r.className = 'row';
      const sp2 = document.createElement('span');
      sp2.textContent = lab;
      const inp = document.createElement('input');
      inp.type = 'number'; inp.step = '0.1'; inp.min = mn; inp.max = mx; inp.value = cfg[key];
      inp.style.width = '70px';
      inp.onchange = () => { const v = parseFloat(inp.value); if (!isNaN(v)) { cfg[key] = Math.max(mn, Math.min(mx, v)); inp.value = cfg[key]; saveCfg(); } };
      r.append(sp2, inp);
      panel.appendChild(r);
    });

    panel.appendChild(document.createElement('hr'));
    const row2 = document.createElement('div');
    row2.className = 'row';
    const dg = document.createElement('button');
    dg.textContent = 'Diagnóstico';
    dg.onclick = () => {
      let ta = panel.querySelector('textarea');
      if (!ta) { ta = document.createElement('textarea'); ta.readOnly = true; panel.appendChild(ta); }
      ta.value = diagnose();
      console.log('[Capturas] diagnóstico\n' + ta.value);
    };
    const test = document.createElement('button');
    test.textContent = 'Probar captura';
    test.onclick = () => { panel.style.display = 'none'; setTimeout(takeScreenshot, 250); };
    const close = document.createElement('button');
    close.textContent = 'Cerrar';
    close.onclick = () => { listening = null; panel.style.display = 'none'; };
    row2.append(dg, test, close);
    panel.appendChild(row2);
  }

  function togglePanel() {
    if (!panel) buildPanel();
    const open = panel.style.display === 'block';
    if (open) { listening = null; panel.style.display = 'none'; return; }
    try { document.exitPointerLock(); } catch {} // suelta el ratón para poder hacer clic
    renderPanel();
    panel.style.display = 'block';
  }
})();
