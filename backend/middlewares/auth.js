const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'some-secret-key';

const auth = (req, res, next) => {
  const authorization = req.headers.authorization;
  const tokenMatch = typeof authorization === 'string'
    ? authorization.match(/^Bearer\s+(\S+)$/i)
    : null;

  if (!tokenMatch) {
    return res.status(403).send({ message: 'Se requiere autorización.' });
  }

  let payload;
  try {
    payload = jwt.verify(tokenMatch[1], JWT_SECRET);
  } catch (error) {
    return res.status(403).send({ message: 'Token no válido.' });
  }

  req.user = payload;
  return next();
};

module.exports = auth;
