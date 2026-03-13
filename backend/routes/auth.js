const express = require('express');
const router = express.Router();
const { login, registerCitizen } = require('../controllers/authController');

router.post('/login', login);
router.post('/register', registerCitizen);

module.exports = router;

