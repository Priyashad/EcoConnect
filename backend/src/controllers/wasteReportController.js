const WasteReport = require('../models/WasteReport');

// CREATE WASTE REPORT (USER)
exports.createWasteReport = async (req, res) => {
  try {
    const { description, latitude, longitude } = req.body;

    // handle uploaded image
    const imageUrl = req.file
      ? `http://localhost:5000/${req.file.path}`
      : req.body.imageUrl || "";

    if (!description || !latitude || !longitude) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const wasteReport = await WasteReport.create({
      user: req.user.id,
      description,
      latitude,
      longitude,
      imageUrl,
    });

    res.status(201).json({
      message: 'Waste report submitted successfully',
      wasteReport,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL WASTE REPORTS (ADMIN / TESTING)
exports.getAllWasteReports = async (req, res) => {
  try {
    const reports = await WasteReport.find().populate("user", "name email");
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN: UPDATE WASTE STATUS
exports.updateWasteStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["pending", "in-progress", "resolved"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const updated = await WasteReport.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({
      message: "Status updated successfully",
      wasteReport: updated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FILTER REPORTS BY STATUS
exports.getReportsByStatus = async (req, res) => {
  try {
    const { status } = req.params;

    const allowed = ["pending", "in-progress", "resolved"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const reports = await WasteReport
      .find({ status })
      .populate("user", "name email");

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE REPORT
exports.deleteReport = async (req, res) => {
  try {
    const deleted = await WasteReport.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN: Dashboard Stats
exports.getAdminStats = async (req, res) => {
  try {
    const totalReports = await WasteReport.countDocuments();
    const pending = await WasteReport.countDocuments({ status: 'pending' });
    const inProgress = await WasteReport.countDocuments({ status: 'in-progress' });
    const resolved = await WasteReport.countDocuments({ status: 'resolved' });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayReports = await WasteReport.countDocuments({
      createdAt: { $gte: today }
    });

    const monthlySummary = await WasteReport.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          total: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json({
      totalReports,
      pending,
      inProgress,
      resolved,
      todayReports,
      monthlySummary
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
