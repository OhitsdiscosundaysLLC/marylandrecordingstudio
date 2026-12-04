// Builds the outreach tracker seed from docs/backlink-prospects.csv + docs/outreach-messages.md.
// Output: content/outreach-seed.json (POSTed once to the admin seed action; existing rows are never overwritten).
import fs from 'node:fs';
const csv = fs.readFileSync('docs/backlink-prospects.csv', 'utf8');
function parseCSV(t) { const rows = []; let row = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; } if (f || row.length) { row.push(f); rows.push(row); } return rows; }
const [head, ...data] = parseCSV(csv).filter((r) => r.length > 1);
const P = data.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] || ''])));
const md = fs.readFileSync('docs/outreach-messages.md', 'utf8');
const msgs = {};
for (const m of md.matchAll(/^### (\d+)\. (.+)\n([\s\S]*?)(?=\n### |\n---|\n## )/gm)) {
  const block = m[3]; const to = (block.match(/\*\*To:\*\*\s*(.+)/) || [])[1] || ''; const subject = (block.match(/\*\*Subject:\*\*\s*(.+)/) || [])[1] || '';
  const body = block.split('\n').filter((l) => !/^\*\*(To|Subject):\*\*/.test(l)).join('\n').trim();
  msgs[+m[1]] = { title: m[2].trim(), to, subject, body };
}
// Message number -> CSV organization (by distinctive name fragment).
const MAP = { 1: 'WTMD', 2: 'WYPR', 3: 'WEAA', 4: 'Baltimore Beat', 5: 'Baltimore Banner', 6: 'Independent Radio FM', 7: 'StudioRecord.world', 8: 'SoundBetter', 9: 'Yelp - Disco Sundays', 10: 'Apple Business Connect', 11: 'Bing Places', 12: 'Arts Council of Anne Arundel', 13: 'Anne Arundel Arts', 14: 'Howard County Arts Council', 15: 'Maryland State Arts Council', 16: 'Music City Maryland', 17: 'Baltimore County Public Library', 18: 'Part-Time Rockstar', 19: 'Sanity Lounge', 20: 'Music Industry How To', 21: 'UMBC', 22: 'CCBC', 23: 'Anne Arundel Community College', 24: 'Howard Community College', 25: 'Recording Connection', 26: 'Beats Not Bullets', 27: 'Jason Geise', 28: 'Dara Kamilah', 29: 'Other reviewing clients', 30: 'Peabody Tuned-In' };
// Officially published addresses (source checked 2026-11-30). Never guessed.
const PUBLISHED = {
  1: ['localmusic@wtmd.org', 'Published on wtmd.org (local music submissions)'],
  2: ['newsgroup@wypr.org', 'Published on wypr.org/contact-us as "Newsroom & News Tips" (checked 2026-11-30)'],
  3: ['weaa.web@gmail.com', 'Published on weaa.org/contact-us as "General Inquiry" (checked 2026-11-30)'],
  4: ['music@baltimorebeat.com', 'Published by Baltimore Beat for music submissions'],
  15: ['caitlin@mdartplace.org', 'msac.org/resources/resource-bulletin: "send it to Caitlin Gill" (checked 2026-11-30)'],
  23: ['iawardenski@aacc.edu', 'AACC catalog lists Ian Wardenski as Music Technology Track contact (checked 2026-11-30)'],
};
const ACTIONS = new Set([8, 9, 10, 11, 13, 25]); // listings/forms done by the owner, not email
// Accuracy edits after review (2026-11-30): don't imply a launch date we haven't confirmed.
const FIX = { 23: (b) => b.replace('congratulations on launching the music technology track.', "we saw AACC's Music Technology Track and the Recording Industry Techniques courses.") };
const SIGN = '\n\nThanks,\nThe team at Maryland Recording Studio by Disco Sundays\nHanover, MD · +1 (833) 559-7876\nhttps://www.marylandrecordingstudio.com';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const used = new Map();
for (const [n, frag] of Object.entries(MAP)) { const i = P.findIndex((p) => p['Organization name'].includes(frag)); if (i < 0) throw new Error('no csv row for #' + n + ' ' + frag); used.set(i, +n); }
const out = P.map((p, i) => {
  const n = used.get(i); const m = n ? msgs[n] : null; const pub = n && PUBLISHED[n];
  const csvEmail = (p['Contact email or official contact page'].match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/) || [])[0] || '';
  const email = pub ? pub[0] : csvEmail;
  const needsInput = m && /\[[^\]]+\]/.test(m.subject + m.body);
  let status = 'Researched', notes = [];
  if (n === 15) { notes.push('On hold: this offers a free workshop that has not been scheduled. Only approve once a real workshop date and page exist.'); }
  else if (m && ACTIONS.has(n)) notes.push('Owner action (listing / form), not an email.');
  else if (m && email && !needsInput) status = 'Ready for approval';
  else if (m && email && needsInput) { status = 'Ready for approval'; notes.push('Fill the [bracketed] release details (and get the artist\'s permission) before approving.'); }
  else if (m) notes.push('No published email; contact via ' + (m.to || p['Contact email or official contact page']).replace(/^via /, '') + '. Add an address only if one is published.');
  if (pub) notes.push('Address source: ' + pub[1]);
  if (/client/.test(p['Organization name'])) notes.push('Existing client: owner sends personally.');
  return { prospect_key: slug(p['Organization name']), org: p['Organization name'], website: p['Website'], contact_name: p['Contact person (if public)'], email, contact_channel: p['Contact email or official contact page'], opportunity: p['Proposed collaboration'], priority: p['Priority'], msg_no: n || null, subject: m ? m.subject : '', body: m ? (FIX[n] ? FIX[n](m.body) : m.body) + (ACTIONS.has(n) ? '' : SIGN) : '', status, notes: notes.join(' ') };
});
const keys = new Set(out.map((o) => o.prospect_key)); if (keys.size !== out.length) throw new Error('duplicate keys');
fs.writeFileSync('content/outreach-seed.json', JSON.stringify(out, null, 1));
console.log('rows', out.length, 'high', out.filter((o) => o.priority === 'High').length, 'messages', out.filter((o) => o.body).length, 'ready', out.filter((o) => o.status === 'Ready for approval').map((o) => '#' + o.msg_no + ' ' + o.org).join('; '));
