import dotenv from "dotenv";
dotenv.config();
import express from "express";
import logger from "./logger";

const app = express();

app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Hello from Express + TypeScript + Winston!");
});

app.get("/error", (req, res) => {
  try {
    throw new Error("Something went wrong!");
  } catch (err) {
    logger.error(err);
    res.status(500).send("Error occurred");
  }
});

export default app;
