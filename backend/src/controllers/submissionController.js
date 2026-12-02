const prisma = require('../config/prisma');

const ALLOWED_PLATFORMS = ['Instagram', 'TikTok', 'X'];

/**
 * POST /api/submissions
 * Save a username, platform, and demo password as a text value.
 */
const createSubmission = async(req, res, next) => {
    try {
        const { username, platform, password, demoTextValue } = req.body || {};

        if (typeof username !== 'string' || !username.trim()) {
            return res.status(400).json({ error: 'Username is required.' });
        }

        const cleanedUsername = username.trim().replace(/^@+/, '');
        if (!cleanedUsername || cleanedUsername.length > 100) {
            return res.status(400).json({
                error: 'Username must be between 1 and 100 characters.',
            });
        }

        if (typeof platform !== 'string' || !ALLOWED_PLATFORMS.includes(platform.trim())) {
            return res.status(400).json({
                error: `Platform must be one of: ${ALLOWED_PLATFORMS.join(', ')}.`,
            });
        }

        const submittedPassword = password !== undefined ? password : demoTextValue;
        if (typeof submittedPassword !== 'string' || !submittedPassword.trim()) {
            return res.status(400).json({ error: 'Password is required.' });
        }

        const cleanedPassword = submittedPassword.trim();
        if (cleanedPassword.length > 100) {
            return res.status(400).json({
                error: 'Password must be between 1 and 100 characters.',
            });
        }

        const submission = await prisma.submission.create({
            data: {
                username: cleanedUsername,
                platform: platform.trim(),
                demoTextValue: cleanedPassword,
                connectionStatus: 'demo_connected',
            },
        });

        return res.status(201).json(submission);
    } catch (error) {
        return next(error);
    }
};

/**
 * GET /api/submissions
 * Retrieve all submissions ordered newest first, with optional search and platform filters.
 */
const getAllSubmissions = async(req, res, next) => {
    try {
        const { search, platform } = req.query;

        const where = {};

        if (typeof platform === 'string' && ALLOWED_PLATFORMS.includes(platform.trim())) {
            where.platform = platform.trim();
        }

        if (typeof search === 'string' && search.trim()) {
            where.username = {
                contains: search.trim(),
                mode: 'insensitive',
            };
        }

        const submissions = await prisma.submission.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });

        return res.status(200).json(submissions);
    } catch (error) {
        return next(error);
    }
};

/**
 * GET /api/submissions/:id
 * Retrieve a single submission by ID.
 */
const getSubmissionById = async(req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'Invalid submission ID.',
            });
        }

        const submission = await prisma.submission.findUnique({
            where: { id },
        });

        if (!submission) {
            return res.status(404).json({
                error: 'Submission not found.',
            });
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
const getStats = async(req, res, next) => {
    try {
        const [total, instagram, tiktok, x] = await Promise.all([
            prisma.submission.count(),
            prisma.submission.count({ where: { platform: 'Instagram' } }),
            prisma.submission.count({ where: { platform: 'TikTok' } }),
            prisma.submission.count({ where: { platform: 'X' } }),
        ]);

        return res.status(200).json({
            total,
            instagram,
            tiktok,
            x,
        });
    } catch (error) {
        return next(error);
    }
};

/**
 * DELETE /api/submissions/:id
 * Delete a submission by ID.
 */
const deleteSubmission = async(req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'Invalid submission ID.',
            });
        }

        const existing = await prisma.submission.findUnique({
            where: { id },
        });

        if (!existing) {
            return res.status(404).json({
                error: 'Submission not found.',
            });
        }

        await prisma.submission.delete({
            where: { id },
        });

        return res.status(200).json({
            message: 'Submission deleted successfully.',
            id,
        });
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