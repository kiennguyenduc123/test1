const UserProgress = require("../../../be/models/userProgress");

const getUserProgress = async (req, res) => {
    try {
        const {userId} = req.params;
        const progress = await UserProgress.findOne({userId})
                            .populate("activeCourseId");

        if(!progress) {
          res.status(400).json("User progress not found");
        };

        return res.status(200).json({
            message: "Successfully",
            progress
        });
    }catch(error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

// Tạo mới hoặc cập nhật tiến độ học
const createOrUpdateUserProgress = async (req, res) => {
  try {
    const { userId, activeCourseId, hearts, points } = req.body;

    const progress = await UserProgress.findOneAndUpdate(
      { userId },
      { userId, activeCourseId, hearts, points },
      { new: true, upsert: true }
    );

    res.status(200).json({ message: "User progress saved", progress });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Cập nhật hearts, points
const updateUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    const { hearts, points } = req.body;

    const progress = await UserProgress.findOneAndUpdate(
      { userId },
      { $set: { hearts, points } },
      { new: true }
    );

    if (!progress) {
      return res.status(404).json({ message: "User progress not found" });
    }

    res.status(200).json({ message: "Progress updated", progress });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Lấy danh sách tiến độ theo khóa học
const getProgressByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const progresses = await UserProgress.find({ activeCourseId: courseId }).populate("userId");

    res.status(200).json(progresses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {getUserProgress ,createOrUpdateUserProgress,updateUserProgress , getProgressByCourse };