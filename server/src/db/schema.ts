import {
  pgTable, uuid, text, integer, boolean, timestamp, pgEnum, index,
} from "drizzle-orm/pg-core";

// ---------- Enums ----------
export const productStatus = pgEnum("product_status", ["draft", "published", "archived"]);
export const kycStatus = pgEnum("kyc_status", ["unverified", "pending", "verified", "rejected"]);

// ---------- Shared columns ----------
const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
    .$onUpdate(() => new Date()),
};

// ---------- Profiles ----------
// id = the Supabase Auth user id (auth.users.id)
export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name"),
  phone: text("phone"),
  kycStatus: kycStatus("kyc_status").default("unverified").notNull(),
  ...timestamps,
});

// ---------- Stores ----------
export const stores = pgTable("stores", {
  id: uuid("id").primaryKey().defaultRandom(),
  ownerId: uuid("owner_id").notNull().references(() => profiles.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),          // mindvill.com/your-slug
  bio: text("bio"),
  logoUrl: text("logo_url"),
  currency: text("currency").default("NGN").notNull(),
  ...timestamps,
}, (t) => [index("stores_owner_idx").on(t.ownerId)]);

// ---------- Products ----------
export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeId: uuid("store_id").notNull().references(() => stores.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  price: integer("price").notNull(),               // in KOBO: ₦5,000 = 500000
  currency: text("currency").default("NGN").notNull(),
  coverImageUrl: text("cover_image_url"),
  status: productStatus("status").default("draft").notNull(),
  ...timestamps,
}, (t) => [index("products_store_idx").on(t.storeId)]);

// ---------- Product files (what the buyer downloads) ----------
export const productFiles = pgTable("product_files", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  fileName: text("file_name").notNull(),
  storagePath: text("storage_path").notNull(),    // path in a PRIVATE Supabase bucket
  sizeBytes: integer("size_bytes").notNull(),
  mimeType: text("mime_type"),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps,
});