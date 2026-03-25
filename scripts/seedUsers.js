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

const dummyUsers = [
  {
    name: "Admin User",
    email: "admin@example.com",
    phone: "9000000001",
    role: "admin",
  },
  {
    name: "Customer User",
    email: "customer@example.com",
    phone: "9000000002",
    role: "customer",
  },
  {
    name: "Vendor User",
    email: "vendor@example.com",
    phone: "9000000003",
    role: "vendor",
  },
];

async function seedUsers() {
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
    const users = db.collection("users");

    for (const userData of dummyUsers) {
      const roleDoc = await userTypes.findOne({ role: userData.role });
      if (!roleDoc) {
        throw new Error(
          `Role '${userData.role}' not found. Run seedRoles.js first.`
        );
      }

      await users.updateOne(
        { email: userData.email },
        {
          $set: {
            name: userData.name,
            email: userData.email,
            phone: userData.phone,
            user_type: roleDoc._id,
            verification_status: "Pending",
          },
        },
        { upsert: true }
      );
    }

    console.log("Dummy users seeded successfully for all roles.");
  } finally {
    await client.close();
  }
}

seedUsers().catch((err) => {
  console.error("User seeding failed:", err.message);
  process.exit(1);
});
