CREATE TABLE "geo_checks" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "geo_checks_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"host" text NOT NULL,
	"ip_hash" text NOT NULL,
	"result" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "geo_checks_host_idx" ON "geo_checks" USING btree ("host","id");--> statement-breakpoint
CREATE INDEX "geo_checks_ip_created_idx" ON "geo_checks" USING btree ("ip_hash","created_at");