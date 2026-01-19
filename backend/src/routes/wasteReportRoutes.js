const express = require('express');
const router = express.Router();
const upload = require("../utils/upload");

const {
  createWasteReport,
  getAllWasteReports,
  updateWasteStatus,
  getReportsByStatus,
  getAdminStats,
  deleteReport,
} = require('../controllers/wasteReportController');

const { protect } = require('../middleware/authMiddleware');

// Create waste report
router.post('/', protect, createWasteReport);

// Get all waste reports (admin/demo)
router.get('/all', getAllWasteReports);

// Update waste status (admin)
router.put('/:id/status', updateWasteStatus);

// Filter by status
router.get('/status/:status', getReportsByStatus);

// Admin dashboard stats
router.get('/admin/stats', getAdminStats);

// Delete report
router.delete('/:id', deleteReport);

module.exports = router;

router.post("/upload-image", upload.single("image"), (req, res) => {
  res.json({
    imageUrl: `http://localhost:5000/${req.file.path}`,
  });
});
