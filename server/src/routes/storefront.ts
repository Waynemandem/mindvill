import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/errors.js";
import { getStorefront, getStorefrontProduct } from "../services/storefront.js";

// Public, no sign-in: what buyers see at mindvill.com/<store> and mindvill.com/<store>/<product>
export const storefrontRouter = Router();

const slug = z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80);
function readSlug(value: unknown) {
  const parsed = slug.safeParse(value);
  if (!parsed.success) throw new HttpError(404, "Not found", "not_found");
  return parsed.data;
}

storefrontRouter.use((_req, res, next) => {
  // Short shared caching: a seller's edits show up within a minute
  res.set("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
  next();
});

storefrontRouter.get("/stores/:storeSlug", async (req, res) => {
  res.json(await getStorefront(readSlug(req.params.storeSlug)));
});

storefrontRouter.get("/stores/:storeSlug/products/:productSlug", async (req, res) => {
  res.json(await getStorefrontProduct(readSlug(req.params.storeSlug), readSlug(req.params.productSlug)));
});
