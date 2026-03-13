const bcrypt = require('bcryptjs');

const initializeUsersTable = async (mysqlPool) => {
  const connection = await mysqlPool.getConnection();
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        passwordHash VARCHAR(255) NOT NULL,
        role ENUM('admin', 'citoyen') NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        lastIncidentsSeenAt TIMESTAMP NULL DEFAULT NULL
      )
    `);

    // Try to add lastIncidentsSeenAt if table already existed without it
    try {
      await connection.execute(
        'ALTER TABLE users ADD COLUMN lastIncidentsSeenAt TIMESTAMP NULL DEFAULT NULL'
      );
    } catch (err) {
      // Ignore duplicate column error
      if (err.code !== 'ER_DUP_FIELDNAME') {
        console.error('Error adding lastIncidentsSeenAt column:', err.message);
      }
    }

    // Seed two default accounts if table is empty
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM users');
    const count = rows?.[0]?.count ?? 0;
    if (count === 0) {
      const adminHash = await bcrypt.hash('admin123', 10);
      const citoyenHash = await bcrypt.hash('citoyen123', 10);

      await connection.execute(
        `INSERT INTO users (email, passwordHash, role) VALUES
        ('admin@tuni.tn', ?, 'admin'),
        ('citoyen@tuni.tn', ?, 'citoyen')`,
        [adminHash, citoyenHash]
      );
      console.log('Seeded default users: admin@tuni.tn / citoyen@tuni.tn');
    }
  } finally {
    connection.release();
  }
};

const findUserByEmail = async (mysqlPool, email) => {
  const [rows] = await mysqlPool.execute(
    'SELECT id, email, passwordHash, role, lastIncidentsSeenAt FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  return rows?.[0] || null;
};

const findUserById = async (mysqlPool, id) => {
  const [rows] = await mysqlPool.execute(
    'SELECT id, email, role, lastIncidentsSeenAt FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows?.[0] || null;
};

const updateLastIncidentsSeenAt = async (mysqlPool, id, date) => {
  await mysqlPool.execute('UPDATE users SET lastIncidentsSeenAt = ? WHERE id = ?', [
    date,
    id,
  ]);
};

const createCitizenUser = async (mysqlPool, email, password) => {
  const existing = await findUserByEmail(mysqlPool, email);
  if (existing) {
    const error = new Error('Email already in use');
    error.code = 'EMAIL_TAKEN';
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [result] = await mysqlPool.execute(
    'INSERT INTO users (email, passwordHash, role) VALUES (?, ?, ?)',
    [email, passwordHash, 'citoyen']
  );

  return {
    id: result.insertId,
    email,
    role: 'citoyen',
  };
};

module.exports = {
  initializeUsersTable,
  findUserByEmail,
  findUserById,
  updateLastIncidentsSeenAt,
  createCitizenUser,
};

