import { Router } from "express";
import { z } from "zod";
import { requireAuth, getAuth } from "../middleware/auth.js";
import { getOrCreateProfile, updateProfile } from "../services/profiles.js";

export const meRouter = Router();

meRouter.use(requireAuth);

// GET /me: the signed-in user's profile (created on first call)
meRouter.get("/", async (req, res) => {
  const profile = await getOrCreateProfile(getAuth(req));
  res.json({ profile });
});

const updateMeSchema = z
  .object({
    fullName: z.string().trim().min(1).max(100).nullable(),
    // Nigerian numbers in international format, e.g. +2348012345678
    phone: z.string().trim().regex(/^\+234[789][01]\d{8}$/, "Use the format +2348012345678").nullable(),
  })
  .partial()
  .strict();

// PATCH /me: update name or phone
meRouter.patch("/", async (req, res) => {
  const auth = getAuth(req);
  const body = updateMeSchema.parse(req.body ?? {});
  await getOrCreateProfile(auth);

  const changes: { fullName?: string | null; phone?: string | null } = {};
  if (body.fullName !== undefined) changes.fullName = body.fullName;
  if (body.phone !== undefined) changes.phone = body.phone;

  const profile = await updateProfile(auth.id, changes);
  res.json({ profile });
});
