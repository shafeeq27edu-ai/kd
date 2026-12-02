const supabase = require('../config/supabase');

const AUTHORIZED_ADMIN_EMAIL = 'shafeeq27.edu@gmail.com';

/**
 * Middleware that verifies a Supabase Auth Bearer token and ensures
 * the authenticated user matches the single authorized admin email.
 */
const requireAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Authentication required. Please log in as admin.',
      });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({
        error: 'Authentication token is missing.',
      });
    }

    if (!supabase) {
      return res.status(503).json({
        error:
          'Server authentication is not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in backend/.env.',
      });
    }

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({
        error: 'Invalid or expired session token. Please log in again.',
      });
    }

    const userEmail = (data.user.email || '').trim().toLowerCase();
    if (userEmail !== AUTHORIZED_ADMIN_EMAIL) {
      return res.status(403).json({
        error: 'Unauthorized Access. Your account is not authorized to view admin data.',
      });
    }

    req.adminUser = data.user;
    return next();
  } catch (err) {
    return next(err);
  }
};

module.exports = requireAdmin;
