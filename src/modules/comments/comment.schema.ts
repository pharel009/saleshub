import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "../users/user.schema";
import { productsTable } from "../products/product.schema";

export const commentsTable = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),

  userId: text("user_id")
    .notNull()
    .references(() => usersTable.id, {
      onDelete: "cascade",
    }),

  productId: text("product_id")
    .notNull()
    .references(() => productsTable.id, {
      onDelete: "cascade",
    }),

  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

// Types
export type Comment = typeof commentsTable.$inferSelect;
export type NewComment = typeof commentsTable.$inferInsert;
