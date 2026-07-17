import { db } from "./drizzle";
import { sql } from "drizzle-orm";

export const connectDB = async () => {
  try {
    await db.execute(sql`SELECT 1`);
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ DB connection failed:", error);
    process.exit(1);
  }
};
