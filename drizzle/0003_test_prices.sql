CREATE TABLE "sevshee"."demo_prices" (
	"visitor_id" text NOT NULL,
	"product_id" uuid NOT NULL,
	"price" integer NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "demo_prices_visitor_id_product_id_pk" PRIMARY KEY("visitor_id","product_id"),
	CONSTRAINT "demo_prices_price_positive" CHECK ("sevshee"."demo_prices"."price" > 0)
);
--> statement-breakpoint
ALTER TABLE "sevshee"."demo_prices" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "sevshee"."payments" ADD COLUMN "qr_image" text;--> statement-breakpoint
ALTER TABLE "sevshee"."payments" ADD COLUMN "links" jsonb;--> statement-breakpoint
ALTER TABLE "sevshee"."product_variants" ADD COLUMN "normal_price" integer;--> statement-breakpoint
ALTER TABLE "sevshee"."products" ADD COLUMN "normal_price" integer;--> statement-breakpoint
ALTER TABLE "sevshee"."demo_prices" ADD CONSTRAINT "demo_prices_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "sevshee"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sevshee"."products" ADD CONSTRAINT "products_normal_price_positive" CHECK ("sevshee"."products"."normal_price" is null or "sevshee"."products"."normal_price" > 0);