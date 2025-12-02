import "dotenv/config";
import { db } from "../src/db";
import { users } from "../src/db/schema";
import { hash } from "bcryptjs";

async function main() {
  const [fullName, email, password] = process.argv.slice(2);

  if (!fullName || !email || !password) {
    console.error("Usage: ts-node scripts/create-admin.ts <fullName> <email> <password>");
    process.exit(1);
  }

  const hashedPassword = await hash(password, 10);

  await db.insert(users).values({
    fullName,
    email,
    password: hashedPassword,
    role: "admin",
  });

  console.log("Admin user created successfully");
}

main();
