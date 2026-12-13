import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { profiles, type Profile } from "../db/schema.js";
import type { AuthUser } from "../middleware/auth.js";
import { HttpError } from "../lib/errors.js";

/**
 * Returns the profile for a signed-in user, creating it on their first request.
 * Safe to call on every request: an existing row is left as it is.
 */
export async function getOrCreateProfile(user: AuthUser): Promise<Profile> {
  const [existing] = await db.select().from(profiles).where(eq(profiles.id, user.id));
  if (existing) return existing;

  if (!user.email) {
    // Phone-only sign-in is not supported yet; profiles need an email.
    throw new HttpError(400, "Your account has no email address", "email_required");
  }

  const [created] = await db
    .insert(profiles)
    .values({ id: user.id, email: user.email.toLowerCase(), fullName: user.name ?? null })
    .onConflictDoNothing() // two first requests at once: the second does nothing
    .returning();
  if (created) return created;

  const [raced] = await db.select().from(profiles).where(eq(profiles.id, user.id));
  if (raced) return raced;

  // The email already belongs to another profile (a different auth user).
  throw new HttpError(409, "This email is already linked to another account", "email_in_use");
}

export async function updateProfile(
  userId: string,
  changes: { fullName?: string | null; phone?: string | null },
): Promise<Profile> {
  const [updated] = await db
    .update(profiles)
    .set(changes)
    .where(eq(profiles.id, userId))
    .returning();
  if (!updated) throw new HttpError(404, "Profile not found", "not_found");
  return updated;
}
