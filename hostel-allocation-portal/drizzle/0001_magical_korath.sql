ALTER TABLE "bookings" ALTER COLUMN "user_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "room_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "check_in_date" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "check_out_date" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "total_price" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "status" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "created_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "room_number" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "type" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "capacity" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "price" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "amenities" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "rooms" ALTER COLUMN "created_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "full_name" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "email" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "password" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "created_at" SET NOT NULL;