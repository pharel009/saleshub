import { eq } from "drizzle-orm";
import { db } from "../../db";
import { type NewProduct, productsTable } from "./product.schema";

class ProductQueries {
  // Create product
  async create(data: NewProduct) {
    const [product] = await db.insert(productsTable).values(data).returning();

    return product;
  }

  // Find all products
  async findAll(limit: number, offset: number) {
    return await db.select().from(productsTable).limit(limit).offset(offset);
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
    const existingProduct = await this.findById(id);
    if (!existingProduct) {
      throw new Error(`Product with id ${id} not found`);
    }

    const [updatedProduct] = await db
      .update(productsTable)
      .set(data)
      .where(eq(productsTable.id, id))
      .returning();

    return updatedProduct;
  }

  // Delete product by ID
  async delete(id: string) {
    const existingProduct = await this.findById(id);
    if (!existingProduct) {
      throw new Error(`Product with id ${id} not found`);
    }

    const [deletedProduct] = await db
      .delete(productsTable)
      .where(eq(productsTable.id, id))
      .returning();

    return deletedProduct;
  }
}

export const productQueries = new ProductQueries();
