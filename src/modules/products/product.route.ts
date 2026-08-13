import { Router } from "express";
import { productController } from "./product.controller";
import upload from "../../utils/multer";

const productRoutes = Router();

productRoutes.post("/", upload.array("image", 5), productController.createProductHandler);
productRoutes.get("/", productController.findAllProductsHandler);
productRoutes.get("/:id", productController.getProductByIdHandler);
productRoutes.patch("/:id", productController.updateProductHandler);
productRoutes.delete("/:id", productController.deleteProductHandler);

export default productRoutes;