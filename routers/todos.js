const express = require("express");
const mongoose = require("mongoose");
const Todo = require("../models/Todo");

const router = express.Router();

// 할 일 생성
router.post("/", async (req, res) => {
  try {
    const { content } = req.body ?? {};

    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ message: "content는 필수 문자열입니다." });
    }

    const todo = await Todo.create({ content: content.trim() });
    return res.status(201).json({ message: "할 일 저장 완료", todo });
  } catch {
    return res.status(500).json({ message: "서버 내부 오류가 발생했습니다." });
  }
});

// 할 일 목록 조회
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.status(200).json({ todos });
  } catch {
    return res.status(500).json({ message: "서버 내부 오류가 발생했습니다." });
  }
});

// 할 일 수정 (content / completed)
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { content, completed } = req.body ?? {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "id 형식이 올바르지 않습니다." });
    }

    const update = {};

    if (content !== undefined) {
      if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({ message: "content는 비어있지 않은 문자열이어야 합니다." });
      }
      update.content = content.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        return res.status(400).json({ message: "completed는 boolean이어야 합니다." });
      }
      update.completed = completed;
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: "수정할 값이 없습니다." });
    }

    const todo = await Todo.findByIdAndUpdate(id, update, { new: true, runValidators: true });
    if (!todo) return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });

    return res.status(200).json({ message: "할 일 수정 완료", todo });
  } catch {
    return res.status(500).json({ message: "서버 내부 오류가 발생했습니다." });
  }
});

// 할 일 삭제
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "id 형식이 올바르지 않습니다." });
    }

    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });

    return res.status(200).json({ message: "할 일 삭제 완료" });
  } catch {
    return res.status(500).json({ message: "서버 내부 오류가 발생했습니다." });
  }
});

module.exports = router;
