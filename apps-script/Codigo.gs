/**
 * Registro de Deficit Calorico
 * Hoja de calculo + app web (Apps Script)
 */

var HOJAS = {
  perfil: ['Clave', 'Valor'],
  catalogo: ['ID', 'Nombre', 'Porcion', 'Kcal', 'Proteina_g', 'Carbohidratos_g', 'Grasa_g', 'Categoria', 'Icono'],
  registro: ['ID', 'Fecha', 'Hora', 'Momento', 'Nombre', 'Cantidad', 'Kcal', 'Proteina_g', 'Carbohidratos_g', 'Grasa_g', 'Cafeina_mg'],
  ejercicio: ['ID', 'Fecha', 'Actividad', 'Minutos', 'Kcal'],
  peso: ['ID', 'Fecha', 'Peso_kg'],
  rutinas: ['ID', 'Rutina', 'Orden', 'Ejercicio', 'Series', 'Reps', 'Peso_kg', 'Dia', 'Descripcion', 'Nota', 'Meta_kg'],
  sesiones: ['ID', 'Fecha', 'Rutina', 'Minutos', 'Intensidad', 'Kcal', 'Volumen_kg', 'Series_total'],
  series: ['ID', 'SesionID', 'Fecha', 'Ejercicio', 'Serie', 'Reps', 'Peso_kg'],
  iconos: ['Nombre', 'Icono'],
  medidas: ['ID', 'Fecha', 'Cintura_cm', 'Pecho_cm', 'Brazo_cm', 'Muslo_cm', 'Cadera_cm']
};

var NOMBRES = { perfil: 'Perfil', catalogo: 'Catalogo', registro: 'Registro', ejercicio: 'Ejercicio', peso: 'Peso', rutinas: 'Rutinas', sesiones: 'Sesiones', series: 'Series', iconos: 'Iconos', medidas: 'Medidas' };

var PERFIL_BASE = [
  ['sexo', 'M'],
  ['edad', 28],
  ['estatura_cm', 170],
  ['peso_kg', 80],
  ['actividad', 1.2],
  ['deficit_objetivo', 500],
  ['proteina_objetivo_g', 140]
];

var CATALOGO_BASE = [
  ['Arepa de choclo', '1 und (80 g)', 129, 1.2, 30, 0.9, 'Desayuno'],
  ['Arepa de maíz blanca', '1 und (60 g)', 130, 3, 27, 1, 'Desayuno'],
  ['Arepa con queso', '1 und', 250, 9, 28, 11, 'Desayuno'],
  ['Huevo entero', '1 und (50 g)', 72, 6.3, 0.4, 4.8, 'Proteína'],
  ['Huevos pericos', '2 huevos con tomate y cebolla', 200, 13, 4, 15, 'Desayuno'],
  ['Queso costeño', '40 g', 130, 8, 1, 10, 'Lácteos'],
  ['Bollo limpio', '1 und (150 g)', 270, 5, 58, 2.5, 'Acompañante'],
  ['Pan blanco', '1 tajada (25 g)', 67, 2, 12.5, 1, 'Desayuno'],
  ['Avena en hojuelas', '40 g', 150, 5, 27, 2.7, 'Desayuno'],
  ['Leche entera', '1 vaso (250 ml)', 150, 8, 12, 8, 'Lácteos'],
  ['Leche deslactosada descremada', '1 vaso (250 ml)', 85, 8, 12, 0.5, 'Lácteos'],
  ['Arroz blanco', '1 taza cocido (160 g)', 205, 4.3, 45, 0.4, 'Acompañante'],
  ['Pechuga de pollo a la plancha', '150 g', 248, 46, 0, 5.4, 'Proteína'],
  ['Carne de res asada', '150 g', 290, 39, 0, 14, 'Proteína'],
  ['Pescado frito (mojarra o bocachico)', '1 und (250 g)', 450, 45, 5, 28, 'Proteína'],
  ['Atún en agua', '1 lata drenada (120 g)', 130, 29, 0, 1, 'Proteína'],
  ['Proteína whey', '1 scoop (30 g)', 120, 24, 3, 1.5, 'Proteína'],
  ['Fríjoles', '1 taza (170 g)', 225, 15, 40, 1, 'Acompañante'],
  ['Lentejas', '1 taza (200 g)', 230, 18, 40, 0.8, 'Acompañante'],
  ['Plátano maduro cocido', '1/2 und (100 g)', 120, 1, 31, 0.2, 'Acompañante'],
  ['Patacón', '2 und (80 g)', 230, 1, 30, 12, 'Acompañante'],
  ['Yuca cocida', '150 g', 190, 1.6, 45, 0.4, 'Acompañante'],
  ['Papa cocida', '1 mediana (150 g)', 130, 3, 30, 0.2, 'Acompañante'],
  ['Ensalada verde sin aderezo', '1 taza', 20, 1, 4, 0.2, 'Verduras'],
  ['Aguacate', '1/2 und (100 g)', 160, 2, 9, 15, 'Grasas'],
  ['Mantequilla de maní', '1 cda (16 g)', 95, 4, 3, 8, 'Grasas'],
  ['Banano', '1 mediano', 105, 1.3, 27, 0.4, 'Frutas'],
  ['Manzana', '1 mediana', 95, 0.5, 25, 0.3, 'Frutas'],
  ['Mango', '1 taza', 100, 1.4, 25, 0.6, 'Frutas'],
  ['Sancocho de gallina', '1 plato (500 ml)', 400, 25, 45, 12, 'Platos'],
  ['Bandeja paisa', '1 plato completo', 1200, 55, 110, 60, 'Platos'],
  ['Empanada frita', '1 und', 180, 4, 18, 10, 'Snacks'],
  ['Jugo natural con azúcar', '1 vaso (300 ml)', 150, 1, 37, 0, 'Bebidas'],
  ['Gaseosa', '1 lata (350 ml)', 140, 0, 39, 0, 'Bebidas'],
  ['Tinto con azúcar', '1 pocillo', 25, 0, 6, 0, 'Bebidas'],
  ['Cerveza', '1 lata (330 ml)', 150, 1.6, 13, 0, 'Bebidas']
];

var RUTINAS_BASE = [
  ['Empuje', 1, 'Press de banca', 4, 10, ''],
  ['Empuje', 2, 'Press inclinado con mancuernas', 3, 10, ''],
  ['Empuje', 3, 'Press militar', 3, 10, ''],
  ['Empuje', 4, 'Elevaciones laterales', 3, 12, ''],
  ['Empuje', 5, 'Fondos en paralelas', 3, 10, ''],
  ['Empuje', 6, 'Extensión de tríceps en polea', 3, 12, ''],
  ['Jalón', 1, 'Jalón al pecho', 4, 10, ''],
  ['Jalón', 2, 'Remo con barra', 3, 10, ''],
  ['Jalón', 3, 'Remo en polea baja', 3, 12, ''],
  ['Jalón', 4, 'Face pull', 3, 15, ''],
  ['Jalón', 5, 'Curl con barra', 3, 10, ''],
  ['Jalón', 6, 'Curl martillo', 3, 12, ''],
  ['Pierna', 1, 'Sentadilla', 4, 10, ''],
  ['Pierna', 2, 'Prensa de piernas', 3, 12, ''],
  ['Pierna', 3, 'Peso muerto rumano', 3, 10, ''],
  ['Pierna', 4, 'Extensión de cuádriceps', 3, 12, ''],
  ['Pierna', 5, 'Curl femoral', 3, 12, ''],
  ['Pierna', 6, 'Elevación de pantorrillas', 4, 15, '']
];

/* ---------- Web ---------- */

