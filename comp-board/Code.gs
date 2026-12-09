/**
 * Comp Board: a no-login competition board for gym members.
 * Data lives in the Google Sheet this script is attached to.
 *
 * SETUP (once): see SETUP.md in the same folder.
 *
 * ---- Your settings: change these, then Deploy > Manage deployments > Edit > New version ----
 */
const SETTINGS = {
  gymName: 'Ballarat Goldfields CrossFit',
  adminPin: 'change-me'           // Your private PIN for adding comps and tidying entries. Pick something only you know.
};
/* ---- End of settings. You don't need to change anything below this line. ---- */

const COMP_COLS = ['id', 'name', 'kind', 'venue', 'link', 'notes', 'days', 'updated', 'leaderboard'];
const ENTRY_COLS = ['id', 'comp', 'name', 'team', 'format', 'partner', 'day', 'wave', 'division', 'result', 'notes', 'ts', 'key'];
const CHEER_COLS = ['id', 'entry', 'from', 'msg', 'ts', 'key'];
const MAX_ENTRIES = 3000;
const MAX_CHEERS = 8000;
const MAX_CHEERS_PER_ENTRY = 150;

function doGet() {
  const t = HtmlService.createTemplateFromFile('Index');
  t.cfg = JSON.stringify({ gymName: SETTINGS.gymName }).replace(/</g, '\\u003c');
  return t.evaluate()
    .setTitle(SETTINGS.gymName + ' Comp Board')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Run this once from the editor (select setup, press Run). It creates the tabs and adds your first comps. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  const comps = sheet_('Comps', COMP_COLS);
  sheet_('Entries', ENTRY_COLS);
  sheet_('Cheers', CHEER_COLS);
  if (comps.getLastRow() < 2) {
    SEED_COMPS.forEach(c => append_(comps, COMP_COLS.map(k => k === 'days' ? JSON.stringify(c.days) : k === 'updated' ? new Date().toISOString() : (c[k] || ''))));
  }
  ss.toast('Comp Board is set up. Now deploy it as a web app.');
}

/* ---------- Called from the page ---------- */

function getBoard() {
  const comps = rows_('Comps', COMP_COLS).map(c => {
    let days = [];
    try { days = JSON.parse(c.days || '[]'); } catch (e) {}
    return { id: c.id, name: c.name, kind: c.kind, venue: c.venue, link: c.link, leaderboard: c.leaderboard, notes: c.notes, days: days };
  }).filter(c => c.id);
  const entries = rows_('Entries', ENTRY_COLS).filter(e => e.id).map(e => {
    const out = {};
    ENTRY_COLS.forEach(k => { if (k !== 'key') out[k] = e[k]; });
    return out;
  });
  const ids = {};
  entries.forEach(e => { ids[e.id] = true; });
  const cheers = rows_('Cheers', CHEER_COLS).filter(c => c.id && ids[c.entry])
    .map(c => ({ id: c.id, entry: c.entry, from: c.from, msg: c.msg, ts: c.ts }));
  return { comps: comps, entries: entries, cheers: cheers };
}

function checkPin(pin) {
  return isAdmin_(pin);
}

/** Add or update an entry. Members prove an entry is theirs with the key their phone saved when they added it. */
function saveEntry(e, key, pin) {
  return locked_(() => {
    const sh = sheet_('Entries', ENTRY_COLS);
    const clean = {
      comp: str_(e.comp, 80), name: str_(e.name, 80), team: str_(e.team, 60), day: str_(e.day, 10),
      format: ['Singles', 'Doubles', 'Relay'].indexOf(e.format) >= 0 ? e.format : '', partner: str_(e.partner, 200),
      wave: String(e.wave || '').split(/[,\s]+/).filter(t => /^\d{1,2}:\d{2}$/.test(t)).slice(0, 10).join(', '),
      division: str_(e.division, 60), result: str_(e.result, 20), notes: str_(e.notes, 120)
    };
    if (!clean.name) throw new Error('Add your name.');
    if (!rows_('Comps', COMP_COLS).some(c => c.id === clean.comp)) throw new Error('That comp is no longer on the board.');
    const admin = isAdmin_(pin);
    if (e.id) {
      const r = findRow_(sh, e.id);
      if (!r) throw new Error('That entry was removed.');
      const stored = sh.getRange(r, ENTRY_COLS.indexOf('key') + 1).getValue();
      if (!admin && (!key || stored !== hash_(key))) throw new Error('Only the person who added this entry, or the gym, can change it.');
      const row = ENTRY_COLS.map(k => k === 'id' ? e.id : k === 'key' ? stored : k === 'ts' ? new Date().toISOString() : safe_(clean[k]));
      sh.getRange(r, 1, 1, row.length).setNumberFormat('@').setValues([row]);
      return { id: e.id };
    }
    if (sh.getLastRow() > MAX_ENTRIES) throw new Error('The board is full. Let the gym know.');
    const id = Utilities.getUuid().slice(0, 12);
    const newKey = Utilities.getUuid();
    append_(sh, ENTRY_COLS.map(k => k === 'id' ? id : k === 'key' ? hash_(newKey) : k === 'ts' ? new Date().toISOString() : safe_(clean[k])));
    return { id: id, key: newKey };
  });
}

