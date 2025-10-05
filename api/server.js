import express from "express";
import fs from "fs";
import path from "path";
import protobuf from "protobufjs";

const app = express();
const PORT = 4000;

// Use relative path for proto file
const protoPath = path.join(process.cwd(), "alert.proto"); // or path.join(__dirname, "alert.proto")
const root = await protobuf.load(protoPath);
const SecurityAlert = root.lookupType("SecurityAlert");

// Use relative paths for alerts.pb
const alertsPath = path.join(process.cwd(), "data", "alerts.pb");

app.get("/alerts/json", (req, res) => {
  try {
    const buffer = fs.readFileSync(alertsPath);
    const alert = SecurityAlert.decodeDelimited(buffer);
    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: "Failed to read alerts file", details: err.message });
  }
});

app.get("/alerts/proto", (req, res) => {
  try {
    const buffer = fs.readFileSync(alertsPath);
    res.setHeader("Content-Type", "application/x-protobuf");
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: "Failed to read alerts file", details: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 API running on port ${PORT}`));
