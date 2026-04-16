const mongoose = require("mongoose");

// MongoDB에서는 "테이블" 대신 "컬렉션"을 사용합니다.
// 이 모델은 todos 컬렉션에 저장됩니다.
const todoSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: "todos",
  }
);

module.exports = mongoose.model("Todo", todoSchema);