function deleteEntry(id, key, pin) {
  return locked_(() => {
    const sh = sheet_('Entries', ENTRY_COLS);
    const r = findRow_(sh, id);
    if (!r) return true;
    const stored = sh.getRange(r, ENTRY_COLS.indexOf('key') + 1).getValue();
    if (!isAdmin_(pin) && (!key || stored !== hash_(key))) throw new Error('Only the person who added this entry, or the gym, can remove it.');
    sh.deleteRow(r);
    removeCheers_([id]);
    return true;
  });
}

/** Good luck and congrats messages. Anyone with the link can send one; the sender or the gym can remove it. */
function addCheer(entryId, from, msg) {
  return locked_(() => {
    const name = str_(from, 40), text = str_(msg, 160);
    if (!name) throw new Error('Add your name so they know who it is from.');
    if (!text) throw new Error('Write a message first.');
    if (!findRow_(sheet_('Entries', ENTRY_COLS), entryId)) throw new Error('That entry was removed.');
    const sh = sheet_('Cheers', CHEER_COLS);
    if (sh.getLastRow() > MAX_CHEERS) throw new Error('The message board is full. Let the gym know.');
    const n = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues().filter(r => r[0] === entryId).length : 0;
    if (n >= MAX_CHEERS_PER_ENTRY) throw new Error('This athlete has a full inbox of good vibes already!');
    const id = Utilities.getUuid().slice(0, 12), key = Utilities.getUuid();
    append_(sh, [id, entryId, safe_(name), safe_(text), new Date().toISOString(), hash_(key)]);
    return { id: id, key: key };
  });
}

function deleteCheer(id, key, pin) {
  return locked_(() => {
    const sh = sheet_('Cheers', CHEER_COLS);
    const r = findRow_(sh, id);
    if (!r) return true;
    const stored = sh.getRange(r, CHEER_COLS.indexOf('key') + 1).getValue();
    if (!isAdmin_(pin) && (!key || stored !== hash_(key))) throw new Error('Only the person who sent this, or the gym, can remove it.');
    sh.deleteRow(r);
    return true;
  });
}

function removeCheers_(entryIds) {
  const sh = sheet_('Cheers', CHEER_COLS);
  const n = sh.getLastRow() - 1;
  if (n < 1 || !entryIds.length) return;
  const set = {};
  entryIds.forEach(i => { set[i] = true; });
  const col = sh.getRange(2, 2, n, 1).getValues();
  for (let i = col.length - 1; i >= 0; i--) if (set[col[i][0]]) sh.deleteRow(i + 2);
}

function saveComp(c, pin) {
  if (!isAdmin_(pin)) throw new Error('Only the gym can change comps.');
  return locked_(() => {
    const sh = sheet_('Comps', COMP_COLS);
    const days = (Array.isArray(c.days) ? c.days : [])
      .map(d => ({ date: str_(d.date, 10), info: str_(d.info, 400) }))
      .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d.date))
      .sort((a, b) => a.date < b.date ? -1 : 1);
    const name = str_(c.name, 100);
    if (!name || !days.length) throw new Error('Add a name and at least one date.');
    const link = str_(c.link, 300);
    if (link && !/^https:\/\//.test(link)) throw new Error('Links need to start with https://');
    const board = str_(c.leaderboard, 300);
    if (board && !/^https:\/\//.test(board)) throw new Error('Links need to start with https://');
    const id = c.id || (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'comp') + '-' + Date.now().toString(36);
    const row = [id, safe_(name), safe_(str_(c.kind, 40)), safe_(str_(c.venue, 120)), link, safe_(str_(c.notes, 600)), JSON.stringify(days), new Date().toISOString(), board];
    const r = c.id ? findRow_(sh, c.id) : 0;
    if (r) sh.getRange(r, 1, 1, row.length).setNumberFormat('@').setValues([row]); else append_(sh, row);
    return { id: id };
  });
}

