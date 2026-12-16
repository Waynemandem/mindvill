import express from "express";
import cors from "cors";
import { env } from "./env.js";
import { meRouter } from "./routes/me.js";
import { storesRouter } from "./routes/stores.js";
import { productsRouter } from "./routes/products.js";
import { storefrontRouter } from "./routes/storefront.js";
import { errorHandler, notFound } from "./middleware/error.js";

export const app = express();

app.disable("x-powered-by");
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/me", meRouter);
app.use("/stores", storesRouter);
app.use("/products", productsRouter);
app.use("/public", storefrontRouter);

app.use(notFound);
app.use(errorHandler);
