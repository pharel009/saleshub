import { relations } from "drizzle-orm";
import { usersTable } from "../modules/users/user.schema";
import { productsTable } from "../modules/products/product.schema";
import { commentsTable } from "../modules/comments/comment.schema";

export const usersRelations = relations(usersTable, ({ many }) => ({
  comments: many(commentsTable), // One user many comments
}));

export const productsRelations = relations(productsTable, ({ many }) => ({
  comments: many(commentsTable),
}));

export const commentsRelations = relations(commentsTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [commentsTable.productId],
    references: [productsTable.id],
  }),

  user: one(usersTable, {
    fields: [commentsTable.userId],
    references: [usersTable.id],
  }),
}));
