ALTER TABLE "poultry_users" ADD COLUMN "password" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "poultry_users" ADD COLUMN "verified" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "poultry_users" ADD COLUMN "verification_code" varchar(64);--> statement-breakpoint
ALTER TABLE "poultry_users" ADD COLUMN "code_expiry" timestamp;