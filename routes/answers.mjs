import express from "express";
import connectionPool from "../utils/db.mjs";

const answers = express.Router({ mergeParams: true });

// Add an answer to a question
answers.post("/", async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const content = req.body.content;
    const result = await connectionPool.query("INSERT INTO answers (question_id, content) VALUES ($1, $2)", [questionId, content]);
    if (!questionId || !content) {
      return res.status(400).json({ message: "Invalid request data." });
    }
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    return res.status(201).json({ message: "Answer created successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to fetch answers." });
  }
});

// Get all answers for a question
answers.get("/", async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const result = await connectionPool.query("SELECT * FROM answers WHERE question_id = $1", [questionId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No question found." });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to fetch answers." });
  }
});

// Delete all answers for a question
answers.delete("/", async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const result = await connectionPool.query("DELETE FROM answers WHERE question_id = $1", [questionId]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    return res.status(200).json({ message: "All answers for the question have been deleted successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to delete answers." });
  }
});

export default answers;
