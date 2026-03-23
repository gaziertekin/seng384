require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const personRoutes = require("./routes/personRoutes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

app.use("/api/people", personRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
