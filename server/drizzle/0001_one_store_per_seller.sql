DROP INDEX "stores_owner_idx";--> statement-breakpoint
CREATE UNIQUE INDEX "stores_owner_idx" ON "stores" USING btree ("owner_id");