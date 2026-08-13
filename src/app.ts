import express from "express";
import { clerkMiddleware } from "@clerk/express";
import productRoutes from "./modules/products/product.route";
import { errorHandler } from "./middlewares/errorHandler";
import { notFound } from "./middlewares/notFound";

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(clerkMiddleware());

/** ROUTE */
app.use("/api/v1/products", productRoutes);

/** NOT FOUND ROUTE */
app.use(notFound);

/** GLOBAL ERROR HANDLER */
app.use(errorHandler);
export default app;
