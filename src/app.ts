import express from "express";
import { clerkMiddleware } from "@clerk/express";

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(clerkMiddleware());

app.get("/", (req, res) => {
  res.json({ success: true });
});

export default app;