function doGet() {
  if (Session.getActiveUser().getEmail() && estaBloqueado()) return HtmlService.createHtmlOutput('<div style="font-family:sans-serif;padding:40px;text-align:center"><h2>Acceso pausado</h2><p>Tu acceso a Kalo está pausado por el administrador.</p></div>').setTitle('Kalo');
  if (!Session.getActiveUser().getEmail()) return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;padding:24px">Acceso restringido.</p>');
  try { setup(); } catch (e) { registrarError_(e); return paginaError_(e); }
  try { PropertiesService.getScriptProperties().deleteProperty('E:' + String(Session.getActiveUser().getEmail()).toLowerCase()); } catch (e) {}
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Kalo')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

var URL_APP = 'https://script.google.com/macros/s/AKfycbzltFJoIyRcZsAvlbnOxYYFAQuQlR5B1nDsk8dOqrlR-LFXUHdljx_hsi-l0UOFbFXA/exec';
var URL_ATAJO = 'https://script.google.com/macros/s/AKfycbx4dPFG0uM7MKcdxFHLqvmZvSwrGUa7am1UEtPL378Yoqe0dxfdCrmGuJ_f3ZSXQX8b/exec';

function doPost(e) {
  var out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var token = PropertiesService.getScriptProperties().getProperty('TOKEN_ATAJO');
    if (!token || String(d.token) !== token) return out({ ok: false, error: 'Token inválido' });
    if (d.accion === 'resumen') {
      var fr = d.fecha ? String(d.fecha).slice(0, 10) : hoy();
      var rs = resumenDia(fr, getPerfil(), filas('registro'), filas('ejercicio'));
      // Salud suma cada muestra que registra el atajo: se envía solo lo que falta desde el último envío del día
      var lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        var props = PropertiesService.getScriptProperties(), clave = 'SALUD:' + fr, prev = {};
        try { prev = JSON.parse(props.getProperty(clave) || '{}'); } catch (eP) { prev = {}; }
        var act = { kcal: rs.consumido, proteina: rs.proteina, carbohidratos: rs.carbohidratos, grasa: rs.grasa, cafeina: rs.cafeina };
        var res = { ok: true, fecha: fr };
        Object.keys(act).forEach(function (c) {
          var tot = Number(act[c]) || 0, env = Number(prev[c]) || 0, dif = Math.round((tot - env) * 10) / 10;
          res[c] = dif > 0 ? dif : 0;
          res[c + '_total'] = tot;
          if (dif > 0) prev[c] = Math.round((env + dif) * 10) / 10;
        });
        props.setProperty(clave, JSON.stringify(prev));
        return out(res);
      } finally { lock.releaseLock(); }
    }
    var fecha = d.fecha ? String(d.fecha).slice(0, 10) : hoy();
    var kcal = Math.round(num(d.kcal));
    if (kcal <= 0) return out({ ok: true, fecha: fecha, kcal: 0, nota: 'Sin calorías todavía, no se registró nada' });
    var sh = hoja('ejercicio'), n = sh.getLastRow();
    if (n > 1) {
      var v = sh.getRange(2, 1, n - 1, 3).getValues();
      for (var i = v.length - 1; i >= 0; i--) if (fechaTxt(v[i][1]) === fecha && String(v[i][2]).indexOf('Apple') === 0) sh.deleteRow(i + 2);
    }
    sh.appendRow([nuevoId(), fecha, 'Apple Fitness (calorías activas)', num(d.minutos), kcal]);
    return out({ ok: true, fecha: fecha, kcal: kcal });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function getAtajo() {
  var p = PropertiesService.getScriptProperties(), t = p.getProperty('TOKEN_ATAJO');
  if (!t) { t = Utilities.getUuid().replace(/-/g, '').slice(0, 16); p.setProperty('TOKEN_ATAJO', t); }
  return { token: t, url: URL_ATAJO };
}

function fmtN(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

function resumenSemanal() {
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var perfil = getPerfil(), reg = filas('registro'), ejer = filas('ejercicio'), dias = [];
  for (var i = 7; i >= 1; i--) dias.push(resumenDia(Utilities.formatDate(new Date(Date.now() - i * 86400000), tz(), 'yyyy-MM-dd'), perfil, reg, ejer));
  var desde = dias[0].fecha, hasta = dias[6].fecha;
  var con = dias.filter(function (d) { return d.consumido > 0; });
  var def = con.reduce(function (s, d) { return s + d.deficit; }, 0);
  var prom = con.length ? con.reduce(function (s, d) { return s + d.consumido; }, 0) / con.length : 0;
  var prot = con.length ? Math.round(con.reduce(function (s, d) { return s + d.proteina; }, 0) / con.length) : 0;
  var g = { sesiones: [], historia: {} };
  var ses = g.sesiones.filter(function (s) { return s.Fecha >= desde && s.Fecha <= hasta; });
  var kcalGym = ses.reduce(function (s, x) { return s + num(x.Kcal); }, 0);
  var pesos = filas('peso').sort(function (a, b) { return a.Fecha < b.Fecha ? -1 : 1; });
  var antes = pesos.filter(function (p) { return p.Fecha < desde; }).pop();
  var semana = pesos.filter(function (p) { return p.Fecha >= desde && p.Fecha <= hasta; });
  var pIni = antes || semana[0], pFin = semana[semana.length - 1];
  var cambio = pIni && pFin && pIni !== pFin ? Math.round((num(pFin.Peso_kg) - num(pIni.Peso_kg)) * 10) / 10 : null;
  var mejoras = [];
  Object.keys(g.historia).forEach(function (n) {
    var prev = 0, act = 0;
    g.historia[n].forEach(function (x) { if (x.fecha < desde) prev = Math.max(prev, x.peso); else if (x.fecha <= hasta) act = Math.max(act, x.peso); });
    if (prev && act > prev) mejoras.push({ n: n, d: Math.round((act - prev) * 10) / 10, act: act });
  });
  mejoras.sort(function (a, b) { return b.d - a.d; });
  var dec = function (x) { return String(x).replace('.', ','); };
  var fila = function (k, v) { return '<tr><td style="padding:9px 0;color:#6B7091;border-bottom:1px solid #E4E7F1">' + k + '</td><td style="padding:9px 0;text-align:right;font-weight:700;border-bottom:1px solid #E4E7F1">' + v + '</td></tr>'; };
  var html = '<div style="font-family:Helvetica,Arial,sans-serif;max-width:520px;margin:auto;color:#161A2E">' +
    '<div style="background:#5B5BD6;color:#fff;border-radius:16px;padding:20px">' +
    '<div style="font-size:13px;opacity:.85">Kalo · resumen semanal</div>' +
    '<div style="font-size:26px;font-weight:800;margin-top:6px">' + (def >= 0 ? 'Déficit de ' : 'Superávit de ') + fmtN(Math.abs(def)) + ' kcal</div>' +
    '<div style="font-size:14px;opacity:.9;margin-top:4px">Aprox. ' + dec((Math.abs(def) / 7700).toFixed(2)) + (def >= 0 ? ' kg de grasa' : ' kg de peso ganado') + ' · ' + con.length + ' de 7 días registrados</div></div>' +
    '<table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:14px">' +
    fila('Consumo promedio', fmtN(prom) + ' kcal') +
    fila('Proteína promedio', prot + ' / ' + (perfil.proteina_objetivo_g || '-') + ' g') +
    fila('Calorías activas promedio', fmtN(con.length ? con.reduce(function (s, d) { return s + d.ejercicio; }, 0) / con.length : 0) + ' kcal') +
    fila('Peso', pFin ? dec(num(pFin.Peso_kg)) + ' kg' + (cambio !== null ? ' (' + (cambio > 0 ? '+' : '') + dec(cambio) + ' kg)' : '') : 'sin registro esta semana') +
    '</table>' +
    (mejoras.length ? '<div style="margin-top:18px;font-weight:700">Dónde más progresaste</div><ul style="padding-left:18px;line-height:1.7;margin-top:6px">' +
      mejoras.slice(0, 3).map(function (m) { return '<li>' + m.n + ': +' + dec(m.d) + ' kg (ahora ' + dec(m.act) + ' kg)</li>'; }).join('') + '</ul>' : '') +
    '<a href="' + URL_APP + '" style="display:inline-block;margin-top:18px;background:#5B5BD6;color:#fff;text-decoration:none;padding:12px 18px;border-radius:12px;font-weight:700">Abrir Kalo</a></div>';
  var d1 = new Date(desde + 'T12:00:00'), d2 = new Date(hasta + 'T12:00:00');
  var asunto = 'Kalo · Tu semana del ' + d1.getDate() + (d1.getMonth() !== d2.getMonth() ? ' de ' + MES[d1.getMonth()] : '') + ' al ' + d2.getDate() + ' de ' + MES[d2.getMonth()];
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: asunto, htmlBody: html });
  return asunto;
}

function activarResumenViernes() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'resumenSemanal') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('resumenSemanal').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(10).inTimezone('America/Bogota').create();
  return 'Resumen activado: domingo a las 10 a. m.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Deficit')
    .addItem('Preparar hojas', 'setup')
    .addItem('Ver enlace de la app web', 'mostrarUrl')
    .addToUi();
}

function mostrarUrl() {
  var url = ScriptApp.getService().getUrl();
  SpreadsheetApp.getUi().alert(url ? url : 'Primero implementa la app web (Implementar > Nueva implementacion).');
}

/* ---------- Setup ---------- */

function setup() {
  var ss = libro();
  Object.keys(HOJAS).forEach(function (k) {
    var sh = ss.getSheetByName(NOMBRES[k]);
    if (!sh) {
      sh = ss.insertSheet(NOMBRES[k]);
      sh.getRange(1, 1, 1, HOJAS[k].length).setValues([HOJAS[k]])
        .setFontWeight('bold').setBackground('#1f6f50').setFontColor('#ffffff');
      sh.setFrozenRows(1);
      if (k === 'perfil') sh.getRange(2, 1, PERFIL_BASE.length, 2).setValues(PERFIL_BASE);
      if (k === 'catalogo') {
        var rows = CATALOGO_BASE.map(function (r) { return [nuevoId()].concat(r); });
        sh.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
      }
      if (k === 'rutinas') {
        var rr = RUTINAS_BASE.map(function (r) { var f = [nuevoId()].concat(r); while (f.length < HOJAS.rutinas.length) f.push(''); return f; });
        sh.getRange(2, 1, rr.length, rr[0].length).setValues(rr);
      }
      if (k === 'series') sh.getRange('C:C').setNumberFormat('@');
      if (k === 'registro' || k === 'ejercicio' || k === 'peso' || k === 'sesiones' || k === 'medidas') {
        sh.getRange('B:B').setNumberFormat('@');
      }
      sh.autoResizeColumns(1, HOJAS[k].length);
    } else if (sh.getLastColumn() < HOJAS[k].length) {
      sh.getRange(1, 1, 1, HOJAS[k].length).setValues([HOJAS[k]])
        .setFontWeight('bold').setBackground('#1f6f50').setFontColor('#ffffff');
    }
  });
  try { agregarCafes_(ss); } catch (e) {}
  var def = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1') || ss.getSheetByName('Hoja1');
  if (def && ss.getSheets().length > 1 && def.getLastRow() === 0) ss.deleteSheet(def);
  return true;
}

