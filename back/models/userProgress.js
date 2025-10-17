const mongoose = require("mongoose");

const userProgressSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },

    userName: {
        type: String,
        default: "User",
    },
    userImageSrc: {
        type: String,
        default: "/mascot.svg",
    },
    activeCouresId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        default: null
    },
     hearts: {
      type: Number,
      required: true,
      default: 5,
    },
    points: {
      type: Number,
      required: true,
      default: 0,
    },
}, {timestamps: true});

const userProgress = mongoose.model("UserProgress", userProgressSchema);

module.exports = userProgress;