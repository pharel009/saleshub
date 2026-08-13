import { desc, eq, ilike, or } from "drizzle-orm";
import { db } from "../../db";
import { type NewProduct, productsTable } from "./product.schema";
import { QueryOptions } from "../../utils/query.helper";

class ProductQueries {
  // Create product
  async create(data: NewProduct) {
    const [product] = await db.insert(productsTable).values(data).returning();

    return product;
  }

  // Find all products with optional search
  async findAll({limit, offset, search}: QueryOptions) {
    const query = db.select().from(productsTable).orderBy(desc(productsTable.createdAt)).limit(limit).offset(offset);

    // Search
    if (search) {
      return await db.select().from(productsTable).where(
        or(
          ilike(productsTable.name, `%${search}%`),
          ilike(productsTable.location, `%${search}%`),
          ilike(productsTable.description, `%${search}%`),
        )
      )
      .orderBy(desc(productsTable.createdAt))
      .limit(limit)
      .offset(offset);
    }

    return await query;
  }

  // Find product by ID
  async findById(id: string) {
    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, id));

    return product;
  }

  // Update product by ID
  async update(id: string, data: Partial<NewProduct>) {
    const [updatedProduct] = await db
      .update(productsTable)
      .set(data)
      .where(eq(productsTable.id, id))
      .returning();

    return updatedProduct;
  }

  // Delete product by ID
  async delete(id: string) {
    const [deletedProduct] = await db
      .delete(productsTable)
      .where(eq(productsTable.id, id))
      .returning();

    return deletedProduct;
  }
}

export const productQueries = new ProductQueries();