/* Tipos de café para el catálogo (sin azúcar). La cafeína se calcula con cafeinaEstimada(). */
var CAFES_BASE = [
  ['Café tinto', '1 pocillo (150 ml)', 3, 0.2, 0.5, 0, 'Bebidas'],
  ['Café americano', '1 taza (240 ml)', 5, 0.3, 0.8, 0.1, 'Bebidas'],
  ['Café espresso', '1 shot (30 ml)', 3, 0.1, 0.5, 0.1, 'Bebidas'],
  ['Café espresso doble', '2 shots (60 ml)', 5, 0.2, 0.9, 0.1, 'Bebidas'],
  ['Café latte', '12 oz con leche entera', 180, 10, 14, 9, 'Bebidas'],
  ['Café capuchino', '12 oz con leche entera', 140, 8, 11, 7, 'Bebidas'],
  ['Café con leche', '1 taza (240 ml)', 70, 4, 6, 4, 'Bebidas'],
  ['Café cold brew', '12 oz (350 ml)', 5, 0.3, 0, 0, 'Bebidas'],
  ['Café frappé', '12 oz', 190, 3, 36, 3, 'Bebidas'],
  ['Café descafeinado', '1 taza (240 ml)', 3, 0.2, 0.5, 0, 'Bebidas']
];
var CAFES_V2 = [
  ['Café instantáneo Colcafé', '1 sobre (1,5 g) en agua', 2, 0.2, 0.3, 0, 'Bebidas']
];
function agregarCafes_(ss) { agregarLote_(ss, 'KALO_CAFES_V1', CAFES_BASE); agregarLote_(ss, 'KALO_CAFES_V2', CAFES_V2); }
function agregarLote_(ss, flag, lista) {
  var up = PropertiesService.getUserProperties();
  if (up.getProperty(flag)) return;
  var sh = ss.getSheetByName(NOMBRES.catalogo);
  if (!sh) return;
  var n = sh.getLastRow(), existentes = {};
  if (n > 1) sh.getRange(2, 2, n - 1, 1).getValues().forEach(function (r) { existentes[String(r[0]).trim().toLowerCase()] = true; });
  var nuevas = lista.filter(function (r) { return !existentes[r[0].toLowerCase()]; })
    .map(function (r) { return [nuevoId()].concat(r); });
  if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, nuevas[0].length).setValues(nuevas);
  up.setProperty(flag, '1');
}

/* ---------- Utilidades ---------- */

function hoja(k) { return libro().getSheetByName(NOMBRES[k]); }
function nuevoId() { return 'i' + Utilities.getUuid().replace(/-/g, '').slice(0, 9); }
function tz() { return libro().getSpreadsheetTimeZone(); }
function hoy() { return Utilities.formatDate(new Date(), tz(), 'yyyy-MM-dd'); }
function ahora() { return Utilities.formatDate(new Date(), tz(), 'HH:mm'); }
function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; }
function r1(n) { return Math.round(n * 10) / 10; }

/* ---------- Cafeína ----------
 * Estima los mg de cafeína por porción según el tipo de café (o bebida) que se registre.
 * Valores de referencia aproximados (USDA / Mayo Clinic) por porción típica. */
var CAFEINA_TABLA = [
  [/vino tinto|helado de cafe|torta de cafe/, 0],
  [/descafeinad|decaf/, 3],
  [/(espresso|expreso|express)\s*dobl|doppio/, 126],
  [/ristretto/, 50],
  [/espresso|expreso|express/, 63],
  [/cold ?brew/, 200, 350],
  [/frapp?[eé]|frappuccino/, 90],
  [/capuch|cappucc|latte|flat white|macchiato|mocca|moka|mocha|cortado/, 75],
  [/americano/, 95, 240],
  [/instantane|soluble|nescaf|colcafe/, 55, 0],
  [/cafe con leche|pintado/, 65, 240],
  [/tinto/, 65, 150],
  [/cafe/, 90, 240],
  [/red ?bull/, 80],
  [/monster|vive ?100|\bvolt\b|speed max|energiz/, 150],
  [/pre ?entreno|pre-?workout/, 200],
  [/coca[ -]?cola|pepsi|gaseosa colombiana|kola roman/, 35],
  [/matcha/, 70],
  [/te negro|te chai|chai|te helado|hatsu|\bte\b|\bte verde|yerba mate/, 40, 240]
];
function cafeinaEstimada(nombre, porcion) {
  var t = String(nombre || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  var p = String(porcion || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (/torta|ponque|helado de cafe|galleta|arequipe|chocolate/.test(t) && !/bebida|tinto|americano|latte|capuch/.test(t)) return 0;
  var mg = 0, base = 0;
  for (var i = 0; i < CAFEINA_TABLA.length; i++) { if (CAFEINA_TABLA[i][0].test(t)) { mg = CAFEINA_TABLA[i][1]; base = CAFEINA_TABLA[i][2] || 0; break; } }
  if (!mg) return 0;
  var todo = t + ' ' + p;
  var oz = todo.match(/(\d+(?:[.,]\d+)?)\s*(oz|onzas?)\b/), ml = todo.match(/(\d+)\s*ml\b/);
  var vol = oz ? num(oz[1]) * 29.6 : (ml ? num(ml[1]) : 0);
  if (base && vol) return Math.round(mg * Math.min(3, Math.max(0.3, vol / base)));
  if (/dobl|doble|x2/.test(todo) && !/doppio|espresso\s*dobl|expreso\s*dobl/.test(t)) mg *= 2;
  else if (/venti|extra grande/.test(todo)) mg *= 1.8;
  else if (/grande/.test(todo)) mg *= 1.5;
  else if (/pequen|peque|pocillo|small/.test(todo)) mg *= 0.7;
  return Math.round(mg);
}
function cafeinaFila_(r) {
  if (r.Cafeina_mg !== '' && r.Cafeina_mg !== undefined && r.Cafeina_mg !== null) return num(r.Cafeina_mg);
  return cafeinaEstimada(r.Nombre) * (num(r.Cantidad) || 1);
}

function fechaTxt(v) {
  if (v instanceof Date) return Utilities.formatDate(v, tz(), 'yyyy-MM-dd');
  return String(v);
}

function filas(k) {
  var sh = hoja(k);
  var n = sh.getLastRow();
  if (n < 2) return [];
  var cab = HOJAS[k];
  return sh.getRange(2, 1, n - 1, cab.length).getValues().map(function (r) {
    var o = {};
    cab.forEach(function (c, i) {
      var v = r[i];
      if (v instanceof Date) v = Utilities.formatDate(v, tz(), c === 'Hora' ? 'HH:mm' : 'yyyy-MM-dd');
      o[c] = v;
    });
    return o;
  });
}

function borrarPorId(k, id) {
  var sh = hoja(k);
  var n = sh.getLastRow();
  if (n < 2) return false;
  var ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) { sh.deleteRow(i + 2); return true; }
  }
  return false;
}

/* ---------- Perfil y calculos ---------- */

function getPerfil() {
  var p = {};
  filas('perfil').forEach(function (r) { p[r.Clave] = r.Valor; });
  var pesos = filas('peso');
  if (pesos.length) {
    pesos.sort(function (a, b) { return a.Fecha < b.Fecha ? -1 : 1; });
    p.peso_kg = num(pesos[pesos.length - 1].Peso_kg);
  }
  var peso = num(p.peso_kg), est = num(p.estatura_cm), edad = num(p.edad);
  var tmb = 10 * peso + 6.25 * est - 5 * edad + (String(p.sexo).toUpperCase() === 'F' ? -161 : 5);
  p.tmb = Math.round(tmb);
  p.dias_gym = (p.dias_gym === undefined || p.dias_gym === '') ? 6 : num(p.dias_gym);
  p.modo_gasto = p.modo_gasto || 'rutina';
  if (p.modo_gasto === 'promedio') {
    var dg = p.dias_gym;
    p.factor = dg === 0 ? 1.2 : dg <= 2 ? 1.375 : dg <= 5 ? 1.55 : 1.725;
    p.incluye_ejercicio = false;
  } else {
    p.factor = num(p.actividad) === 1.3 ? 1.3 : 1.2;
    p.incluye_ejercicio = true;
  }
  p.tdee = Math.round(tmb * p.factor);
  p.objetivo = ({ deficit: 1, mantener: 1, volumen: 1 })[p.objetivo] ? p.objetivo : 'deficit';
if (p.deficit_objetivo === undefined || p.deficit_objetivo === '') p.deficit_objetivo = 500;
if (p.superavit_objetivo === undefined || p.superavit_objetivo === '') p.superavit_objetivo = 300;
// ajuste: kcal que se restan al gasto (positivo = déficit, negativo = superávit)
p.ajuste = p.objetivo === 'volumen' ? -num(p.superavit_objetivo) : p.objetivo === 'mantener' ? 0 : num(p.deficit_objetivo);
p.meta = p.tdee - p.ajuste;
  return p;
}

function savePerfil(datos) {
  var sh = hoja('perfil');
  var n = sh.getLastRow();
  var vals = n > 1 ? sh.getRange(2, 1, n - 1, 2).getValues() : [];
  Object.keys(datos).forEach(function (k) {
    var found = false;
    for (var i = 0; i < vals.length; i++) {
      if (vals[i][0] === k) { sh.getRange(i + 2, 2).setValue(datos[k]); found = true; break; }
    }
    if (!found) sh.appendRow([k, datos[k]]);
  });
  return getPerfil();
}

