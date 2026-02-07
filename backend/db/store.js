const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_DB = { users: [], subjects: [] };

function getDbFile() {
  return (
    process.env.DB_FILE ||
    path.join(__dirname, '..', 'data', 'db.json')
  );
}

function ensureDirExists(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function safeJsonParse(raw) {
  try {
    return JSON.parse(raw);
  } catch (_) {
    return null;
  }
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function nowIso() {
  return new Date().toISOString();
}

function newId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return crypto.randomBytes(16).toString('hex');
}

async function readDb() {
  const file = getDbFile();
  ensureDirExists(file);

  try {
    const raw = await fsp.readFile(file, 'utf8');
    const parsed = safeJsonParse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_DB };
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
    };
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      await writeDb({ ...DEFAULT_DB });
      return { ...DEFAULT_DB };
    }
    throw err;
  }
}

async function writeDb(data) {
  const file = getDbFile();
  ensureDirExists(file);

  const tmp = `${file}.tmp`;
  const payload = JSON.stringify(data, null, 2);
  await fsp.writeFile(tmp, payload, 'utf8');
  await fsp.rename(tmp, file);
}

async function withDb(mutatorFn) {
  const db = await readDb();
  const result = await mutatorFn(db);
  await writeDb(db);
  return result;
}

module.exports = {
  readDb,
  writeDb,
  withDb,
  normalizeEmail,
  nowIso,
  newId,
  getDbFile,
};


