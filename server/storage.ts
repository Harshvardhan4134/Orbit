import { db } from "./db";
import {
  leads,
  outreachEvents,
  insights,
  profiles,
  type Lead,
  type InsertLead,
  type OutreachEvent,
  type InsertOutreachEvent,
  type Insight,
  type Profile,
  type InsertProfile,
  type UpdateLeadRequest,
  type UpdateProfileRequest,
} from "@shared/schema";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // Leads
  getLeads(userId: string): Promise<Lead[]>;
  getLead(id: number): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: number, updates: UpdateLeadRequest): Promise<Lead>;
  deleteLead(id: number): Promise<void>;

  // Outreach Events
  getEvents(leadId: number): Promise<OutreachEvent[]>;
  createEvent(event: InsertOutreachEvent): Promise<OutreachEvent>;

  // Insights
  getInsights(userId: string): Promise<Insight[]>;
  markInsightRead(id: number): Promise<Insight | undefined>;
  createInsight(userId: string, type: "rule" | "ai_generated", title: string, content: string): Promise<Insight>;

  // Profile
  getProfile(userId: string): Promise<Profile | undefined>;
  upsertProfile(userId: string, profile: UpdateProfileRequest): Promise<Profile>;
}

export class DatabaseStorage implements IStorage {
  // Leads
  async getLeads(userId: string): Promise<Lead[]> {
    return await db.select().from(leads).where(eq(leads.userId, userId)).orderBy(desc(leads.createdAt));
  }

  async getLead(id: number): Promise<Lead | undefined> {
    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    return lead;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db.insert(leads).values(insertLead).returning();
    return lead;
  }

  async updateLead(id: number, updates: UpdateLeadRequest): Promise<Lead> {
    const [updated] = await db
      .update(leads)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return updated;
  }

  async deleteLead(id: number): Promise<void> {
    // Cascade delete events first (though DB cascade should handle it if configured, let's be safe)
    await db.delete(outreachEvents).where(eq(outreachEvents.leadId, id));
    await db.delete(leads).where(eq(leads.id, id));
  }

  // Outreach Events
  async getEvents(leadId: number): Promise<OutreachEvent[]> {
    return await db
      .select()
      .from(outreachEvents)
      .where(eq(outreachEvents.leadId, leadId))
      .orderBy(desc(outreachEvents.createdAt));
  }

  async createEvent(insertEvent: InsertOutreachEvent): Promise<OutreachEvent> {
    const [event] = await db.insert(outreachEvents).values(insertEvent).returning();
    return event;
  }

  // Insights
  async getInsights(userId: string): Promise<Insight[]> {
    return await db
      .select()
      .from(insights)
      .where(eq(insights.userId, userId))
      .orderBy(desc(insights.createdAt));
  }

  async markInsightRead(id: number): Promise<Insight | undefined> {
    const [updated] = await db
      .update(insights)
      .set({ isRead: true })
      .where(eq(insights.id, id))
      .returning();
    return updated;
  }

  async createInsight(userId: string, type: "rule" | "ai_generated", title: string, content: string): Promise<Insight> {
    const [insight] = await db.insert(insights).values({
        userId,
        type,
        title,
        content
    }).returning();
    return insight;
  }

  // Profile
  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async upsertProfile(userId: string, profileData: UpdateProfileRequest): Promise<Profile> {
    // Check if exists
    const existing = await this.getProfile(userId);
    if (existing) {
        const [updated] = await db.update(profiles).set(profileData).where(eq(profiles.userId, userId)).returning();
        return updated;
    } else {
        const [created] = await db.insert(profiles).values({ ...profileData, userId }).returning();
        return created;
    }
  }
}

export const storage = new DatabaseStorage();