function resumenDia(fecha, perfil, reg, ejer) {
  var c = { kcal: 0, p: 0, cb: 0, g: 0, caf: 0 };
  reg.forEach(function (r) {
    if (r.Fecha !== fecha) return;
    c.kcal += num(r.Kcal); c.p += num(r.Proteina_g); c.cb += num(r.Carbohidratos_g); c.g += num(r.Grasa_g); c.caf += cafeinaFila_(r);
  });
  var ex = 0, apple = null;
  ejer.forEach(function (e) {
    if (e.Fecha !== fecha) return;
    if (String(e.Actividad).indexOf('Apple') === 0) apple = num(e.Kcal); else ex += num(e.Kcal);
  });
  var base = perfil.tdee;
  if (apple !== null && perfil.incluye_ejercicio !== false) { ex = apple; base = Math.round(perfil.tmb * 1.1); }
  var exSuma = perfil.incluye_ejercicio === false ? 0 : ex;
  var gasto = base + exSuma;
  return {
    fecha: fecha,
    consumido: Math.round(c.kcal),
    proteina: r1(c.p), carbohidratos: r1(c.cb), grasa: r1(c.g),
    cafeina: Math.round(c.caf), cafeina_limite: num(perfil.cafeina_limite) || 400,
    ejercicio: Math.round(ex),
    gasto: Math.round(gasto),
    meta: Math.round(gasto - (perfil.ajuste !== undefined ? perfil.ajuste : num(perfil.deficit_objetivo))),
    apple: apple !== null,
    deficit: Math.round(gasto - c.kcal)
  };
}

/* ---------- API para la web ---------- */

function getDia(fecha) {
  fecha = fecha || hoy();
  var perfil = getPerfil();
  var reg = filas('registro'), ejer = filas('ejercicio');
  return {
    fecha: fecha,
    hoy: hoy(),
    cuenta: infoCuenta(),
    iconos: filas('iconos'),
    perfil: perfil,
    catalogo: filas('catalogo').sort(function (a, b) { return String(a.Nombre).localeCompare(String(b.Nombre)); }),
    comidas: reg.filter(function (r) { return r.Fecha === fecha; }),
    ejercicios: ejer.filter(function (e) { return e.Fecha === fecha; }),
    resumen: resumenDia(fecha, perfil, reg, ejer),
    frecuentes: frecuentes(reg)
  };
}

function frecuentes(reg) {
  var limite = Utilities.formatDate(new Date(Date.now() - 30 * 86400000), tz(), 'yyyy-MM-dd');
  var cuenta = {};
  reg.forEach(function (r) { if (r.Fecha >= limite) cuenta[r.Nombre] = (cuenta[r.Nombre] || 0) + 1; });
  return Object.keys(cuenta).sort(function (a, b) { return cuenta[b] - cuenta[a]; }).slice(0, 8);
}

function restaurarComida(c) {
  hoja('registro').appendRow([nuevoId(), c.Fecha, c.Hora, c.Momento, c.Nombre, c.Cantidad, c.Kcal, c.Proteina_g, c.Carbohidratos_g, c.Grasa_g, (c.Cafeina_mg === undefined || c.Cafeina_mg === null) ? '' : c.Cafeina_mg]);
  return getDia(c.Fecha);
}

function addComida(d) {
  var cat = filas('catalogo');
  var item = null;
  for (var i = 0; i < cat.length; i++) {
    if (String(cat[i].Nombre).toLowerCase() === String(d.nombre).trim().toLowerCase()) { item = cat[i]; break; }
  }
  if (!item) throw new Error('No encontre "' + d.nombre + '" en el catalogo. Creala primero o usa registro manual.');
  var q = num(d.cantidad) || 1;
  var id = nuevoId();
  hoja('registro').appendRow([id, d.fecha || hoy(), ahora(), d.momento || 'Otro', item.Nombre, q,
    r1(num(item.Kcal) * q), r1(num(item.Proteina_g) * q), r1(num(item.Carbohidratos_g) * q), r1(num(item.Grasa_g) * q), Math.round(cafeinaEstimada(item.Nombre, item.Porcion) * q)]);
  var out = getDia(d.fecha);
  out.ultimoId = id;
  return out;
}

function addManual(d) {
  var f = num(d.factor) || 1;
  hoja('registro').appendRow([nuevoId(), d.fecha || hoy(), ahora(), d.momento || 'Otro', d.nombre || 'Manual', Math.round(f * 1000) / 1000,
    r1(num(d.kcal) * f), r1(num(d.proteina) * f), r1(num(d.carbohidratos) * f), r1(num(d.grasa) * f), Math.round((num(d.cafeina) || cafeinaEstimada(d.nombre, d.porcion)) * f)]);
  if (d.guardar) saveAlimento({ nombre: d.nombre, porcion: d.porcion || '1 porción', kcal: d.kcal, proteina: d.proteina, carbohidratos: d.carbohidratos, grasa: d.grasa, categoria: 'Mis comidas' });
  return getDia(d.fecha);
}

function setMomentoComida(id, momento, fecha) {
  var sh = hoja('registro'), n = sh.getLastRow();
  if (n >= 2) {
    var ids = sh.getRange(2, 1, n - 1, 1).getValues(), col = HOJAS.registro.indexOf('Momento') + 1;
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === String(id)) { sh.getRange(i + 2, col).setValue(momento); break; }
    }
  }
  return getDia(fecha);
}
function delComida(id, fecha) { borrarPorId('registro', id); return getDia(fecha); }

function saveAlimento(a) {
  var sh = hoja('catalogo');
  var fila = [a.nombre, a.porcion, num(a.kcal), num(a.proteina), num(a.carbohidratos), num(a.grasa), a.categoria || 'Mis comidas'];
  if (a.icono !== undefined && a.icono !== null) { fila.push(String(a.icono)); setIcono(a.nombre, a.icono); }
  var n = sh.getLastRow();
  if (n > 1) {
    var datos = sh.getRange(2, 1, n - 1, 2).getValues();
    for (var i = 0; i < datos.length; i++) {
      if ((a.id && String(datos[i][0]) === String(a.id)) ||
          (!a.id && String(datos[i][1]).toLowerCase() === String(a.nombre).toLowerCase())) {
        sh.getRange(i + 2, 2, 1, fila.length).setValues([fila]);
        return filas('catalogo');
      }
    }
  }
  sh.appendRow([nuevoId()].concat(fila));
  return filas('catalogo');
}

function delAlimento(id) { borrarPorId('catalogo', id); return filas('catalogo'); }

function addEjercicio(d) {
  hoja('ejercicio').appendRow([nuevoId(), d.fecha || hoy(), d.actividad, num(d.minutos), num(d.kcal)]);
  return getDia(d.fecha);
}

function delEjercicio(id, fecha) { borrarSesionCompleta(id); return getDia(fecha); }

function addPeso(d) {
  hoja('peso').appendRow([nuevoId(), d.fecha || hoy(), num(d.peso)]);
  return getPesos();
}

function delPeso(id) { borrarPorId('peso', id); return getPesos(); }

/* ---------- Medidas ---------- */
var MEDIDAS_K = ['cintura', 'pecho', 'brazo', 'muslo', 'cadera'];
function addMedida(d) {
  var v = MEDIDAS_K.map(function (k) { var n = num(d[k]); return n > 0 ? n : ''; });
  if (!v.some(function (x) { return x !== ''; })) throw new Error('Escribe al menos una medida.');
  hoja('medidas').appendRow([nuevoId(), d.fecha || hoy()].concat(v));
  return getMedidas();
}
function delMedida(id) { borrarPorId('medidas', id); return getMedidas(); }
function getMedidas() {
  if (!hoja('medidas')) return [];
  return filas('medidas').sort(function (a, b) { return String(a.Fecha) < String(b.Fecha) ? -1 : 1; });
}

function getPesos() {
  return filas('peso').sort(function (a, b) { return a.Fecha < b.Fecha ? -1 : 1; });
}

/* ---------- Gym ---------- */

var METS_GYM = { Ligera: 3.5, Moderada: 5, Intensa: 6 };

function getGym() {
  var orden = [], mapa = {};
  filas('rutinas').forEach(function (r) {
    if (!mapa[r.Rutina]) { mapa[r.Rutina] = []; orden.push(r.Rutina); }
    mapa[r.Rutina].push(r);
  });
  var rutinas = orden.map(function (n) {
    return { nombre: n, ejercicios: mapa[n].sort(function (a, b) { return num(a.Orden) - num(b.Orden); }) };
  });
  var ses = filas('sesiones').sort(function (a, b) { return a.Fecha < b.Fecha ? 1 : -1; });
  var ultimos = {}, records = {}, primeros = {}, historia = {};
  filas('series').forEach(function (s) {
    var n = s.Ejercicio, f = s.Fecha, peso = num(s.Peso_kg), reps = num(s.Reps);
    var u = ultimos[n];
    if (!u || f > u.fecha) ultimos[n] = u = { fecha: f, id: s.SesionID, sets: [] };
    if (u.id === s.SesionID) u.sets.push({ serie: num(s.Serie), peso: peso, reps: reps });
    var p0 = primeros[n];
    if (!p0 || f < p0.fecha) primeros[n] = p0 = { fecha: f, id: s.SesionID, peso: 0 };
    if (p0.id === s.SesionID && peso > p0.peso) p0.peso = peso;
    var hs = (historia[n] = historia[n] || {}), hx = hs[s.SesionID] || (hs[s.SesionID] = { fecha: f, peso: 0, reps: 0, e1rm: 0 });
    if (peso > hx.peso || (peso === hx.peso && reps > hx.reps)) { hx.peso = peso; hx.reps = reps; }
    if (peso * (1 + reps / 30) > hx.e1rm) hx.e1rm = Math.round(peso * (1 + reps / 30) * 10) / 10;
    var e1 = peso * (1 + reps / 30);
    if (peso > 0 && (!records[n] || e1 > records[n].e1rm)) records[n] = { ejercicio: n, peso: peso, reps: reps, e1rm: Math.round(e1 * 10) / 10 };
  });
  Object.keys(ultimos).forEach(function (n) { ultimos[n].sets.sort(function (a, b) { return a.serie - b.serie; }); });
  var hist = {};
  Object.keys(historia).forEach(function (n) { hist[n] = Object.keys(historia[n]).map(function (k) { return historia[n][k]; }).sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }); });
  var rec = Object.keys(records).map(function (n) { return records[n]; }).sort(function (a, b) { return b.e1rm - a.e1rm; });
  return { rutinas: rutinas, sesiones: ses.slice(0, 60), ultimos: ultimos, records: rec, primeros: primeros, historia: hist };
}

