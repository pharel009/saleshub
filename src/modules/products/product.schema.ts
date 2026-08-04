import { pgTable, uuid, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "../users/user.schema";

export const productsTable = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  image: text("image").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: numeric("price", {
    precision: 10,
    scale: 2,
  }).notNull(),
  location: text("location"),
  cloudinaryId: text("cloudinary_id"),

  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

// Types
export type Product = typeof productsTable.$inferSelect;
export type NewProduct = typeof productsTable.$inferInsert;
