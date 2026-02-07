const { withDb, nowIso, newId } = require('./store');

function clampNonNeg(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.floor(num));
}

function normalizeName(name) {
  return String(name || '').trim();
}

async function listByUserId(userId) {
  return await withDb(async (db) => {
    const subjects = db.subjects
      .filter((s) => s.userId === userId)
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return subjects;
  });
}

async function findByIdForUser(id, userId) {
  return await withDb(async (db) => db.subjects.find((s) => s.id === id && s.userId === userId) || null);
}

async function createSubject({ userId, subjectName, totalClasses = 0, attendedClasses = 0 }) {
  const cleanName = normalizeName(subjectName);
  if (!cleanName) {
    const err = new Error('Subject name is required');
    err.code = 'VALIDATION';
    throw err;
  }

  let total = clampNonNeg(totalClasses);
  let attended = clampNonNeg(attendedClasses);
  if (attended > total) attended = total;

  return await withDb(async (db) => {
    const ts = nowIso();
    const subject = {
      id: newId(),
      userId,
      subjectName: cleanName,
      totalClasses: total,
      attendedClasses: attended,
      createdAt: ts,
      updatedAt: ts,
    };
    db.subjects.push(subject);
    return subject;
  });
}

async function updateSubject({ id, userId, subjectName, totalClasses, attendedClasses }) {
  return await withDb(async (db) => {
    const subject = db.subjects.find((s) => s.id === id && s.userId === userId);
    if (!subject) return null;

    if (subjectName !== undefined) subject.subjectName = normalizeName(subjectName);
    if (totalClasses !== undefined) subject.totalClasses = clampNonNeg(totalClasses);
    if (attendedClasses !== undefined) subject.attendedClasses = clampNonNeg(attendedClasses);
    if (subject.attendedClasses > subject.totalClasses) subject.attendedClasses = subject.totalClasses;

    subject.updatedAt = nowIso();
    return subject;
  });
}

async function deleteSubject({ id, userId }) {
  return await withDb(async (db) => {
    const idx = db.subjects.findIndex((s) => s.id === id && s.userId === userId);
    if (idx === -1) return false;
    db.subjects.splice(idx, 1);
    return true;
  });
}

module.exports = {
  listByUserId,
  findByIdForUser,
  createSubject,
  updateSubject,
  deleteSubject,
};


