const SHEET_ID = '1Ytnq_fs6vIsLGb_CgS_KQyM6gnzVBtrh2qOtvoJZifY';
function doPost(e) {
  const json = value => ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('LEADS_SECRET');
    if (!secret || d.token !== secret) return json({ok:false});
    if (typeof d.nome !== 'string' || typeof d.email !== 'string' || !/^\d{10,11}$/.test(d.whatsapp) || typeof d.visitaDecorado !== 'boolean') return json({ok:false});
    // Prefixo impede que conteúdo informado pelo visitante seja tratado como fórmula.
    const text = value => "'" + String(value).slice(0,500);
    lock.waitLock(15000);
    const book = SpreadsheetApp.openById(SHEET_ID);
    const sheet = book.getSheetByName('Leads LP') || book.insertSheet('Leads LP');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Data (São Paulo)','Nome','WhatsApp','E-mail','Objetivo','Prazo de compra','Visitar decorado','Origem']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([Utilities.formatDate(new Date(),'America/Sao_Paulo','dd/MM/yyyy HH:mm:ss'),text(d.nome),text(d.whatsapp),text(d.email),text(d.objetivo),text(d.prazo),d.visitaDecorado?'Sim':'Não','LP Merano']);
    SpreadsheetApp.flush();
    return json({ok:true});
  } catch (error) { return json({ok:false}); }
  finally { if (lock.hasLock()) lock.releaseLock(); }
}
