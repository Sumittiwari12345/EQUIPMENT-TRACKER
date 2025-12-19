const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "equipment.json");
const VALID_TYPES = ["Machine", "Vessel", "Tank", "Mixer"];
const VALID_STATUS = ["Active", "Inactive", "Under Maintenance"];

app.use(cors());
app.use(express.json());

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

function readData() {
  ensureDataFile();
  const content = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(content || "[]");
}

function writeData(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}

function validateEquipment(payload) {
  const { name, type, status, lastCleanedDate } = payload;
  const errors = [];

  if (!name || typeof name !== "string" || !name.trim()) {
    errors.push("Name is required.");
  }
  if (!VALID_TYPES.includes(type)) {
    errors.push(`Type must be one of: ${VALID_TYPES.join(", ")}`);
  }
  if (!VALID_STATUS.includes(status)) {
    errors.push(`Status must be one of: ${VALID_STATUS.join(", ")}`);
  }
  if (!lastCleanedDate || Number.isNaN(Date.parse(lastCleanedDate))) {
    errors.push("Last Cleaned Date must be a valid date string.");
  }

  return errors;
}

app.get("/api/equipment", (req, res) => {
  const data = readData();
  res.json(data);
});

app.post("/api/equipment", (req, res) => {
  const errors = validateEquipment(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const items = readData();
  const newItem = {
    id: randomUUID(),
    name: req.body.name.trim(),
    type: req.body.type,
    status: req.body.status,
    lastCleanedDate: req.body.lastCleanedDate,
  };
  items.push(newItem);
  writeData(items);
  res.status(201).json(newItem);
});

app.put("/api/equipment/:id", (req, res) => {
  const itemId = req.params.id;
  const errors = validateEquipment(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const items = readData();
  const idx = items.findIndex((item) => item.id === itemId);
  if (idx === -1) {
    return res.status(404).json({ error: "Equipment not found." });
  }

  const updatedItem = {
    ...items[idx],
    name: req.body.name.trim(),
    type: req.body.type,
    status: req.body.status,
    lastCleanedDate: req.body.lastCleanedDate,
  };

  items[idx] = updatedItem;
  writeData(items);
  res.json(updatedItem);
});

app.delete("/api/equipment/:id", (req, res) => {
  const itemId = req.params.id;
  const items = readData();
  const idx = items.findIndex((item) => item.id === itemId);
  if (idx === -1) {
    return res.status(404).json({ error: "Equipment not found." });
  }

  const [removed] = items.splice(idx, 1);
  writeData(items);
  res.json(removed);
});

ensureDataFile();
app.listen(PORT, () => {
  console.log(`Equipment API listening on http://localhost:${PORT}`);
});
