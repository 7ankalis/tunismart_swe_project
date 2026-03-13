const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByEmail, createCitizenUser } = require('../models/User');

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'email and password are required' });
    }

    const mysqlPool = req.app.locals.mysqlPool;
    if (!mysqlPool) {
      return res.status(500).json({ success: false, message: 'MySQL not initialized' });
    }

    const user = await findUserByEmail(mysqlPool, email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      success: true,
      token,
      user: payload,
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Login failed' });
  }
};

const registerCitizen = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: 'email and password are required' });
    }

    const mysqlPool = req.app.locals.mysqlPool;
    if (!mysqlPool) {
      return res.status(500).json({ success: false, message: 'MySQL not initialized' });
    }

    let user;
    try {
      user = await createCitizenUser(mysqlPool, email, password);
    } catch (err) {
      if (err.code === 'EMAIL_TAKEN') {
        return res.status(409).json({ success: false, message: 'Email déjà utilisé' });
      }
      throw err;
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      success: true,
      token,
      user: payload,
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ success: false, message: 'Register failed' });
  }
};

module.exports = { login, registerCitizen };