function saveSesion(d) {
  var perfil = getPerfil();
  var min = num(d.minutos);
  var met = METS_GYM[d.intensidad] || 5;
  var kcal = Math.round((met - 1) * num(perfil.peso_kg) * min / 60);
  var id = nuevoId(), fecha = d.fecha || hoy(), vol = 0;
  var fs = (d.series || []).map(function (s) {
    vol += num(s.reps) * num(s.peso);
    return [nuevoId(), id, fecha, s.ejercicio, num(s.serie), num(s.reps), num(s.peso)];
  });
  if (fs.length) {
    var sh = hoja('series');
    sh.getRange(sh.getLastRow() + 1, 1, fs.length, fs[0].length).setValues(fs);
  }
  hoja('sesiones').appendRow([id, fecha, d.rutina, min, d.intensidad, kcal, Math.round(vol), fs.length]);
  hoja('ejercicio').appendRow([id, fecha, 'Gym · ' + d.rutina, min, kcal]);
  var maxPeso = {};
  (d.series || []).forEach(function (s) { if (num(s.peso) > (maxPeso[s.ejercicio] || 0)) maxPeso[s.ejercicio] = num(s.peso); });
  var shr = hoja('rutinas'), nr = shr.getLastRow();
  if (nr > 1) {
    var vr = shr.getRange(2, 2, nr - 1, 3).getValues();
    for (var i = 0; i < vr.length; i++) if (vr[i][0] === d.rutina && maxPeso[vr[i][2]]) shr.getRange(i + 2, 7).setValue(maxPeso[vr[i][2]]);
  }
  return { dia: getDia(fecha), gym: getGym(), kcal: kcal };
}

function borrarSesionCompleta(id) {
  borrarPorId('ejercicio', id);
  borrarPorId('sesiones', id);
  var sh = hoja('series'), n = sh.getLastRow();
  if (n < 2) return;
  var v = sh.getRange(2, 2, n - 1, 1).getValues();
  for (var i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === String(id)) sh.deleteRow(i + 2);
}

function delSesion(id, fecha) { borrarSesionCompleta(id); return { dia: getDia(fecha), gym: getGym() }; }

function borrarRutinaFilas(nombre) {
  var sh = hoja('rutinas'), n = sh.getLastRow();
  if (n < 2 || !nombre) return;
  var v = sh.getRange(2, 2, n - 1, 1).getValues();
  for (var i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === String(nombre)) sh.deleteRow(i + 2);
}

function saveRutina(d) {
  borrarRutinaFilas(d.anterior || d.nombre);
  if (d.anterior && d.anterior !== d.nombre) borrarRutinaFilas(d.nombre);
  var rows = (d.ejercicios || []).map(function (e, i) {
    return [nuevoId(), d.nombre, i + 1, e.ejercicio, num(e.series) || 3, String(e.reps || '10'), (e.peso === '' || e.peso == null) ? '' : num(e.peso), d.dia || '', d.descripcion || '', d.nota || '', (e.meta === '' || e.meta == null) ? '' : num(e.meta)];
  });
  if (rows.length) { var sh = hoja('rutinas'); sh.getRange('F:F').setNumberFormat('@'); sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows); }
  return getGym();
}

function delRutina(nombre) { borrarRutinaFilas(nombre); return getGym(); }

function getHistorial(dias) {
  dias = dias || 14;
  var perfil = getPerfil();
  var reg = filas('registro'), ejer = filas('ejercicio');
  var out = [];
  var d = new Date();
  for (var i = 0; i < dias; i++) {
    var f = Utilities.formatDate(new Date(d.getTime() - i * 86400000), tz(), 'yyyy-MM-dd');
    out.push(resumenDia(f, perfil, reg, ejer));
  }
  return out;
}


/* ---------- Cuentas: cada persona tiene su propio Kalo ---------- */

var _LIBRO = null;
function libro() {
  if (_LIBRO) return _LIBRO;
  var up = PropertiesService.getUserProperties(), id = up.getProperty('KALO_SS');
  if (id) { try { _LIBRO = SpreadsheetApp.openById(id); return _LIBRO; } catch (e) {} }
  var lock = LockService.getUserLock(); lock.waitLock(20000);
  try {
    id = up.getProperty('KALO_SS');
    if (id) { try { _LIBRO = SpreadsheetApp.openById(id); return _LIBRO; } catch (e) {} }
    if (esDueno()) {
      _LIBRO = SpreadsheetApp.getActive();
    } else {
      try { _LIBRO = SpreadsheetApp.create('Kalo - Mi registro'); }
      catch (e) { Utilities.sleep(1500); _LIBRO = SpreadsheetApp.create('Kalo - Mi registro'); }
      up.setProperty('KALO_NUEVO', '1');
    }
    up.setProperty('KALO_SS', _LIBRO.getId());
  } finally { lock.releaseLock(); }
  return _LIBRO;
}

function esDueno() {
  var up = PropertiesService.getUserProperties(), v = up.getProperty('KALO_DUENO');
  if (v) return v === '1';
  var r = false;
  try {
    var a = SpreadsheetApp.getActive();
    r = !!(a && a.getOwner() && a.getOwner().getEmail() === Session.getEffectiveUser().getEmail());
  } catch (e) { r = false; }
  up.setProperty('KALO_DUENO', r ? '1' : '0');
  return r;
}

function infoCuenta() {
  var up = PropertiesService.getUserProperties();
  try { registrarUsuario(); } catch (e) {}
  return {
    admin: esAdmin(),
    email: Session.getEffectiveUser().getEmail(),
    dueno: esDueno(),
    nuevo: up.getProperty('KALO_NUEVO') === '1',
    ia: !!claveGemini(),
    iaPropia: !!up.getProperty('GEMINI_KEY'),
    hoja: 'https://docs.google.com/spreadsheets/d/' + libro().getId() + '/edit',
    app: URL_APP
  };
}

function bienvenidaVista() { PropertiesService.getUserProperties().deleteProperty('KALO_NUEVO'); return true; }

/* ---------- Gemini: registrar comidas escribiendo ---------- */

function claveGemini() {
  return PropertiesService.getUserProperties().getProperty('GEMINI_KEY') || PropertiesService.getScriptProperties().getProperty('GEMINI_KEY') || '';
}

function guardarClaveGemini(k) {
  k = String(k || '').trim();
  var up = PropertiesService.getUserProperties();
  if (!k) { up.deleteProperty('GEMINI_KEY'); return infoCuenta(); }
  up.setProperty('GEMINI_KEY', k);
  if (esDueno()) PropertiesService.getScriptProperties().setProperty('GEMINI_KEY', k);
  return infoCuenta();
}

function analizarComida(texto) {
  texto = String(texto || '').trim();
  if (!texto) throw new Error('Escribe lo que comiste.');
  var key = claveGemini();
  if (!key) throw new Error('Falta la clave de Gemini. Agrégala en Perfil.');
  var prompt = 'Eres nutricionista experto en comida colombiana. Analiza lo que comió la persona y separa cada alimento. ' +
    'Si no dice la cantidad, usa una porción típica en Colombia. Calcula kcal y macros con valores de tablas nutricionales confiables (USDA, ICBF). ' +
    'Responde SOLO con JSON con esta forma exacta: {"items":[{"nombre":"Arroz blanco","porcion":"1 taza (160 g)","kcal":205,"proteina":4.3,"carbohidratos":45,"grasa":0.4,"cafeina":0}]}. ' +
    'En "cafeina" pon los mg de cafeína del alimento según su tipo y tamaño (tinto, espresso, americano, latte, capuchino, cold brew, té, gaseosa cola, bebida energizante); 0 si no tiene. ' +
    'Nombres cortos en español, números sin unidades, un decimal como máximo.\n\nLo que comió: ' + texto;
  var cuerpo = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } };
  var modelos = ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-flash-lite-latest'], ultimo = '';
  for (var i = 0; i < modelos.length; i++) {
    var r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelos[i] + ':generateContent', {
      method: 'post', contentType: 'application/json', payload: JSON.stringify(cuerpo),
      headers: { 'x-goog-api-key': key }, muteHttpExceptions: true
    });
    var code = r.getResponseCode();
    if (code === 404) { ultimo = 'Modelo no disponible'; continue; }
    if (code === 400 || code === 403) throw new Error('Gemini rechazó la clave. Revísala en Perfil.');
    if (code === 429) throw new Error('Gemini está ocupado o llegaste al límite gratis. Intenta en un minuto.');
    if (code !== 200) { ultimo = 'Error ' + code; continue; }
    var j = JSON.parse(r.getContentText());
    var txt = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts[0].text;
    if (!txt) { ultimo = 'Respuesta vacía'; continue; }
    txt = String(txt).replace(/^```(json)?/i, '').replace(/```$/, '').trim();
    var data = JSON.parse(txt);
    var items = (data.items || []).map(function (x) {
      return { nombre: String(x.nombre || 'Comida'), porcion: String(x.porcion || ''), kcal: Math.round(num(x.kcal)),
        proteina: r1(num(x.proteina)), carbohidratos: r1(num(x.carbohidratos)), grasa: r1(num(x.grasa)), cafeina: Math.round(num(x.cafeina)) };
    }).filter(function (x) { return x.kcal > 0 || x.proteina > 0 || x.cafeina > 0; });
    if (!items.length) throw new Error('Gemini no reconoció comidas en el texto. Intenta describirlo de otra forma.');
    return items;
  }
  throw new Error('No pude conectar con Gemini (' + ultimo + ').');
}

