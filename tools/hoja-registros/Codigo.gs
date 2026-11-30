/**
 * Sanar y Criar: recibe los registros de la guía gratuita y los anota en la
 * hoja «Registros». Se publica como aplicación web (Ejecutar como: yo; acceso:
 * cualquier usuario). Solo acepta envíos con la clave de las propiedades del
 * script (SC_SECRET); la misma está en Railway como SC_SHEETS_SECRET.
 */
var HOJA = 'Registros';
var COLUMNAS = ['Fecha de registro', 'Nombre', 'Apellido', 'Correo', 'Origen', 'event_id'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var clave = PropertiesService.getScriptProperties().getProperty('SC_SECRET');
    if (!clave || d.secret !== clave) return responder({ ok: false, error: 'clave' });
    if (!/^user_[0-9a-f-]{36}$/.test(d.event_id || '')) return responder({ ok: false, error: 'event_id' });
    lock.waitLock(15000);
    var hoja = preparar();
    var ultima = hoja.getLastRow();
    if (ultima > 1) {
      var ya = hoja.getRange(2, 6, ultima - 1, 1).createTextFinder(d.event_id).matchEntireCell(true).findNext();
      if (ya) return responder({ ok: true, repetido: true });
    }
    var fila = [d.fecha_registro, d.nombre, d.apellido, d.correo, d.origen, d.event_id].map(texto);
    if (ultima >= hoja.getMaxRows()) hoja.insertRowsAfter(hoja.getMaxRows(), 100);
    var rango = hoja.getRange(ultima + 1, 1, 1, COLUMNAS.length);
    rango.setNumberFormat('@');
    rango.setValues([fila]);
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } catch (err) {
    return responder({ ok: false, error: 'interno' });
  } finally {
    lock.releaseLock();
  }
}

function preparar() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }
  return hoja;
}

/** Texto sin fórmulas. */
function texto(v) {
  var s = String(v == null ? '' : v).slice(0, 320);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function responder(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
