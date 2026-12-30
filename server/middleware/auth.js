import jwt from 'jsonwebtoken';

export const requireAuth = (secret) => (req, res, next) => {
  try {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer') throw new Error();
    req.userId = jwt.verify(token, secret, { algorithms: ['HS256'] }).sub;
    next();
  } catch {
    res.status(401).json({ error: 'Please log in' });
  }
};