function addVarias(d) {
  var sh = hoja('registro');
  (d.items || []).forEach(function (x) {
    var nom = String(x.nombre || 'Comida') + (x.porcion ? ' (' + x.porcion + ')' : '');
    sh.appendRow([nuevoId(), d.fecha || hoy(), ahora(), d.momento || 'Otro', nom, 1,
      r1(num(x.kcal)), r1(num(x.proteina)), r1(num(x.carbohidratos)), r1(num(x.grasa)), Math.round(num(x.cafeina) || cafeinaEstimada(x.nombre, x.porcion))]);
  });
  return getDia(d.fecha);
}

/* ---------- Editar una comida registrada ---------- */

function editarComida(id, d, fecha) {
  var sh = hoja('registro'), n = sh.getLastRow(), cab = HOJAS.registro;
  if (n < 2) return getDia(fecha);
  var ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) !== String(id)) continue;
    var fila = i + 2, row = sh.getRange(fila, 1, 1, cab.length).getValues()[0];
    var cq = cab.indexOf('Cantidad'), viejo = num(row[cq]) || 1, nuevo = num(d.cantidad);
    if (nuevo > 0 && nuevo !== viejo) {
      var f = nuevo / viejo;
      row[cq] = Math.round(nuevo * 1000) / 1000;
      ['Kcal', 'Proteina_g', 'Carbohidratos_g', 'Grasa_g'].forEach(function (c) { var k = cab.indexOf(c); row[k] = r1(num(row[k]) * f); });
      var kc = cab.indexOf('Cafeina_mg'); row[kc] = Math.round((row[kc] === '' ? cafeinaEstimada(row[cab.indexOf('Nombre')]) * viejo : num(row[kc])) * f);
    }
    if (d.momento) row[cab.indexOf('Momento')] = d.momento;
    if (d.icono !== undefined && d.icono !== null) setIcono(row[cab.indexOf('Nombre')], d.icono);
    sh.getRange(fila, 1, 1, cab.length).setValues([row]);
    break;
  }
  return getDia(fecha);
}

/* ---------- Reporte PDF mensual ---------- */

var LOGO_KALO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAYFBMVEVbW9X+/v4AAACoqOlaWtV3d9yKiuGZmeVaWtXa2vVaWtbm5vlaWtVlZdhWVtm7u+5aWtZaWtUAAP9AQP9VVeNgYN8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADmtmzCAAAAIHRSTlP+/wD/y////7f/Lf+N/xX/TXcBBAkIAAAAAAAAAAAAACXQw2wAAAElSURBVHjaxZbJsoQgDEVjM4gMak///6svTK/phXqz6ruxyroHEggEujX5u9N0IO3uvvuo2R1dyPkBWCMBimsHVk2Q9FqBN+hn4l0AR7BcBnYSaGdASwB9I08ieYoyIJKTAY60DBDaD5XMbAV2FSYWTJhlKppB/1zcyzYncPxsV0QWjYjjCYb9aA6Kxzf1qyAgNCMKJJ4gSQAOPdA3cJ49r+nWgZz7ZfYjUOfYzneQd2H5LFe2LnXVDsWuoULs+ON8WUt8tuZyWUnmu1BmqDSaP/zndLp1PaqSeELLe1vQU9EPUOEMXLLTEBpyB1ilrKGfSMtvPvFlLL7uxQ1F1rJ8boqCLGLpok+87T5bY0eBtT8dXlDfcq/P4+SxX4al98f4msGfP38qswcqA2NgWwAAAABJRU5ErkJggg==';
var MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function exportarPDF(mes) {
  mes = /^\d{4}-\d{2}$/.test(String(mes || '')) ? mes : hoy().slice(0, 7);
  var y = Number(mes.slice(0, 4)), m = Number(mes.slice(5, 7)), hoyTxt = hoy();
  var perfil = getPerfil(), reg = filas('registro'), ejer = filas('ejercicio');
  var dias = [], nd = new Date(y, m, 0).getDate();
  for (var d = 1; d <= nd; d++) {
    var f = mes + '-' + (d < 10 ? '0' : '') + d;
    if (f > hoyTxt) break;
    dias.push(resumenDia(f, perfil, reg, ejer));
  }
  var con = dias.filter(function (x) { return x.consumido > 0; });
  var sum = function (k) { return con.reduce(function (s, x) { return s + num(x[k]); }, 0); };
  var n = con.length || 1, defTot = sum('deficit'), protMeta = num(perfil.proteina_objetivo_g);
var vol = perfil.objetivo === 'volumen', bal = vol ? -defTot : defTot;
  var cumpleP = con.filter(function (x) { return protMeta && x.proteina >= protMeta; }).length;
  var pesos = getPesos().filter(function (p) { return String(p.Fecha).slice(0, 7) === mes; });
  var pIni = pesos.length ? num(pesos[0].Peso_kg) : null, pFin = pesos.length ? num(pesos[pesos.length - 1].Peso_kg) : null;
  var fmt = function (v) { return Math.round(v).toLocaleString('es-CO'); };
  var dec = function (v) { return String(r1(v)).replace('.', ','); };
  var tile = function (v, l, c) { return '<td style="width:25%;padding:6px"><div style="background:#F1F1FC;border-radius:12px;padding:12px 10px;text-align:center"><div style="font-size:20px;font-weight:bold;color:' + (c || '#161A2E') + '">' + v + '</div><div style="font-size:10px;color:#6B7091;margin-top:3px">' + l + '</div></div></td>'; };
  var filasT = dias.map(function (x, i) {
    var vacio = !x.consumido, bg = i % 2 ? '#FFFFFF' : '#F7F7FC';
    var pc = protMeta && x.proteina >= protMeta ? '#0FA97A' : '#161A2E';
    return '<tr style="background:' + bg + '"><td>' + Number(x.fecha.slice(8)) + ' ' + MESES_ES[m - 1].slice(0, 3) + '</td>' +
      (vacio ? '<td colspan="6" style="color:#9A9EB8;text-align:center">Sin registro</td>' :
        '<td>' + fmt(x.consumido) + '</td><td style="color:' + pc + ';font-weight:bold">' + dec(x.proteina) + '</td><td>' + dec(x.carbohidratos) + '</td><td>' + dec(x.grasa) + '</td><td>' + fmt(x.ejercicio) + '</td>' +
        '<td style="font-weight:bold;color:' + ((vol ? x.deficit <= 0 : x.deficit >= 0) ? '#0FA97A' : '#E5484D') + '">' + (x.deficit > 0 ? '-' : '+') + fmt(Math.abs(x.deficit)) + '</td>') + '</tr>';
  }).join('');
  var html = '<html><head><meta charset="utf-8"><style>' +
    'body{font-family:Arial,Helvetica,sans-serif;color:#161A2E;margin:28px 32px;font-size:11px}' +
    'table.d{width:100%;border-collapse:collapse;margin-top:6px}table.d th{background:#5B5BD6;color:#fff;font-size:10px;padding:7px 6px;text-align:left}' +
    'table.d td{padding:6px;border-bottom:1px solid #ECECF4;font-size:10.5px}h2{font-size:14px;margin:22px 0 4px}' +
    '</style></head><body>' +
    '<table style="width:100%;border-collapse:collapse"><tr><td style="width:56px"><img src="' + LOGO_KALO + '" width="44" height="44"></td>' +
    '<td><div style="font-size:24px;font-weight:bold;color:#5B5BD6">Kalo</div><div style="font-size:11px;color:#6B7091">Reporte de ' + MESES_ES[m - 1] + ' ' + y + '</div></td>' +
    '<td style="text-align:right;font-size:10px;color:#6B7091">' + Session.getEffectiveUser().getEmail() + '<br>Generado el ' + hoyTxt + '</td></tr></table>' +
    '<div style="height:4px;background:#5B5BD6;border-radius:2px;margin:14px 0 8px"></div>' +
    '<table style="width:100%;border-collapse:collapse"><tr>' +
    tile(con.length + ' / ' + dias.length, 'días registrados') + tile(fmt(sum('consumido') / n), 'kcal promedio al día') +
    tile(fmt(bal), vol ? 'superávit total (kcal)' : 'déficit total (kcal)', bal >= 0 ? '#0FA97A' : '#E5484D') + tile(dec(bal / 7700) + ' kg', vol ? 'peso ganado estimado' : 'grasa estimada', '#5B5BD6') +
    '</tr><tr>' +
    tile(dec(sum('proteina') / n) + ' g', 'proteína promedio', '#7C6BF2') + tile(protMeta ? cumpleP + ' días' : '-', 'cumpliste ' + (protMeta || '') + ' g de proteína') +
    tile(pIni !== null ? dec(pIni) + ' → ' + dec(pFin) : '-', 'peso del mes (kg)') + tile(pIni !== null ? (pFin - pIni > 0 ? '+' : '') + dec(pFin - pIni) + ' kg' : '-', 'cambio de peso', pIni !== null && (vol ? pFin >= pIni : pFin <= pIni) ? '#0FA97A' : '#161A2E') +
    '</tr></table>' +
    '<h2>Detalle por día</h2>' +
    '<table class="d"><tr><th>Día</th><th>Kcal comidas</th><th>Proteína g</th><th>Carbs g</th><th>Grasa g</th><th>Ejercicio kcal</th><th>' + (vol ? 'Balance' : 'Déficit') + '</th></tr>' + filasT + '</table>' +
    '<p style="font-size:9px;color:#9A9EB8;margin-top:18px">Meta diaria: ' + fmt(perfil.meta) + ' kcal · Proteína objetivo: ' + (protMeta || '-') + ' g · 7.700 kcal de déficit equivalen aprox. a 1 kg de grasa. Hecho con Kalo.</p>' +
    '</body></html>';
  var pdf = Utilities.newBlob(html, 'text/html', 'reporte.html').getAs('application/pdf');
  var nombre = 'Kalo - ' + MESES_ES[m - 1] + ' ' + y + '.pdf';
  return { nombre: nombre, b64: Utilities.base64Encode(pdf.getBytes()) };
}

