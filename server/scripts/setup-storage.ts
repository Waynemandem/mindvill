// Creates (or updates) the Supabase Storage buckets products need. Safe to run again.
// Usage: npm run storage:setup
import { BUCKETS, COVER_MAX_BYTES, COVER_TYPES, productFileMaxBytes, storage } from "../src/lib/storage.js";

const buckets = [
  { id: BUCKETS.files, options: { public: false, fileSizeLimit: productFileMaxBytes() } },
  { id: BUCKETS.covers, options: { public: true, fileSizeLimit: COVER_MAX_BYTES, allowedMimeTypes: COVER_TYPES } },
];

for (const { id, options } of buckets) {
  const { data: existing } = await storage().getBucket(id);
  const { error } = existing ? await storage().updateBucket(id, options) : await storage().createBucket(id, options);
  if (error) {
    console.error(`✗ ${id}: ${error.message}`);
    process.exitCode = 1;
  } else {
    console.log(`✓ ${id} ${existing ? "updated" : "created"} (${options.public ? "public" : "private"}, up to ${Math.round(options.fileSizeLimit / 1024 / 1024)} MB)`);
  }
}
