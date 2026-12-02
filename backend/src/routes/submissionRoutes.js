const express = require('express');
const {
  createSubmission,
  getAllSubmissions,
  getSubmissionById,
  deleteSubmission,
} = require('../controllers/submissionController');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// Public demo submissions accept only synthetic demo text values.
router.post('/', createSubmission);

// Protected admin endpoints
router.get('/', requireAdmin, getAllSubmissions);
router.get('/:id', requireAdmin, getSubmissionById);
router.delete('/:id', requireAdmin, deleteSubmission);

module.exports = router;
