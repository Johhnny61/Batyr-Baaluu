import { 
  type User, 
  type InsertUser,
  type Collection,
  type InsertCollection,
  type CatalogRequest,
  type InsertCatalogRequest,
  type ContactRequest,
  type InsertContactRequest,
  users,
  collections,
  catalogRequests,
  contactRequests
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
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
}

export const storage = new DatabaseStorage();
