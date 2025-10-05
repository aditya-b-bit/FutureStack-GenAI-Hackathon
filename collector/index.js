import axios from "axios";
import fs from "fs";

const OTX_API = "https://otx.alienvault.com/api/v1/pulses/subscribed";

async function fetchThreatIntel() {
  try {
    const res = await axios.get(OTX_API, {
      headers: { "X-OTX-API-KEY": process.env.OTX_API_KEY }
    });
    fs.writeFileSync("/data/raw_intel.json", JSON.stringify(res.data));
    console.log("✅ Collected raw intel");
  } catch (err) {
    console.error("❌ Collector error:", err.message);
  }
}

fetchThreatIntel();
