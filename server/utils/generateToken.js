const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  const id = typeof user === 'object' ? user._id : user;
  const tokenVersion = typeof user === 'object' ? Number(user.tokenVersion || 0) : 0;
  return jwt.sign({ id, tokenVersion }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

module.exports = generateToken;
