import express from "express";
import questionsRouter from "./routes/questions.mjs";
import answersRouter from "./routes/answers.mjs";
import votesRouter from "./routes/votes.mjs";
import testRouter from "./routes/test.mjs";

const app = express();
const port = 4000;

app.use(express.json());

// Routes
app.use("/test", testRouter);
app.use("/question", questionsRouter); // Support legacy route /question
app.use("/questions", questionsRouter);
app.use("/questions/:questionId/answers", answersRouter);
app.use("/", votesRouter);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