/* ---------- Íconos personalizados por comida ---------- */

function baseNombre(n) { return String(n || '').replace(/\s*\(.*\)\s*$/, '').trim(); }

function setIcono(nombre, icono) {
  var base = baseNombre(nombre); if (!base) return true;
  var sh = hoja('iconos'); if (!sh) { setup(); sh = hoja('iconos'); }
  var n = sh.getLastRow(), vals = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues() : [];
  for (var i = 0; i < vals.length; i++) {
    if (String(vals[i][0]).toLowerCase() === base.toLowerCase()) {
      if (icono) sh.getRange(i + 2, 2).setValue(String(icono)); else sh.deleteRow(i + 2);
      return true;
    }
  }
  if (icono) sh.appendRow([base, String(icono)]);
  return true;
}

/* ---------- Administración (solo rcroman20@gmail.com) ---------- */

var ADMIN_EMAIL = 'rcroman20@gmail.com';
function esAdmin() { return String(Session.getEffectiveUser().getEmail() || '').toLowerCase() === ADMIN_EMAIL; }
function soloAdmin_() { if (!esAdmin()) throw new Error('Solo el administrador puede hacer esto.'); }
function regKey_(e) { return 'U:' + String(e || '').toLowerCase(); }
function leerReg_(e) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(regKey_(e)) || 'null'); } catch (x) { return null; } }
function guardarReg_(r) { PropertiesService.getScriptProperties().setProperty(regKey_(r.email), JSON.stringify(r)); }

function estaBloqueado() { var r = leerReg_(Session.getEffectiveUser().getEmail()); return !!(r && r.bloqueado); }

function registrarUsuario() {
  var email = Session.getEffectiveUser().getEmail(); if (!email) return null;
  var r = leerReg_(email) || {}, h = hoy();
  if (!r.foto) { var ft = fotoPerfil_(); if (ft) { r.foto = ft; if (r.ss) { r.email = email; guardarReg_(r); } } }
  if (r.ss && r.ultimo === h && (r.compartido || esAdmin())) return r;
  r.email = email; r.ss = libro().getId(); r.creado = r.creado || h; r.ultimo = h;
  if (!r.compartido && !esAdmin()) { try { libro().addEditor(ADMIN_EMAIL); r.compartido = true; } catch (e) { r.compartido = false; } }
  guardarReg_(r);
  return r;
}

// Foto de la cuenta de Google de quien abre Kalo (permiso: perfil básico)
function fotoPerfil_() {
  try {
    var res = UrlFetchApp.fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return '';
    return JSON.parse(res.getContentText()).picture || '';
  } catch (e) { return ''; }
}

function conLibroDe_(id, fn) { var prev = _LIBRO; try { _LIBRO = SpreadsheetApp.openById(id); return fn(); } finally { _LIBRO = prev; } }

function resumenUsuario_(r) {
  var u = { email: r.email, creado: r.creado || '', ultimo: r.ultimo || '', bloqueado: !!r.bloqueado, acceso: true, foto: r.foto || '',
    hoja: 'https://docs.google.com/spreadsheets/d/' + r.ss + '/edit', esAdmin: String(r.email).toLowerCase() === ADMIN_EMAIL };
  try {
    conLibroDe_(r.ss, function () {
      var p = getPerfil(), h = getHistorial(7), pes = getPesos(), reg = filas('registro');
      var con = h.filter(function (x) { return x.consumido > 0; }), n = con.length || 1;
      var s = function (k) { return con.reduce(function (a, x) { return a + num(x[k]); }, 0); };
      u.sexo = p.sexo; u.edad = p.edad; u.estatura = p.estatura_cm; u.peso = r1(num(p.peso_kg)); u.meta = p.meta; u.tdee = p.tdee;
      u.pesoMeta = p.peso_meta || ''; u.protObj = p.proteina_objetivo_g; u.deficitObj = p.deficit_objetivo;
      u.dias7 = con.length; u.kcal7 = Math.round(s('consumido') / n); u.def7 = Math.round(s('deficit')); u.prot7 = r1(s('proteina') / n);
      u.pesoIni = pes.length ? r1(num(pes[0].Peso_kg)) : null; u.pesoAct = pes.length ? r1(num(pes[pes.length - 1].Peso_kg)) : null; u.nPesos = pes.length;
      u.registros = reg.length; u.ultimaComida = reg.length ? reg.map(function (x) { return String(x.Fecha); }).sort().pop() : '';
    });
  } catch (e) { u.acceso = false; }
  return u;
}

function adminUsuarios() {
  soloAdmin_();
  var all = PropertiesService.getScriptProperties().getProperties(), out = [];
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('U:') !== 0) return;
    var r; try { r = JSON.parse(all[k]); } catch (e) { return; }
    if (r && r.ss) out.push(resumenUsuario_(r));
  });
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('E:') !== 0) return;
    var r; try { r = JSON.parse(all[k]); } catch (e) { return; }
    if (all['U:' + r.email]) return;
    out.push({ email: r.email, ultimo: String(r.fecha).slice(0, 10), creado: '', acceso: false, error: r.error, fallo: r.fecha, hoja: '#' });
  });
  out.sort(function (a, b) { return String(b.ultimo).localeCompare(String(a.ultimo)); });
  return out;
}

function adminDetalle(email) {
  soloAdmin_();
  var r = leerReg_(email); if (!r) throw new Error('No encontré ese usuario.');
  var d = resumenUsuario_(r);
  if (!d.acceso) return d;
  conLibroDe_(r.ss, function () {
    d.hist = getHistorial(14);
    d.pesos = getPesos().slice(-10).reverse();
    var reg = filas('registro');
    reg.sort(function (a, b) { return (String(b.Fecha) + String(b.Hora)).localeCompare(String(a.Fecha) + String(a.Hora)); });
    d.comidas = reg.slice(0, 25).map(function (x) { return { fecha: String(x.Fecha), momento: x.Momento, nombre: x.Nombre, kcal: num(x.Kcal), p: num(x.Proteina_g) }; });
  });
  return d;
}

function adminBloquear(email, bloquear) {
  soloAdmin_();
  if (String(email).toLowerCase() === ADMIN_EMAIL) throw new Error('No puedes bloquearte a ti mismo.');
  var r = leerReg_(email); if (!r) throw new Error('No encontré ese usuario.');
  r.bloqueado = !!bloquear; guardarReg_(r);
  return adminDetalle(email);
}

function adminQuitar(email) {
  soloAdmin_();
  if (String(email).toLowerCase() === ADMIN_EMAIL) throw new Error('No puedes quitarte a ti mismo.');
  PropertiesService.getScriptProperties().deleteProperty(regKey_(email));
  return adminUsuarios();
}

/* ---------- Errores de registro ---------- */

