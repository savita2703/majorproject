const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "..", "data", "companies.json");

function readCompanies() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

// GET /api/companies
router.get("/", (req, res) => {
  const companies = readCompanies();
  res.json(companies);
});

// GET /api/companies/:name
router.get("/:name", (req, res) => {
  const companies = readCompanies();
  const company = companies.find(
    (c) => c.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!company) {
    return res.status(404).json({ message: "Company not found" });
  }

  res.json(company);
});

module.exports = router;
