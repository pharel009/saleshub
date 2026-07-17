import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "../user/user.schema";
import { products } from "../product/product.schema";

export const comments = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),

  userId: text("user_id")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),

  productId: text("product_id")
    .notNull()
    .references(() => products.id, {
      onDelete: "cascade",
    }),

  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow()
});


// Types
export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;