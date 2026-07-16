import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const leadAnswers = pgTable("lead_answers", {
  id: serial("id").primaryKey(),
  submissionId: text("submission_id").notNull().unique(),
  name: text("name").notNull().default(""),
  email: text("email").notNull().default(""),
  phone: text("phone").notNull().default(""),
  source: text("source").notNull().default(""),
  age: text("age").notNull().default(""),
  gender: text("gender").notNull().default(""),
  hairType: text("hair_type").notNull().default(""),
  growthDesire: text("growth_desire").notNull().default(""),
  prescribedProduct: text("prescribed_product").notNull().default(""),
  answers: text("answers").notNull().default(""),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
