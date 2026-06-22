import { db } from "./drizzle";

export const connectDB = async () => {
  try {
    await db.execute("SELECT 1");
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ DB connection failed:", error);
    process.exit(1);
  }
};
