CREATE TABLE "lead_answers" (
	"id" serial PRIMARY KEY,
	"submission_id" text NOT NULL UNIQUE,
	"name" text DEFAULT '' NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"phone" text DEFAULT '' NOT NULL,
	"source" text DEFAULT '' NOT NULL,
	"age" text DEFAULT '' NOT NULL,
	"gender" text DEFAULT '' NOT NULL,
	"hair_type" text DEFAULT '' NOT NULL,
	"growth_desire" text DEFAULT '' NOT NULL,
	"prescribed_product" text DEFAULT '' NOT NULL,
	"answers" text DEFAULT '' NOT NULL,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
