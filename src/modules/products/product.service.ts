import { AppError } from "../../utils/appError";
import { QueryOptions } from "../../utils/query.helper";
import { uploadImageToCloudinary } from "../../utils/uploadImage";
import { productQueries } from "./product.query";
import { type NewProduct } from "./product.schema";

class ProductService {
  /** CREATE PRODUCT */
  createProduct = async (data: NewProduct, imageBuffers: Buffer[]) => {
    // Send one or multiple images 
    let imageUrls: string[] = [];

    if (imageBuffers && imageBuffers.length > 0) {
      try {
        const uploadImages = imageBuffers.map((buffer) =>
        uploadImageToCloudinary(buffer, "products")
        );
        const results = await Promise.all(uploadImages);
        imageUrls = results.map((result) => result.secure_url);
      } catch (error) {
        throw new AppError("Failed to upload product images", 400);
      }
    }

    // Merge images to product data
    const productData = {
      ...data,
      image: imageUrls
    }
    return await productQueries.create(productData);
  };

  /** GET ALL PRODUCTS */
  findAllProducts = async (options: QueryOptions) => {
    return await productQueries.findAll(options);
  };

  /** GET PRODUCT BY ID */
  getProductById = async (id: string) => {
    const product = await productQueries.findById(id);
    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  };

  /** UPDATE PRODUCT */
  updateProduct = async (id: string, data: Partial<NewProduct>) => {
    const updatedProduct = await productQueries.update(id, data);
    if (!updatedProduct) {
      throw new AppError("Product not found", 404);
    }

    return updatedProduct;
  };

  /** DELETE PRODUCT */
  deleteProduct = async (id: string) => {
    const deletedProduct = await productQueries.delete(id);
    if (!deletedProduct) {
      throw new AppError("Product not found", 404);
    }

    return;
  };
}

export const productService = new ProductService();
