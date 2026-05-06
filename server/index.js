const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const companiesRoutes = require("./routes/companies");
const applicationsRoutes = require("./routes/applications");
const drivesRoutes = require("./routes/drives");
const contactsRoutes = require("./routes/contacts");

const app = express();
const PORT = process.env.BACKEND_PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/companies", companiesRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/drives", drivesRoutes);
app.use("/api/contacts", contactsRoutes);

// Health check
app.get("/api", (req, res) => {
  res.json({ message: "College Placement Portal API is running" });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
