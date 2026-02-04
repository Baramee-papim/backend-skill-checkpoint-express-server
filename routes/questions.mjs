import express from "express";
import connectionPool from "../utils/db.mjs";

const questions = express.Router();

// Create a new question
questions.post("/", async (req, res) => {
  try {
    const newQuestion = {
      ...req.body
    };
    await connectionPool.query(
      "INSERT INTO questions (title, description, category) VALUES ($1, $2, $3)",
      [newQuestion.title, newQuestion.description, newQuestion.category]
    );
    return res.status(201).json({ message: "Question created successfully." });
  } catch (error) {
    console.error(error);
    if (error.code === '23505' || error.code === '23502') { 
      return res.status(400).json({ message: "Invalid request data." });
    }
    return res.status(500).json({ message: "Internal server error." });
  }
});

// Search questions (must be before /:questionId route)
questions.get("/search", async (req, res) => {
  try {
    const title = req.query.title;
    const description = req.query.description;
    const category = req.query.category;
    if (!title && !description && !category) {
      return res.status(400).json({ message: "Invalid search parameters." });
    }
    const result = await connectionPool.query(
      "SELECT * FROM questions WHERE (category = $1 or $1 is null or $1 = '') AND (title = $2 or $2 is null or $2 = '') AND (description = $3 or $3 is null or $3 = '')", 
      [category, title, description]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No questions found." });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to fetch a questions." });
  }
});

// Get all questions
questions.get("/", async (req, res) => {
  try {
    const questions = await connectionPool.query("SELECT * FROM questions");
    return res.status(200).json(questions.rows);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch questions." });
  }
});

// Get a specific question by ID
questions.get("/:questionId", async (req, res) => {
  try {
    const question = await connectionPool.query("SELECT * FROM questions WHERE id = $1", [req.params.questionId]);
    
    if (question.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    return res.status(200).json(question.rows[0]);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to fetch question." });
  }
});

// Update a question
questions.put("/:questionId", async (req, res) => {
    try {
      const question = await connectionPool.query("UPDATE questions SET title = $1, description = $2, category = $3 WHERE id = $4", [req.body.title, req.body.description, req.body.category, req.params.questionId]);
      if (question.rowCount === 0) {
        return res.status(404).json({ message: "Question not found." });
      }
      return res.status(200).json({ message: "Question updated successfully." });
    } catch (error) {
      console.log(error);
      return res.status(400).json({ message: "Invalid request data." });
    }
});

// Delete a question
questions.delete("/:questionId", async (req, res) => {
    try {
      const question = await connectionPool.query("DELETE FROM questions WHERE id = $1", [req.params.questionId]);
      if (question.rowCount === 0) {
        return res.status(404).json({ message: "Question not found." });
      }
      return res.status(200).json({ message: "Question deleted successfully." });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Unable to delete question." });
    }
});

export default questions;
