const express = require("express");
const router = express.Router();
const EmergencyProfile = require("../models/EmergencyProfile");

// CREATE emergency profile
router.post("/create", async (req, res) => {
  try {
    const { name, bloodGroup, emergencyContact, medicalNotes } = req.body;

    if (!name || !bloodGroup || !emergencyContact) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }
    if (emergencyContact.length < 8) {
  return res.status(400).json({
    success: false,
    message: "Invalid contact number",
  });
}


    const profile = new EmergencyProfile({
      name,
      bloodGroup,
      emergencyContact,
      medicalNotes,
    });

    const savedProfile = await profile.save();

    res.status(201).json({
      success: true,
      message: "Emergency profile created",
      profileId: savedProfile._id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});
// GET emergency profile by ID (QR scan)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const profile = await EmergencyProfile.findById(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Emergency profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


module.exports = router;
