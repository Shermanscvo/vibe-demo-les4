CREATE TABLE "boeken" (
	"id" serial PRIMARY KEY NOT NULL,
	"titel" text NOT NULL,
	"auteur" text,
	"gelezen" boolean DEFAULT false NOT NULL,
	"toegevoegd_op" timestamp DEFAULT now() NOT NULL
);
