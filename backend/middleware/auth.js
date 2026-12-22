const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'shahgroup_default_secret_key_2025';

function getPasswordSignature(passwordHash) {
  return crypto
    .createHash('sha256')
    .update(String(passwordHash || ''))
    .digest('hex')
    .slice(0, 16);
}

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Yetkisiz erişim: Oturum bulunamadı' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // Şifre değiştiğinde diğer tüm cihazlardaki oturumları anında geçersiz kıl
    const [rows] = await db.query('SELECT id, username, role, password, is_active FROM admins WHERE id = ?', [decoded.id]);
    const admin = rows && rows[0];

    if (!admin || Number(admin.is_active) !== 1) {
      return res.status(401).json({
        error: 'Oturumunuz geçersiz. Lütfen tekrar giriş yapın.',
        code: 'SESSION_INVALIDATED',
      });
    }

    const currentSig = getPasswordSignature(admin.password);
    if (!decoded.pwdSig || decoded.pwdSig !== currentSig) {
      return res.status(401).json({
        error: 'Şifreniz değiştirildiği için oturumunuz kapatıldı. Lütfen yeni şifrenizle tekrar giriş yapın.',
        code: 'SESSION_INVALIDATED',
      });
    }

    req.user = {
      id: admin.id,
      username: admin.username,
      role: admin.role,
    };
    next();
  } catch (err) {
    return res.status(401).json({
      error: 'Oturum süreniz doldu. Lütfen tekrar giriş yapın.',
      code: 'TOKEN_EXPIRED',
    });
  }
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Bu işlem için yetkiniz yok' });
    }
    next();
  };
};

module.exports = { authenticateToken, requireRole, getPasswordSignature };
