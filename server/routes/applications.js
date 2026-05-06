const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "..", "data", "applications.json");

function readApplications() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

function writeApplications(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET /api/applications
// If ?studentEmail=xxx is provided, filter by that student
router.get("/", (req, res) => {
  const applications = readApplications();
  const { studentEmail } = req.query;

  if (studentEmail) {
    const filtered = applications.filter((a) => a.studentEmail === studentEmail);
    return res.json(filtered);
  }

  res.json(applications);
});

// POST /api/applications
router.post("/", (req, res) => {
  const { studentName, studentEmail, course, company, role } = req.body;
  const applications = readApplications();

  // Check if already applied
  const alreadyApplied = applications.find(
    (a) => a.studentEmail === studentEmail && a.company === company
  );
  if (alreadyApplied) {
    return res.json({ success: false, message: "You have already applied to this company" });
  }

  const newId = applications.length > 0 ? Math.max(...applications.map((a) => a.id)) + 1 : 1;

  const newApp = {
    id: newId,
    studentName,
    studentEmail,
    course: course || "",
    company,
    role,
    status: "Pending",
  };

  applications.push(newApp);
  writeApplications(applications);

  res.json({ success: true, message: `Application submitted for ${company}!`, application: newApp });
});

// PATCH /api/applications/:id
router.patch("/:id", (req, res) => {
  const { status } = req.body;
  const applications = readApplications();
  const index = applications.findIndex((a) => a.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Application not found" });
  }

  applications[index].status = status;
  writeApplications(applications);

  res.json({ success: true, application: applications[index] });
});

module.exports = router;