function deleteComp(id, pin) {
  if (!isAdmin_(pin)) throw new Error('Only the gym can delete comps.');
  return locked_(() => {
    const sh = sheet_('Comps', COMP_COLS);
    const r = findRow_(sh, id);
    if (r) sh.deleteRow(r);
    const es = sheet_('Entries', ENTRY_COLS);
    const ids = es.getLastRow() > 1 ? es.getRange(2, 2, es.getLastRow() - 1, 1).getValues() : [];
    const gone = [];
    const allIds = es.getLastRow() > 1 ? es.getRange(2, 1, es.getLastRow() - 1, 1).getValues() : [];
    for (let i = ids.length - 1; i >= 0; i--) if (ids[i][0] === id) { gone.push(String(allIds[i][0])); es.deleteRow(i + 2); }
    removeCheers_(gone);
    return true;
  });
}

/* ---------- Helpers ---------- */

function sheet_(name, cols) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Adds a row as plain text, so times like 7:30 and dates stay exactly as typed. */
function append_(sh, row) {
  const r = sh.getLastRow() + 1;
  sh.getRange(r, 1, 1, row.length).setNumberFormat('@').setValues([row]);
}

function rows_(name, cols) {
  const sh = sheet_(name, cols);
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, cols.length).getDisplayValues().map(r => {
    const o = {};
    cols.forEach((k, i) => { o[k] = String(r[i]).replace(/^'/, ''); });
    return o;
  });
}

function findRow_(sh, id) {
  const n = sh.getLastRow() - 1;
  if (n < 1 || !id) return 0;
  const ids = sh.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return 0;
}

function locked_(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw new Error('The board is busy. Try again in a moment.');
  try { return fn(); } finally { lock.releaseLock(); }
}

function isAdmin_(pin) {
  return !!pin && SETTINGS.adminPin !== 'change-me' && String(pin) === String(SETTINGS.adminPin);
}

function str_(v, max) {
  return String(v == null ? '' : v).trim().slice(0, max);
}

/** Stops typed text being read as a spreadsheet formula. */
function safe_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function hash_(key) {
  if (!key) return '';
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(key)));
}

