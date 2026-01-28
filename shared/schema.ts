import { pgTable, text, serial, integer, boolean, timestamp, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Export Auth and Chat models from blueprints
export * from "./models/auth";
export * from "./models/chat";

import { users } from "./models/auth";
import { conversations } from "./models/chat";

// Enums
export const leadStatusEnum = pgEnum("lead_status", [
  "new",
  "contacted",
  "replied",
  "interested",
  "closed",
  "not_fit",
]);

export const platformEnum = pgEnum("platform", [
  "email",
  "linkedin",
  "twitter",
  "instagram",
]);

export const eventTypeEnum = pgEnum("event_type", [
  "message",
  "follow_up",
  "reply",
]);

export const insightTypeEnum = pgEnum("insight_type", [
  "rule",
  "ai_generated",
]);

// Leads Table
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  company: text("company"),
  role: text("role"),
  email: text("email"),
  platform: platformEnum("platform").default("email"),
  status: leadStatusEnum("status").default("new"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Outreach Events Table
export const outreachEvents = pgTable("outreach_events", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  leadId: integer("lead_id").notNull().references(() => leads.id),
  type: eventTypeEnum("type").notNull(),
  content: text("content"),
  status: text("status").default("sent"), // sent, draft, failed
  createdAt: timestamp("created_at").defaultNow(),
});

// Insights Table
export const insights = pgTable("insights", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  type: insightTypeEnum("type").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// User Profile / Onboarding Data (stored in users table or separate? let's keep it simple and use a separate table for cleaner separation or just add to users if I could mod it, but I can't easily mod the auth blueprint table without migration conflict risk. Let's make a profile table).
export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique().references(() => users.id),
  businessDescription: text("business_description"),
  targetAudience: text("target_audience"),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const leadsRelations = relations(leads, ({ one, many }) => ({
  user: one(users, {
    fields: [leads.userId],
    references: [users.id],
  }),
  events: many(outreachEvents),
}));

export const outreachEventsRelations = relations(outreachEvents, ({ one }) => ({
  lead: one(leads, {
    fields: [outreachEvents.leadId],
    references: [leads.id],
  }),
}));

export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));


// Schemas
export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true, updatedAt: true });
export const insertOutreachEventSchema = createInsertSchema(outreachEvents).omit({ id: true, createdAt: true });
export const insertInsightSchema = createInsertSchema(insights).omit({ id: true, createdAt: true });
export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true, createdAt: true });

// Types
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type OutreachEvent = typeof outreachEvents.$inferSelect;
export type InsertOutreachEvent = z.infer<typeof insertOutreachEventSchema>;
export type Insight = typeof insights.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

// API Types
export type CreateLeadRequest = InsertLead;
export type UpdateLeadRequest = Partial<InsertLead>;

export type CreateEventRequest = InsertOutreachEvent;

export type UpdateProfileRequest = Partial<InsertProfile>;
