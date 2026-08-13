import { Request, Response } from "express";
import { productService } from "./product.service";
import { getQueryOptions, ProductQuery } from "../../utils/query.helper";
import { asyncHandler } from "../../utils/asyncHandler";

class ProductController {
  createProductHandler = asyncHandler(async (req, res) => {
    const files = req.files as Express.Multer.File[] | undefined;

    // Map files to Buffer array
    const imageBuffers = files ? files.map((file) => file.buffer) : [];

    const newProduct = await productService.createProduct(req.body, imageBuffers);

    return res.status(201).json({
      message: "Product created successfully",
      data: newProduct,
    });
  });

  findAllProductsHandler = asyncHandler(async (req, res) => {
    const options = getQueryOptions(req.query as ProductQuery);
    const products = await productService.findAllProducts(options);

    return res.status(200).json({
      message: "Success",
      page: options.page,
      perPage: options.limit,
      count: products.length,
      data: products,
    });
  });

  getProductByIdHandler = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const product = await productService.getProductById(id as string);

    return res.status(200).json({
      message: "Success",
      data: product,
    });
  });

  updateProductHandler = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const updatedProduct = await productService.updateProduct(
      id as string,
      req.body,
    );

    return res.status(200).json({
      message: "Product updated successfully!!!",
      data: updatedProduct,
    });
  });

  deleteProductHandler = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await productService.deleteProduct(id as string);

    return res.status(200).json({
      message: "Product deleted successfully!!!",
    });
  });
}

export const productController = new ProductController();