/* ---------- Comps added by setup() the first time it runs ---------- */
const SEED_COMPS = [
  {
    id: 'hyrox-melbourne-2026', leaderboard: 'https://results.hyrox.com/', name: 'HYROX Melbourne', kind: 'HYROX',
    venue: 'Melbourne Convention and Exhibition Centre, South Wharf', link: 'https://hyrox.com/event/hyrox-melbourne/',
    notes: 'Session times below are from the provisional schedule. Exact wave times come with your ticket, so add yours once you have it.',
    days: [
      { date: '2026-12-09', info: "Morning: Men's Open, Men's Adaptive, Men's Doubles Open\nAfternoon: Women's Doubles Open, Women's Open, Women's Adaptive\nLate afternoon/evening: Mixed Doubles" },
      { date: '2026-12-10', info: 'Same sessions as Wednesday' },
      { date: '2026-12-11', info: "Morning: Men's Open, Men's Adaptive, Men's Pro, Women's Pro\nAfternoon: Men's Doubles Open, Mixed Doubles, Women's Doubles Open, Women's Open, Women's Adaptive\nEvening: Men's, Women's and Mixed Relay" },
      { date: '2026-12-12', info: "Morning: Men's Open, Men's Adaptive\nAfternoon: Mixed Doubles\nEvening: Men's and Women's Pro Doubles" },
      { date: '2026-12-13', info: "Morning: Women's Doubles Open, Women's Open, Women's Adaptive\nAfternoon to evening: Men's Doubles Open" }
    ]
  },
  {
    id: 'hells-bells-2027', leaderboard: 'https://competitioncorner.net/events/19847/results', name: 'Hells Bells Mixed Pairs', kind: 'CrossFit',
    venue: 'CrossFit Bells Beach, 14b Castles Drive, Torquay', link: 'https://competitioncorner.net/events/19847',
    notes: 'Male/female pairs. Divisions: Rx, Intermediate, Everyday, Masters 40+. Heat times TBC.\nRegistration closes 30 December.',
    days: [
      { date: '2027-01-09', info: 'Starts 7:30am. Heat times TBC' },
      { date: '2027-01-10', info: 'Finishes around 4:30pm. Heat times TBC' }
    ]
  },
  {
    id: 'mhq-online-qualifier-2027', leaderboard: 'https://www.mastershq.com.au/leaderboard/', name: 'MastersHQ Online Qualifier', kind: 'CrossFit',
    venue: 'Online, done here at the gym', link: 'https://www.mastershq.com.au/',
    notes: 'For masters athletes 30+, RX and Intermediate, five-year age groups. Entry $42.50. Workouts are done at the gym and scores and video go in through Competition Corner. Top athletes go through to the Semi Finals.\nPick the day you plan to do it, or leave it as not sure yet.',
    days: [
      { date: '2027-01-15', info: 'Entries and workouts open 7:00am AEDT' },
      { date: '2027-02-01', info: 'Scores close 10:00pm' }
    ]
  },
  {
    id: 'og-teams-throwdown-2027', leaderboard: 'https://competitioncorner.net/events/22859/results', name: 'The OG Teams Throwdown', kind: 'CrossFit',
    venue: 'CrossFit OG and FarmDog Brewing, Ocean Grove', link: 'https://competitioncorner.net/events/22859/details',
    notes: 'Teams of 4 (MMFF), Intermediate and RX, with events inside and outside the gym. $440 per team.\nRegistration closes 15 January.',
    days: [ { date: '2027-01-26', info: 'Australia Day public holiday. Times TBC' } ]
  },
  {
    id: 'bgc-hyrox-sim-27-1', leaderboard: 'https://competitioncorner.net/events/23101/results', name: 'BGC HYROX Sim 27.1', kind: 'HYROX',
    venue: 'Ballarat Goldfields CrossFit, 11A Endeavour Way, Alfredton', link: 'https://competitioncorner.net/events/23101/details',
    notes: 'Our in-house HYROX race rehearsal. Half sim (8 x 500m runs, half stations) or Full sim (full race distances), in Open, Pro, Doubles and Relay.\nFull: $40 individual, $80 doubles, $120 relay. Half: $30 individual, $60 doubles, $120 relay. BGC members $15.\nRegistration: Open now. Heats are seeded from the HYROX time you enter.',
    days: [ { date: '2027-02-07', info: 'Check in from 7:30am. Half sim waves 9:00 to 10:40am. Full sim waves from 11:00am, last wave 2:00pm' } ]
  },
  {
    id: 'bgc-hyrox-sim-27-2', leaderboard: 'https://competitioncorner.net/events/23105/results', name: 'BGC HYROX Sim 27.2', kind: 'HYROX',
    venue: 'Ballarat Goldfields CrossFit, 11A Endeavour Way, Alfredton', link: 'https://competitioncorner.net/events/23105/details',
    notes: 'Our in-house HYROX race rehearsal. Half sim (8 x 500m runs, half stations) or Full sim (full race distances), in Open, Pro, Doubles and Relay.\nFull: $40 individual, $80 doubles, $120 relay. Half: $30 individual, $60 doubles, $120 relay. BGC members $15.\nRegistration: Opens 7am Sun 7 Feb. Heats are seeded from the HYROX time you enter.',
    days: [ { date: '2027-05-23', info: 'Check in from 7:30am. Half sim waves 9:00 to 10:40am. Full sim waves from 11:00am, last wave 2:00pm' } ]
  },
  {
    id: 'bgc-hyrox-sim-27-3', leaderboard: 'https://competitioncorner.net/events/23107/results', name: 'BGC HYROX Sim 27.3', kind: 'HYROX',
    venue: 'Ballarat Goldfields CrossFit, 11A Endeavour Way, Alfredton', link: 'https://competitioncorner.net/events/23107/details',
    notes: 'Our in-house HYROX race rehearsal. Half sim (8 x 500m runs, half stations) or Full sim (full race distances), in Open, Pro, Doubles and Relay.\nFull: $40 individual, $80 doubles, $120 relay. Half: $30 individual, $60 doubles, $120 relay. BGC members $15.\nRegistration: Opens 7am Sun 23 May. Heats are seeded from the HYROX time you enter.',
    days: [ { date: '2027-09-12', info: 'Check in from 7:30am. Half sim waves 9:00 to 10:40am. Full sim waves from 11:00am, last wave 2:00pm' } ]
  },
  {
    id: 'bgc-hyrox-sim-27-4', leaderboard: 'https://competitioncorner.net/events/23108/results', name: 'BGC HYROX Sim 27.4', kind: 'HYROX',
    venue: 'Ballarat Goldfields CrossFit, 11A Endeavour Way, Alfredton', link: 'https://competitioncorner.net/events/23108/details',
    notes: 'Our in-house HYROX race rehearsal. Half sim (8 x 500m runs, half stations) or Full sim (full race distances), in Open, Pro, Doubles and Relay.\nFull: $40 individual, $80 doubles, $120 relay. Half: $30 individual, $60 doubles, $120 relay. BGC members $15.\nRegistration: Opens 7am Sun 12 Sep. Heats are seeded from the HYROX time you enter.',
    days: [ { date: '2027-11-07', info: 'Check in from 7:30am. Half sim waves 9:00 to 10:40am. Full sim waves from 11:00am, last wave 2:00pm' } ]
  },
  {
    id: 'deka-melbourne-2027', name: 'DEKA Melbourne Trifecta Weekend', kind: 'DEKA',
    venue: 'Caribbean Park, Scoresby', link: 'https://au.spartan.com/en/races/melbourne-deka-2027',
    notes: 'Three days of DEKA. Do one race or chase the Quadfecta by doing all four in one weekend.',
    days: [
      { date: '2027-02-05', info: 'Friday: DEKA FIT ULTRA (25km, 50 zones)' },
      { date: '2027-02-06', info: 'Saturday: DEKA FIT (5km, 10 zones)' },
      { date: '2027-02-07', info: 'Sunday: DEKA MILE and DEKA STRONG' }
    ]
  },
  {
    id: 'deka-mile-ballarat-2027', name: 'DEKA MILE Ballarat', kind: 'DEKA',
    venue: 'FitQuest 360, Delacombe', link: 'https://au.spartan.com/en/race/find-race',
    notes: 'A local DEKA MILE right here in Ballarat. Check the Spartan site for wave times and tickets.',
    days: [ { date: '2027-02-27', info: 'Times TBC' } ]
  },
  {
    id: 'diggers-oath-2027', leaderboard: 'https://competitioncorner.net/events/23261/results', name: 'The Diggers Oath', kind: 'CrossFit',
    venue: 'PerFit CrossFit, 9/903 Doveton St North, Ballarat North', link: 'https://competitioncorner.net/events/23261/details',
    notes: 'Same sex pairs (M/M and F/F), one big day on the eve of ANZAC Day. Divisions: Beginner to Intermediate, RX and Masters 40+. $220 per team, with a $3,000 prize pool for the top RX and Masters teams.\nRegistration is open now and closes 17 April.',
    days: [ { date: '2027-04-24', info: 'Saturday. Heat times TBC' } ]
  },
  {
    id: 'crossfit-open-2027', leaderboard: 'https://games.crossfit.com/leaderboard/open/2027', name: 'CrossFit Open 2027', kind: 'CrossFit',
    venue: 'Online, done here at the gym', link: 'https://games.crossfit.com/open/overview',
    notes: 'Registration opens 7 January at games.crossfit.com. One workout a week for three weeks. Each one drops early Friday morning our time (Thursday in the US).\nAdd yourself to the week you are doing, and pop your score in as the finish time.',
    days: [
      { date: '2027-02-19', info: '27.1 released' },
      { date: '2027-02-26', info: '27.2 released' },
      { date: '2027-03-05', info: '27.3 released' }
    ]
  },
  {
    id: 'hyrox-brisbane-2027', leaderboard: 'https://results.hyrox.com/', name: 'HYROX Brisbane', kind: 'HYROX',
    venue: 'Brisbane Convention and Exhibition Centre, South Brisbane', link: 'https://hyrox.com/event/hyrox-brisbane/',
    notes: 'Session schedule is not out yet. Add your wave time once it comes with your ticket.',
    days: ['2027-03-31', '2027-04-01', '2027-04-02', '2027-04-03', '2027-04-04', '2027-04-05'].map(d => ({ date: d, info: 'Sessions TBC' }))
  },
  {
    id: 'expo-games-melbourne-2027', leaderboard: 'https://competitioncorner.net/events/22444/results', name: 'EXPO Games Melbourne', kind: 'CrossFit',
    venue: 'AusFitness Expo, Melbourne Convention and Exhibition Centre', link: 'https://competitioncorner.net/events/22444',
    notes: 'Live pairs competition on the show floor at the AusFitness Expo. FF and MM pairs, Intermediate and RX, capped at 24 pairs per division. $218 per pair, and you get free entry to the Expo all weekend. Registration closes 2 April.\nSame arena as the MastersHQ Victorian Semi Final, run as a separate competition. Come compete, volunteer or cheer on our crew.',
    days: [ { date: '2027-04-17', info: 'Times TBC' }, { date: '2027-04-18', info: 'Times TBC' } ]
  },
  {
    id: 'expo-games-sydney-2027', leaderboard: 'https://competitioncorner.net/events/22443/results', name: 'EXPO Games Sydney', kind: 'CrossFit',
    venue: 'AusFitness Expo, ICC Sydney, Darling Harbour', link: 'https://competitioncorner.net/events/22443',
    notes: 'Back inside the AusFitness Expo Sydney. Divisions and schedule to be announced.',
    days: [ { date: '2027-09-18', info: 'Times TBC' }, { date: '2027-09-19', info: 'Times TBC' } ]
  },
  {
    id: 'mhq-semi-vic-2027', leaderboard: 'https://www.mastershq.com.au/leaderboard/', name: 'MastersHQ Victorian Semi Final', kind: 'CrossFit',
    venue: 'AusFitness Expo, Melbourne Convention and Exhibition Centre', link: 'https://www.mastershq.com.au/competitions/',
    notes: 'For masters athletes who qualify through the Online Qualifier. Runs in the same arena as EXPO Games Melbourne, as a separate competition.',
    days: [ { date: '2027-04-17', info: 'Times TBC' }, { date: '2027-04-18', info: 'Times TBC' } ]
  },
  {
    id: 'butterfly-effect-wodonga-2027', name: 'Butterfly Effect Wodonga', kind: 'Functional fitness',
    venue: 'CrossFit TMA, Wodonga', link: 'https://www.butterflyeffectcomp.com/events/wodonga',
    notes: 'Women only, teams of 3, four workouts in one day. Divisions: Hybrid, Intermediate and Advanced. $120 per athlete.\nRegistration opens Thu 10 Dec, 5:00pm AEDT. Spots are limited per division.',
    days: [ { date: '2027-06-12', info: 'Times TBC' } ]
  },
  {
    id: 'butterfly-effect-melbourne-2027', name: 'Butterfly Effect Melbourne', kind: 'Functional fitness',
    venue: 'CFM Functional Training, Melbourne', link: 'https://www.butterflyeffectcomp.com/events/butterfly-effect-melbourne',
    notes: 'Women only, teams of 3, four workouts on your division day. $120 per athlete.\nRegistration opens Thu 10 Dec, 5:00pm AEDT. Spots are limited per division.',
    days: [ { date: '2027-07-17', info: 'Saturday: Elevate and Intermediate' }, { date: '2027-07-18', info: 'Sunday: Masters 35+, Hybrid and Advanced' } ]
  },
  {
    id: 'mhq-championship-2027', leaderboard: 'https://www.mastershq.com.au/leaderboard/', name: 'MastersHQ Championship', kind: 'CrossFit',
    venue: 'Seaworks, Williamstown', link: 'https://www.mastershq.com.au/',
    notes: 'Invite only, for athletes who qualify through the Semi Finals.',
    days: [ { date: '2027-08-13', info: 'Times TBC' }, { date: '2027-08-14', info: 'Times TBC' }, { date: '2027-08-15', info: 'Times TBC' } ]
  }
];
