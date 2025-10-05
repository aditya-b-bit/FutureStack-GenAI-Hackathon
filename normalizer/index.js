import fs from "fs";
import path from "path";
import protobuf from "protobufjs";

// Use __dirname to construct a relative path
const protoPath = path.join(process.cwd(), "alert.proto"); // or path.join(__dirname, "alert.proto")
const root = await protobuf.load(protoPath);
const SecurityAlert = root.lookupType("SecurityAlert");

function normalize() {
  const rawDataPath = path.join(process.cwd(), "data/raw_intel.json");
  const raw = JSON.parse(fs.readFileSync(rawDataPath, "utf8"));

  const alerts = raw.results.map((item) => {
    const payload = {
      id: item.id,
      source: "OTX",
      description: item.name,
      evidences: item.indicators.map(i => ({ type: i.type, value: i.indicator })),
      severity: "high",
      timestamp: new Date(item.modified).toISOString()
    };
    return SecurityAlert.create(payload);
  });

  const buffer = SecurityAlert.encodeDelimited(alerts[0]).finish();

  const outputPath = path.join(process.cwd(), "data/alerts.pb");
  fs.writeFileSync(outputPath, buffer);

  console.log("✅ Normalized data into Protobuf");
}

normalize();
