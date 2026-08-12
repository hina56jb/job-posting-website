require("dotenv").config();
require("express-async-errors");

const path = require("path");
const express = require("express");
const cors = require("cors");
const { connectDB, getDbStatus } = require("./config/db");
const { seedIfEmpty } = require("./seed");
const { registerDemoApi } = require("./demoApi");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (_req, res) => {
  res.json({ name: "HireAI API", status: "ok" });
});

app.get("/api/health", (_req, res) => {
  const db = getDbStatus();
  res.json({
    ok: true,
    message: "HireAI backend is running",
    database: db.connected ? "connected" : "demo-memory",
    timestamp: new Date().toISOString(),
  });
});

async function start() {
  const connected = await connectDB(process.env.MONGODB_URI);

  if (connected) {
    app.use("/api/auth", require("./routes/authRoutes"));
    app.use("/api/jobs", require("./routes/jobRoutes"));
    app.use("/api/applications", require("./routes/applicationRoutes"));
    app.use("/api/users", require("./routes/userRoutes"));
    app.use("/api/companies", require("./routes/companyRoutes"));
    app.use("/api/admin", require("./routes/adminRoutes"));
    app.use("/api/messages", require("./routes/messageRoutes"));
    app.use("/api/notifications", require("./routes/notificationRoutes"));
    await seedIfEmpty();
  } else {
    registerDemoApi(app);
  }

  app.use((req, res) => res.status(404).json({ message: "Route not found" }));
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: err.message || "Server error" });
  });

  app.listen(PORT, () => {
    console.log(`[server] HireAI API listening on http://localhost:${PORT}`);
  });
}

start();
