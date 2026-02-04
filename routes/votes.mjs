import express from "express";
import connectionPool from "../utils/db.mjs";

const votes = express.Router();

// Vote on a question
votes.post("/questions/:questionId/vote", async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const vote = req.body.vote;
    
    if (!questionId || vote === undefined || vote === null) {
      return res.status(400).json({ message: "Invalid vote value." });
    }
    if (vote !== 1 && vote !== -1) {
      return res.status(400).json({ message: "Invalid vote value." });
    }
    const questionCheck = await connectionPool.query("SELECT * FROM questions WHERE id = $1", [questionId]);
    if (questionCheck.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }
    await connectionPool.query(
      "INSERT INTO question_votes (question_id, vote) VALUES ($1, $2)", 
      [questionId, vote]
    );
    return res.status(200).json({ message: "Vote on the question has been recorded successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to vote question." });
  }
});

// Vote on an answer
votes.post("/answers/:answerId/vote", async (req, res) => {
  try {
    const answerId = req.params.answerId;
    const vote = req.body.vote;
    
    if (!answerId || vote === undefined || vote === null) {
      return res.status(400).json({ message: "Invalid vote value." });
    }
    if (vote !== 1 && vote !== -1) {
      return res.status(400).json({ message: "Invalid vote value." });
    }
    const answerCheck = await connectionPool.query("SELECT * FROM answers WHERE id = $1", [answerId]);
    if (answerCheck.rows.length === 0) {
      return res.status(404).json({ message: "Answer not found." });
    }
    await connectionPool.query(
      "INSERT INTO answer_votes (answer_id, vote) VALUES ($1, $2)", 
      [answerId, vote]
    );
    return res.status(200).json({ message: "Vote on the answer has been recorded successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Unable to vote for answer." });
  }
});

export default votes;
