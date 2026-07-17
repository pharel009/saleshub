import { relations } from "drizzle-orm";
import { users } from "./user/user.schema";
import { products } from "./product/product.schema";
import { comments } from "./comment/comment.schema";


export const usersRelations = relations(users, ({ many }) => ({
  products: many(products), // One user many products
  comments: many(comments), // One user many comments
}));


export const productsRelations = relations(products, ({ one, many }) => ({
  comments: many(comments),
  user: one(users, {
    fields: [products.userId],
    references: [users.id],
  }),
}));


export const commentsRelations = relations(comments, ({ one }) => ({
  products: one(products, {
    fields: [comments.productId],
    references: [products.id]
  }),

  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
}));