function registrarError_(e) {
  try {
    var email = String(Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || '').toLowerCase();
    if (!email) return;
    PropertiesService.getScriptProperties().setProperty('E:' + email, JSON.stringify({ email: email, error: String(e && e.message || e), fecha: hoy0_() }));
  } catch (x) {}
}
function hoy0_() { return Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd HH:mm'); }

function paginaError_(e) {
  var msg = String(e && e.message || e).replace(/</g, '&lt;');
  var html = '<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;margin:0 auto;padding:28px 20px;color:#161A2E">' +
    '<div style="width:52px;height:52px;border-radius:16px;background:#5B5BD6;color:#fff;display:grid;place-items:center;font-size:26px;font-weight:800">K</div>' +
    '<h2 style="margin:16px 0 6px">No pudimos crear tu Kalo</h2>' +
    '<p style="color:#6B7091;line-height:1.5;margin:0 0 16px">Kalo guarda tus datos en una hoja de Google en tu propio Drive y Google no la dejó crear. Casi siempre se arregla así:</p>' +
    '<ol style="line-height:1.6;padding-left:20px;margin:0 0 16px">' +
    '<li>Abre el enlace en <b>Chrome</b> o <b>Safari</b>, no dentro de WhatsApp, TikTok o Instagram.</li>' +
    '<li>Si tienes <b>varias cuentas de Google</b> en el navegador, ábrelo en una <b>pestaña de incógnito</b> y entra solo con una.</li>' +
    '<li>Revisa que tu <b>Google Drive tenga espacio</b> (drive.google.com).</li>' +
    '<li>Si usas una cuenta del trabajo o del colegio, prueba con tu <b>Gmail personal</b>.</li></ol>' +
    '<p style="color:#6B7091;font-size:13px">Detalle técnico: ' + msg + '</p></div>';
  return HtmlService.createHtmlOutput(html).setTitle('Kalo').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ---------- Migración: separar los datos del dueño del contenedor ---------- */

function migrarDatosDueno() {
  var cont = SpreadsheetApp.getActive(), up = PropertiesService.getUserProperties();
  var actual = up.getProperty('KALO_SS');
  if (actual && actual !== cont.getId()) { Logger.log('Ya estaba migrado: https://docs.google.com/spreadsheets/d/' + actual + '/edit'); return; }
  var nueva = SpreadsheetApp.create('Kalo - Mi registro (Roberto)');
  nueva.setSpreadsheetTimeZone(cont.getSpreadsheetTimeZone());
  var hojas = cont.getSheets();
  hojas.forEach(function (sh) { var c = sh.copyTo(nueva); c.setName(sh.getName()); });
  nueva.getSheets().forEach(function (sh) { if (!cont.getSheetByName(sh.getName())) nueva.deleteSheet(sh); });
  SpreadsheetApp.flush();
  var ok = hojas.every(function (sh) {
    var c = nueva.getSheetByName(sh.getName());
    return c && c.getLastRow() === sh.getLastRow() && c.getLastColumn() === sh.getLastColumn();
  });
  if (!ok) throw new Error('La copia no coincide, no se cambió nada. Copia: ' + nueva.getUrl());
  up.setProperty('KALO_SS', nueva.getId());
  var r = leerReg_(Session.getEffectiveUser().getEmail()); if (r) { r.ss = nueva.getId(); guardarReg_(r); }
  var info = cont.insertSheet('Kalo app');
  info.getRange('A1').setValue('Esta hoja es solo el contenedor de la app Kalo. Los datos de Roberto ahora están en:');
  info.getRange('A2').setValue(nueva.getUrl());
  hojas.forEach(function (sh) { cont.deleteSheet(sh); });
  Logger.log('Listo. Tus datos ahora están en: ' + nueva.getUrl());
}


/* ---------- Plan nutricional (pestaña Plan) ---------- */
var PLAN_CAB = ['Dia', 'Orden', 'Comida', 'Momento', 'Alimentos', 'Kcal', 'Proteina_g', 'Carbohidratos_g', 'Grasa_g'];
var PLAN_BASE = [
  ['Lunes', 1, 'Desayuno', 'Desayuno', '3 huevos cocidos + 2 panes árabes D1 + 1 manzana', 621, 33, 89, 17],
  ['Lunes', 2, 'Media mañana', 'Media mañana', '48 g de avena + 8 g de chía + 200 g de yogur griego Mio + 50 g de arándanos + 1 banano', 506, 29, 77, 10],
  ['Lunes', 3, 'Almuerzo', 'Almuerzo', 'Ejecutivo', 486, 32, 58, 14],
  ['Lunes', 4, 'Merienda', 'Algo', '1 Natri Proteínas + 1 banano', 262, 17, 42, 2],
  ['Lunes', 5, 'Cena', 'Cena', '2 latas de atún en agua (130 g c/u) + 2 huevos + 150 g de arroz blanco + 50 g de tomate y cebolla sofritos + 1 pan árabe D1', 795, 86, 79, 15],
  ['Martes', 1, 'Desayuno', 'Desayuno', '200 g de yogur griego Mio + 48 g de avena + 8 g de chía + 1 banano + 1 porción de mantequilla de maní Nuthos', 590, 34, 76, 18],
  ['Martes', 2, 'Media mañana', 'Media mañana', '3 huevos cocidos + 1 manzana + 1 banano', 410, 21, 54, 16],
  ['Martes', 3, 'Almuerzo', 'Almuerzo', '200 g de arroz blanco + 180 g de carne desmechada + 100 g de plátano verde + ensalada', 747, 54, 92, 19],
  ['Martes', 4, 'Merienda', 'Algo', '200 g de yogur griego Mio + 50 g de arándanos + 1 porción de mantequilla de maní Nuthos', 302, 25, 21, 13],
  ['Martes', 5, 'Cena', 'Cena', '250 g de pechuga asada + 300 g de papa cocida + ensalada', 682, 83, 62, 10],
  ['Miércoles', 1, 'Desayuno', 'Desayuno', '3 huevos cocidos + 2 panes árabes D1 + 1 banano', 631, 33, 91, 17],
  ['Miércoles', 2, 'Media mañana', 'Media mañana', '200 g de yogur griego Mio + 48 g de avena + 1 manzana', 433, 27, 64, 8],
  ['Miércoles', 3, 'Almuerzo', 'Almuerzo', 'Ejecutivo', 486, 32, 58, 14],
  ['Miércoles', 4, 'Merienda', 'Algo', '1 Natri Proteínas + 1 porción de mantequilla de maní Nuthos + 1 banano', 375, 22, 48, 10],
  ['Miércoles', 5, 'Cena', 'Cena', '250 g de pollo guisado + 250 g de arroz blanco + 100 g de plátano verde cocido + ensalada', 803, 61, 109, 15],
  ['Jueves', 1, 'Desayuno', 'Desayuno', '200 g de yogur griego Mio + 48 g de avena + 8 g de chía + 1 banano', 477, 29, 70, 10],
  ['Jueves', 2, 'Media mañana', 'Media mañana', '3 huevos cocidos + 2 panes árabes D1', 526, 32, 64, 17],
  ['Jueves', 3, 'Almuerzo', 'Almuerzo', '200 g de arroz blanco + 150 g de carne de res asada + ensalada', 561, 45, 59, 15],
  ['Jueves', 4, 'Merienda', 'Algo', '1 Natri Proteínas + 1 banano + 1 porción de mantequilla de maní Nuthos', 375, 22, 48, 10],
  ['Jueves', 5, 'Cena', 'Cena', '220 g de pechuga asada + 200 g de papa criolla cocida + 150 g de yogur griego Mio con 50 g de arándanos', 681, 87, 52, 12],
  ['Viernes', 1, 'Desayuno', 'Desayuno', '3 huevos cocidos + 2 panes árabes D1 + 1 manzana', 621, 33, 89, 17],
  ['Viernes', 2, 'Media mañana', 'Media mañana', '48 g de avena + 8 g de chía + 200 g de yogur griego Mio + 50 g de arándanos + 2 huevos cocidos', 541, 41, 51, 20],
  ['Viernes', 3, 'Almuerzo', 'Almuerzo', 'Ejecutivo', 486, 32, 58, 14],
  ['Viernes', 4, 'Merienda', 'Algo', '1 Natri Proteínas + 1 porción de mantequilla de maní Nuthos + 1 banano', 375, 22, 48, 10],
  ['Viernes', 5, 'Cena', 'Cena', '1 Subway de pollo rostizado + 200 g de yogur griego Mio + 1 banano', 655, 45, 92, 12]
];

function planHoja_() {
  var ss = libro();
  var sh = ss.getSheetByName('Plan');
  if (!sh) {
    sh = ss.insertSheet('Plan');
    sh.getRange(1, 1, 1, PLAN_CAB.length).setValues([PLAN_CAB]);
    if (esDueno()) sh.getRange(2, 1, PLAN_BASE.length, PLAN_CAB.length).setValues(PLAN_BASE);
  }
  return sh;
}

function planNombre_(dia, comida) { return 'Plan · ' + dia + ' · ' + comida; }

function planItems_() {
  var sh = planHoja_();
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, PLAN_CAB.length).getValues()
    .filter(function (r) { return String(r[0]).trim() !== ''; })
    .map(function (r) {
      return { dia: String(r[0]).trim(), orden: num(r[1]), comida: String(r[2]).trim(), momento: String(r[3] || 'Otro').trim(),
        alimentos: String(r[4]), kcal: num(r[5]), p: num(r[6]), c: num(r[7]), g: num(r[8]) };
    });
}

function getPlan(fecha) {
  fecha = fecha || hoy();
  var sh = planHoja_();
  var n = sh.getLastRow();
  var items = [];
  if (n >= 2) {
    items = sh.getRange(2, 1, n - 1, PLAN_CAB.length).getValues()
      .filter(function (r) { return String(r[0]).trim() !== ''; })
      .map(function (r) {
        return { dia: String(r[0]).trim(), orden: num(r[1]), comida: String(r[2]).trim(), momento: String(r[3] || 'Otro').trim(),
          alimentos: String(r[4]), kcal: num(r[5]), p: num(r[6]), c: num(r[7]), g: num(r[8]) };
      });
  }
  var hechos = {};
  filas('registro').forEach(function (r) {
    var nom = String(r.Nombre);
    if (fechaTxt(r.Fecha) === fecha && nom.indexOf('Plan · ') === 0) hechos[nom] = r.ID;
  });
  items.forEach(function (it) { it.id = hechos[planNombre_(it.dia, it.comida)] || ''; });
  return { fecha: fecha, items: items };
}

function marcarPlan(d) {
  var fecha = d.fecha || hoy();
  var nombre = planNombre_(d.dia, d.comida);
  var ya = filas('registro').filter(function (r) { return fechaTxt(r.Fecha) === fecha && String(r.Nombre) === nombre; });
  if (d.marcar) {
    if (!ya.length) {
      var it = planItems_().filter(function (x) { return x.dia === d.dia && x.comida === d.comida; })[0];
      if (!it) throw new Error('No encontré esa comida en tu plan.');
      hoja('registro').appendRow([nuevoId(), fecha, ahora(), it.momento, nombre, 1, it.kcal, it.p, it.c, it.g, 0]);
    }
  } else {
    ya.forEach(function (r) { borrarPorId('registro', r.ID); });
  }
  return { dia: getDia(fecha), plan: getPlan(fecha) };
}
