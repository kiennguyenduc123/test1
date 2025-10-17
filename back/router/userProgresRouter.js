// ...existing code...
const express = require("express");
const {
  getUserProgress,
  createOrUpdateUserProgress,
  updateUserProgress,
  getProgressByCourse
} = require("../../back/config/controller/userProgresController");

const router = express.Router();

// đặt route cụ thể trước route param
router.get("/course/:courseId", getProgressByCourse);

router.get("/:userId", getUserProgress);
router.post("/", createOrUpdateUserProgress);
router.patch("/:userId", updateUserProgress);

module.exports = router;
// ...existing code...