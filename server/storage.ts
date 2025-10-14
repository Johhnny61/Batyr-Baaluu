import { 
  type User, 
  type InsertUser,
  type Collection,
  type InsertCollection,
  type CatalogRequest,
  type InsertCatalogRequest,
  type ContactRequest,
  type InsertContactRequest,
  type HeroSection,
  type InsertHeroSection,
  type AboutSection,
  type InsertAboutSection,
  type WhyUsItem,
  type InsertWhyUsItem,
  type WorkStep,
  type InsertWorkStep,
  type SiteSettings,
  type InsertSiteSettings,
  type SiteContent,
  type InsertSiteContent,
  users,
  collections,
  catalogRequests,
  contactRequests,
  heroSection,
  aboutSection,
  whyUsItems,
  workSteps,
  siteSettings,
  siteContent
} from "../shared/schema.js";
import { db } from "./db.js";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPassword(id: string, hashedPassword: string): Promise<User | undefined>;
  
  // Collection methods
  getAllCollections(): Promise<Collection[]>;
  getActiveCollections(): Promise<Collection[]>;
  getCollection(id: string): Promise<Collection | undefined>;
  createCollection(collection: InsertCollection): Promise<Collection>;
  updateCollection(id: string, collection: Partial<InsertCollection>): Promise<Collection | undefined>;
  deleteCollection(id: string): Promise<boolean>;
  
  // Catalog request methods
  createCatalogRequest(request: InsertCatalogRequest): Promise<CatalogRequest>;
  getAllCatalogRequests(): Promise<CatalogRequest[]>;
  
  // Contact request methods
  createContactRequest(request: InsertContactRequest): Promise<ContactRequest>;
  getAllContactRequests(): Promise<ContactRequest[]>;
  
  // Hero section methods
  getHeroSection(): Promise<HeroSection | undefined>;
  updateHeroSection(id: string, data: Partial<InsertHeroSection>): Promise<HeroSection | undefined>;
  
  // About section methods
  getAboutSection(): Promise<AboutSection | undefined>;
  updateAboutSection(id: string, data: Partial<InsertAboutSection>): Promise<AboutSection | undefined>;
  
  // Why Us items methods
  getAllWhyUsItems(): Promise<WhyUsItem[]>;
  getWhyUsItem(id: string): Promise<WhyUsItem | undefined>;
  createWhyUsItem(item: InsertWhyUsItem): Promise<WhyUsItem>;
  updateWhyUsItem(id: string, item: Partial<InsertWhyUsItem>): Promise<WhyUsItem | undefined>;
  deleteWhyUsItem(id: string): Promise<boolean>;
  
  // Work steps methods
  getAllWorkSteps(): Promise<WorkStep[]>;
  getWorkStep(id: string): Promise<WorkStep | undefined>;
  createWorkStep(step: InsertWorkStep): Promise<WorkStep>;
  updateWorkStep(id: string, step: Partial<InsertWorkStep>): Promise<WorkStep | undefined>;
  deleteWorkStep(id: string): Promise<boolean>;
  
  // Site settings methods
  getSiteSettings(): Promise<SiteSettings | undefined>;
  updateSiteSettings(id: string, settings: Partial<InsertSiteSettings>): Promise<SiteSettings | undefined>;
  
  // Site content methods
  getAllSiteContent(): Promise<SiteContent[]>;
  getSiteContentByKey(key: string): Promise<SiteContent | undefined>;
  createSiteContent(content: InsertSiteContent): Promise<SiteContent>;
  updateSiteContent(id: string, content: Partial<InsertSiteContent>): Promise<SiteContent | undefined>;
  upsertSiteContent(key: string, content: Partial<InsertSiteContent>): Promise<SiteContent>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Collection methods
  async getAllCollections(): Promise<Collection[]> {
    return await db.select().from(collections).orderBy(desc(collections.createdAt));
  }

  async getActiveCollections(): Promise<Collection[]> {
    return await db.select()
      .from(collections)
      .where(eq(collections.isActive, true))
      .orderBy(desc(collections.createdAt));
  }

  async getCollection(id: string): Promise<Collection | undefined> {
    const result = await db.select().from(collections).where(eq(collections.id, id)).limit(1);
    return result[0];
  }

  async createCollection(collection: InsertCollection): Promise<Collection> {
    const result = await db.insert(collections).values(collection).returning();
    return result[0];
  }

  async updateCollection(id: string, collection: Partial<InsertCollection>): Promise<Collection | undefined> {
    const result = await db.update(collections)
      .set(collection)
      .where(eq(collections.id, id))
      .returning();
    return result[0];
  }

  async deleteCollection(id: string): Promise<boolean> {
    const result = await db.delete(collections).where(eq(collections.id, id)).returning();
    return result.length > 0;
  }

  // Catalog request methods
  async createCatalogRequest(request: InsertCatalogRequest): Promise<CatalogRequest> {
    const result = await db.insert(catalogRequests).values(request).returning();
    return result[0];
  }

  async getAllCatalogRequests(): Promise<CatalogRequest[]> {
    return await db.select().from(catalogRequests).orderBy(desc(catalogRequests.createdAt));
  }

  // Contact request methods
  async createContactRequest(request: InsertContactRequest): Promise<ContactRequest> {
    const result = await db.insert(contactRequests).values(request).returning();
    return result[0];
  }

  async getAllContactRequests(): Promise<ContactRequest[]> {
    return await db.select().from(contactRequests).orderBy(desc(contactRequests.createdAt));
  }

  async updateUserPassword(id: string, hashedPassword: string): Promise<User | undefined> {
    const result = await db.update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, id))
      .returning();
    return result[0];
  }

  // Hero section methods
  async getHeroSection(): Promise<HeroSection | undefined> {
    const result = await db.select().from(heroSection).limit(1);
    return result[0];
  }

  async updateHeroSection(id: string, data: Partial<InsertHeroSection>): Promise<HeroSection | undefined> {
    const result = await db.update(heroSection)
      .set(data)
      .where(eq(heroSection.id, id))
      .returning();
    return result[0];
  }

  // About section methods
  async getAboutSection(): Promise<AboutSection | undefined> {
    const result = await db.select().from(aboutSection).limit(1);
    return result[0];
  }

  async updateAboutSection(id: string, data: Partial<InsertAboutSection>): Promise<AboutSection | undefined> {
    const result = await db.update(aboutSection)
      .set(data)
      .where(eq(aboutSection.id, id))
      .returning();
    return result[0];
  }

  // Why Us items methods
  async getAllWhyUsItems(): Promise<WhyUsItem[]> {
    return await db.select().from(whyUsItems).orderBy(asc(whyUsItems.orderIndex));
  }

  async getWhyUsItem(id: string): Promise<WhyUsItem | undefined> {
    const result = await db.select().from(whyUsItems).where(eq(whyUsItems.id, id)).limit(1);
    return result[0];
  }

  async createWhyUsItem(item: InsertWhyUsItem): Promise<WhyUsItem> {
    const result = await db.insert(whyUsItems).values(item).returning();
    return result[0];
  }

  async updateWhyUsItem(id: string, item: Partial<InsertWhyUsItem>): Promise<WhyUsItem | undefined> {
    const result = await db.update(whyUsItems)
      .set(item)
      .where(eq(whyUsItems.id, id))
      .returning();
    return result[0];
  }

  async deleteWhyUsItem(id: string): Promise<boolean> {
    const result = await db.delete(whyUsItems).where(eq(whyUsItems.id, id)).returning();
    return result.length > 0;
  }

  // Work steps methods
  async getAllWorkSteps(): Promise<WorkStep[]> {
    return await db.select().from(workSteps).orderBy(asc(workSteps.orderIndex));
  }

  async getWorkStep(id: string): Promise<WorkStep | undefined> {
    const result = await db.select().from(workSteps).where(eq(workSteps.id, id)).limit(1);
    return result[0];
  }

  async createWorkStep(step: InsertWorkStep): Promise<WorkStep> {
    const result = await db.insert(workSteps).values(step).returning();
    return result[0];
  }

  async updateWorkStep(id: string, step: Partial<InsertWorkStep>): Promise<WorkStep | undefined> {
    const result = await db.update(workSteps)
      .set(step)
      .where(eq(workSteps.id, id))
      .returning();
    return result[0];
  }

  async deleteWorkStep(id: string): Promise<boolean> {
    const result = await db.delete(workSteps).where(eq(workSteps.id, id)).returning();
    return result.length > 0;
  }

  // Site settings methods
  async getSiteSettings(): Promise<SiteSettings | undefined> {
    const result = await db.select().from(siteSettings).limit(1);
    return result[0];
  }

  async updateSiteSettings(id: string, settings: Partial<InsertSiteSettings>): Promise<SiteSettings | undefined> {
    const result = await db.update(siteSettings)
      .set(settings)
      .where(eq(siteSettings.id, id))
      .returning();
    return result[0];
  }

  // Site content methods
  async getAllSiteContent(): Promise<SiteContent[]> {
    return await db.select().from(siteContent);
  }

  async getSiteContentByKey(key: string): Promise<SiteContent | undefined> {
    const result = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
    return result[0];
  }

  async createSiteContent(content: InsertSiteContent): Promise<SiteContent> {
    const result = await db.insert(siteContent).values(content).returning();
    return result[0];
  }

  async updateSiteContent(id: string, contentData: Partial<InsertSiteContent>): Promise<SiteContent | undefined> {
    const result = await db.update(siteContent)
      .set({ ...contentData, updatedAt: new Date() })
      .where(eq(siteContent.id, id))
      .returning();
    return result[0];
  }

  async upsertSiteContent(key: string, contentData: Partial<InsertSiteContent>): Promise<SiteContent> {
    const existing = await this.getSiteContentByKey(key);
    if (existing) {
      const result = await this.updateSiteContent(existing.id, contentData);
      return result!;
    } else {
      return await this.createSiteContent({ key, ...contentData } as InsertSiteContent);
    }
  }
}

export const storage = new DatabaseStorage();
