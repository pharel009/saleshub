import { env } from "./env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Group all separate schema blocks together
import * as userSchema from "../modules/user/user.schema";
import * as productSchema from "../modules/product/product.schema";
import * as commentSchema from "../modules/comment/comment.schema";
import * as relationSchema from "../modules/relations";


const schema = {
  ...userSchema,
  ...productSchema,
  ...commentSchema,
  ...relationSchema
};

if (!env.DB_URL) {
  throw new Error("DATABASE_URL environment variable is missing.");
};

// Initialize postgres connection pool
const pool = new Pool({ connectionString: env.DB_URL });



// Export the standard DB instance with relational schema
export const db = drizzle({ client: pool, schema });