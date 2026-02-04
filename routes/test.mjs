import express from "express";

const test = express.Router();

// Test endpoint
test.get("/", (req, res) => {
  return res.json("Server API is working 🚀");
});

export default test;
