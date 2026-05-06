const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "..", "data", "drives.json");

function readDrives() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

// GET /api/drives
router.get("/", (req, res) => {
  const drives = readDrives();
  res.json(drives);
});

module.exports = router;
