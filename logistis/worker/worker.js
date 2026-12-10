// Λογιστικός Βοηθός — Cloudflare Worker v1.03 (build 20261210.1420) — by Lambros Kazan
// Receives a question from the app, asks Claude with web search limited to official Greek sources,
// and returns the answer with the source links.
// Secrets (Cloudflare → Worker → Settings → Variables and Secrets):
//   ANTHROPIC_API_KEY  your key from console.anthropic.com
//   ACCESS_CODE        the code you give to the people who may use the app
// Optional variables: MODEL (default claude-sonnet-5-5), DAILY_LIMIT (needs a KV binding named LIMITS)

const ALLOWED_ORIGINS = ['https://teiresias777.github.io'];
const DOMAINS = [
  'aade.gr', 'e-efka.gov.gr', 'efka.gov.gr', 'ypergasias.gov.gr', 'et.gr', 'minfin.gov.gr',
  'gsis.gr', 'ergani.gov.gr', 'taxheaven.gr', 'kodiko.gr', 'e-nomothesia.gr', 'elte.org.gr', 'oe-e.gr'
];

const SYSTEM = (today, data) => `Είσαι βοηθός αναφοράς για Έλληνα λογιστή: εργατικά, ασφαλιστικά/συντάξεις, φορολογία εισοδήματος, βιβλία (ΕΛΠ ν.4308/2014), ΦΠΑ, myDATA, ΚΦΔ. Σήμερα: ${today}.
Κανόνες:
- Αν η ερώτηση αφορά ισχύοντα ποσά, προθεσμίες, εγκυκλίους ή κάτι που μπορεί να άλλαξε, ψάξε με το εργαλείο web_search (στα ελληνικά, με αριθμό νόμου/ΠΟΛ/εγκυκλίου όταν υπάρχει) και διάβασε την επίσημη πηγή.
- Χρησιμοποίησε και τα ΑΠΟΣΠΑΣΜΑΤΑ από τη βιβλιοθήκη του λογιστή όταν δίνονται, γράφοντας «Πηγή: <τίτλος>».
- Σε κάθε ισχυρισμό δώσε νομική βάση (νόμος, άρθρο, παράγραφος, ΠΟΛ/Ε./εγκύκλιος). Μην επινοείς αριθμούς νόμων.
- Ξεχώρισε τι λέει ρητά το κείμενο από τη δική σου ερμηνεία. Αν κάτι δεν επιβεβαιώνεται, γράψε «προς επιβεβαίωση».
- Όταν υπολογίζεις, δείξε τα βήματα.
- Απάντα στα ελληνικά, σύντομα και πρακτικά, σε απλό κείμενο χωρίς markdown πινάκων.
ΣΤΟΙΧΕΙΑ ΤΗΣ ΕΦΑΡΜΟΓΗΣ (έρευνα Δεκ. 2026, "v" επιβεβαιωμένο, "u" προς επιβεβαίωση): ${data}`;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, x-access-code',
      'Vary': 'Origin'
    };
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'content-type': 'application/json; charset=utf-8' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'origin' }, 403);
    if (!env.ACCESS_CODE || req.headers.get('x-access-code') !== env.ACCESS_CODE) return json({ error: 'code' }, 401);

    // Optional daily limit (KV namespace bound as LIMITS)
    if (env.LIMITS && env.DAILY_LIMIT) {
      const key = 'd' + new Date().toISOString().slice(0, 10);
      const n = parseInt(await env.LIMITS.get(key) || '0', 10);
      if (n >= parseInt(env.DAILY_LIMIT, 10)) return json({ error: 'limit' }, 429);
      await env.LIMITS.put(key, String(n + 1), { expirationTtl: 172800 });
    }

    let b;
    try { b = await req.json(); } catch { return json({ error: 'bad' }, 400); }
    const q = String(b.q || '').slice(0, 2000).trim();
    if (!q) return json({ error: 'empty' }, 400);

    let hist = (Array.isArray(b.history) ? b.history : []).slice(-6)
      .filter(m => m && (m.role === 'user' || m.role === 'assistant'))
      .map(m => ({ role: m.role, content: String(m.content || '').slice(0, 6000) || '…' }));
    while (hist.length && hist[0].role !== 'user') hist.shift();
    const ex = (Array.isArray(b.excerpts) ? b.excerpts : []).slice(0, 5)
      .map(e => `[${String(e.title || '').slice(0, 200)}]\n${String(e.text || '').slice(0, 1600)}`).join('\n\n');
    const data = JSON.stringify(b.data || []).slice(0, 14000);
    const today = String(b.today || new Date().toISOString().slice(0, 10)).slice(0, 20);

    const messages = [...hist, { role: 'user', content: (ex ? `ΑΠΟΣΠΑΣΜΑΤΑ ΑΠΟ ΤΗ ΒΙΒΛΙΟΘΗΚΗ ΤΟΥ ΛΟΓΙΣΤΗ:\n${ex}\n\n` : '') + 'ΕΡΩΤΗΣΗ: ' + q }];
    const body = {
      model: env.MODEL || 'claude-sonnet-5-5',
      max_tokens: 3000,
      system: SYSTEM(today, data),
      messages,
      tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5, allowed_domains: DOMAINS }]
    };

    let text = '';
    const src = new Map();
    for (let turn = 0; turn < 3; turn++) {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify(body)
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) return json({ error: 'api', detail: d.error && d.error.message }, 502);
      for (const c of d.content || []) {
        if (c.type === 'text') {
          text += c.text;
          for (const x of c.citations || []) if (x.url) src.set(x.url, x.title || x.url);
        }
      }
      if (d.stop_reason !== 'pause_turn') break;
      body.messages = [...body.messages, { role: 'assistant', content: d.content }];
    }
    return json({ text: text.trim(), sources: [...src].map(([url, title]) => ({ url, title })) });
  }
};
