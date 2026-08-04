import { env } from "../config/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as usersSchema from "../modules/users/user.schema";
import * as productSchema from "../modules/products/product.schema";
import * as commentsSchema from "../modules/comments/comment.schema";
import * as relationsSchema from "./relations";

const schema = {
  ...usersSchema,
  ...productSchema,
  ...commentsSchema,
  ...relationsSchema,
};

if (!env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is missing.");
}

// Initialize postgres connection pool
export const pool = new Pool({ connectionString: env.DATABASE_URL });

export const db = drizzle({ client: pool, schema });
