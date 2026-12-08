module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ok:false});
  const url = process.env.GOOGLE_SCRIPT_URL, token = process.env.LEADS_SECRET;
  if (!url || !token) return res.status(503).json({ok:false});
  try {
    const d = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!d || JSON.stringify(d).length > 6000 || typeof d.nome !== 'string' || d.nome.trim().split(/\s+/).length < 2 || !/^\d{10,11}$/.test(d.whatsapp) || typeof d.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || typeof d.visitaDecorado !== 'boolean' || !['Morar','Investir','Conhecer o decorado','Ainda estou avaliando'].includes(d.objetivo) || !['Imediatamente','Nos próximos 3 meses','De 3 a 6 meses','Acima de 6 meses'].includes(d.prazo)) return res.status(400).json({ok:false});
    const response = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token,nome:d.nome.trim(),whatsapp:d.whatsapp,email:d.email.trim(),objetivo:d.objetivo,prazo:d.prazo,visitaDecorado:d.visitaDecorado}),signal:AbortSignal.timeout(20000)});
    const result = await response.json();
    if (!response.ok || result.ok !== true) return res.status(502).json({ok:false});
    return res.status(200).json({ok:true});
  } catch { return res.status(502).json({ok:false}); }
};
