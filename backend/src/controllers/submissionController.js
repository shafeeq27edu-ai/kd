const { randomBytes, scrypt: scryptCallback } = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(scryptCallback);
const prisma = require('../config/prisma');

const ALLOWED_PLATFORMS = ['Instagram', 'TikTok', 'X'];
const PUBLIC_SUBMISSION_FIELDS = {
  id: true,
  username: true,
  platform: true,
  connectionStatus: true,
  createdAt: true,
};

const hashDemoPassword = async (password) => {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = await scrypt(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
};

/**
 * POST /api/submissions
 * Validate and save a demo username + password hash + platform.
 */
const createSubmission = async (req, res, next) => {
  try {
    const { username, password, platform } = req.body || {};

    if (typeof username !== 'string' || !username.trim()) {
      return res.status(400).json({ error: 'Username is required.' });
    }

    const cleanedUsername = username.trim().replace(/^@+/, '');
    if (!cleanedUsername || cleanedUsername.length > 100) {
      return res.status(400).json({ error: 'Username must be between 1 and 100 characters.' });
    }

    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: 'Demo password must be between 8 and 128 characters.' });
    }

    if (typeof platform !== 'string' || !ALLOWED_PLATFORMS.includes(platform.trim())) {
      return res.status(400).json({
        error: `Platform must be one of: ${ALLOWED_PLATFORMS.join(', ')}.`,
      });
    }

    const demoPasswordHash = await hashDemoPassword(password);
    const submission = await prisma.submission.create({
      data: {
        username: cleanedUsername,
        platform: platform.trim(),
        demoPasswordHash,
        connectionStatus: 'demo_connected',
      },
      select: PUBLIC_SUBMISSION_FIELDS,
    });

    return res.status(201).json(submission);
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/submissions
 * Retrieve public-safe submission fields for the admin dashboard.
 */
const getAllSubmissions = async (req, res, next) => {
  try {
    const { search, platform } = req.query;
    const where = {};

    if (typeof platform === 'string' && ALLOWED_PLATFORMS.includes(platform.trim())) {
      where.platform = platform.trim();
    }

    if (typeof search === 'string' && search.trim()) {
      where.username = { contains: search.trim(), mode: 'insensitive' };
    }

    const submissions = await prisma.submission.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: PUBLIC_SUBMISSION_FIELDS,
    });

    return res.status(200).json(submissions);
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/submissions/:id
 * Retrieve a single submission without exposing its password hash.
 */
const getSubmissionById = async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid submission ID.' });
    }

    const submission = await prisma.submission.findUnique({
      where: { id },
      select: PUBLIC_SUBMISSION_FIELDS,
    });

    if (!submission) {
      return res.status(404).json({ error: 'Submission not found.' });
    }

    return res.status(200).json(submission);
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/stats
 * Return total and per-platform submission counts.
 */
const getStats = async (req, res, next) => {
  try {
    const [total, instagram, tiktok, x] = await Promise.all([
      prisma.submission.count(),
      prisma.submission.count({ where: { platform: 'Instagram' } }),
      prisma.submission.count({ where: { platform: 'TikTok' } }),
      prisma.submission.count({ where: { platform: 'X' } }),
    ]);

    return res.status(200).json({ total, instagram, tiktok, x });
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /api/submissions/:id
 * Delete a submission by ID.
 */
const deleteSubmission = async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid submission ID.' });
    }

    const existing = await prisma.submission.findUnique({ where: { id }, select: { id: true } });
    if (!existing) {
      return res.status(404).json({ error: 'Submission not found.' });
    }

    await prisma.submission.delete({ where: { id } });
    return res.status(200).json({ message: 'Submission deleted successfully.', id });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createSubmission,
  getAllSubmissions,
  getSubmissionById,
  getStats,
  deleteSubmission,
};
