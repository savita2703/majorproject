const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "..", "data", "contacts.json");

function readContacts() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

function writeContacts(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// POST /api/contacts
router.post("/", (req, res) => {
  const { name, email, message } = req.body;
  const contacts = readContacts();

  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    date: new Date().toISOString(),
  };

  contacts.push(newContact);
  writeContacts(contacts);

  res.json({ success: true, message: "Thank you! Your message has been received." });
});

module.exports = router;
