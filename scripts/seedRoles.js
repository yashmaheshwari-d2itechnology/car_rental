const { MongoClient } = require("mongodb");
const dns = require("node:dns");
const fs = require("fs");
const path = require("path");

function loadEnvFile(fileName) {
  const envPath = path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, "utf8");
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const equalIndex = trimmed.indexOf("=");
    if (equalIndex === -1) continue;

    const key = trimmed.slice(0, equalIndex).trim();
    let value = trimmed.slice(equalIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB_NAME || "test";

const roles = ["admin", "customer", "vendor"];

async function seedRoles() {
  if (!MONGODB_URI) {
    throw new Error("Please define MONGODB_URI in your environment.");
  }

  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 15000,
  });

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const userTypes = db.collection("usertypes");

    for (const role of roles) {
      await userTypes.updateOne(
        { role },
        { $setOnInsert: { role } },
        { upsert: true }
      );
    }

    console.log("Roles seeded successfully:", roles.join(", "));
  } finally {
    await client.close();
  }
}

seedRoles().catch((err) => {
  console.error("Role seeding failed:", err.message);
  process.exit(1);
});
