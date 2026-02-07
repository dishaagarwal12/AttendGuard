const bcrypt = require('bcryptjs');
const { withDb, normalizeEmail, nowIso, newId } = require('./store');

async function findByEmail(email) {
  const needle = normalizeEmail(email);
  if (!needle) return null;
  return await withDb(async (db) => db.users.find((u) => u.email === needle) || null);
}

async function findById(id) {
  if (!id) return null;
  return await withDb(async (db) => db.users.find((u) => u.id === id) || null);
}

async function createUser({ name, email, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = String(password || '');

  if (!cleanName || !cleanEmail || !cleanPassword) {
    const err = new Error('Missing required fields');
    err.code = 'VALIDATION';
    throw err;
  }
  if (cleanPassword.length < 6) {
    const err = new Error('Password must be at least 6 characters');
    err.code = 'VALIDATION';
    throw err;
  }

  return await withDb(async (db) => {
    const existing = db.users.find((u) => u.email === cleanEmail);
    if (existing) {
      const err = new Error('User already exists with this email');
      err.code = 'DUPLICATE';
      throw err;
    }

    const passwordHash = await bcrypt.hash(cleanPassword, 10);
    const user = {
      id: newId(),
      name: cleanName,
      email: cleanEmail,
      passwordHash,
      createdAt: nowIso(),
    };
    db.users.push(user);
    return user;
  });
}

async function verifyPassword(user, password) {
  if (!user) return false;
  return await bcrypt.compare(String(password || ''), user.passwordHash);
}

function toPublicUser(user) {
  if (!user) return null;
  return { id: user.id, name: user.name, email: user.email };
}

module.exports = {
  findByEmail,
  findById,
  createUser,
  verifyPassword,
  toPublicUser,
};


