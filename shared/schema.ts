import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for admin authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Collections table for product collections
export const collections = pgTable("collections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  nameRu: text("name_ru").notNull(),
  nameEn: text("name_en").notNull(),
  descriptionRu: text("description_ru").notNull(),
  descriptionEn: text("description_en").notNull(),
  images: text("images").array().notNull().default(sql`ARRAY[]::text[]`),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCollectionSchema = createInsertSchema(collections).omit({
  id: true,
  createdAt: true,
});

export type InsertCollection = z.infer<typeof insertCollectionSchema>;
export type Collection = typeof collections.$inferSelect;

// Catalog requests table for collection catalog requests
export const catalogRequests = pgTable("catalog_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  collectionId: varchar("collection_id").notNull(),
  collectionName: text("collection_name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCatalogRequestSchema = createInsertSchema(catalogRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertCatalogRequest = z.infer<typeof insertCatalogRequestSchema>;
export type CatalogRequest = typeof catalogRequests.$inferSelect;

// Contact requests table for general contact form submissions
export const contactRequests = pgTable("contact_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertContactRequestSchema = createInsertSchema(contactRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertContactRequest = z.infer<typeof insertContactRequestSchema>;
export type ContactRequest = typeof contactRequests.$inferSelect;

// Hero section content
export const heroSection = pgTable("hero_section", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleRu: text("title_ru").notNull(),
  titleEn: text("title_en").notNull(),
  subtitleRu: text("subtitle_ru").notNull(),
  subtitleEn: text("subtitle_en").notNull(),
  backgroundType: text("background_type").notNull().default("image"), // 'none' | 'color' | 'image'
  backgroundColor: text("background_color").default("#000000"),
  backgroundImage: text("background_image"),
  overlayColor: text("overlay_color").notNull().default("#000000"),
  overlayOpacity: varchar("overlay_opacity").notNull().default("40"), // 0-100
  overlayBlur: varchar("overlay_blur").notNull().default("0"), // 0-100
});

export const insertHeroSectionSchema = createInsertSchema(heroSection).omit({
  id: true,
});

export type InsertHeroSection = z.infer<typeof insertHeroSectionSchema>;
export type HeroSection = typeof heroSection.$inferSelect;

// About section content
export const aboutSection = pgTable("about_section", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleRu: text("title_ru").notNull(),
  titleEn: text("title_en").notNull(),
  contentRu: text("content_ru").notNull(),
  contentEn: text("content_en").notNull(),
  image: text("image").notNull(),
  backgroundType: text("background_type").notNull().default("none"), // 'none' | 'color' | 'image'
  backgroundColor: text("background_color").default("#ffffff"),
  backgroundImage: text("background_image"),
  overlayColor: text("overlay_color").default("#000000"),
  overlayOpacity: varchar("overlay_opacity").default("0"), // 0-100
  overlayBlur: varchar("overlay_blur").default("0"), // 0-100
  stat1Value: text("stat1_value").notNull().default("15+"),
  stat1LabelRu: text("stat1_label_ru").notNull().default("лет опыта"),
  stat1LabelEn: text("stat1_label_en").notNull().default("years experience"),
  stat2Value: text("stat2_value").notNull().default("500+"),
  stat2LabelRu: text("stat2_label_ru").notNull().default("проектов"),
  stat2LabelEn: text("stat2_label_en").notNull().default("projects"),
  stat3Value: text("stat3_value").notNull().default("50+"),
  stat3LabelRu: text("stat3_label_ru").notNull().default("сотрудников"),
  stat3LabelEn: text("stat3_label_en").notNull().default("employees"),
});

export const insertAboutSectionSchema = createInsertSchema(aboutSection).omit({
  id: true,
});

export type InsertAboutSection = z.infer<typeof insertAboutSectionSchema>;
export type AboutSection = typeof aboutSection.$inferSelect;

// Why Us items
export const whyUsItems = pgTable("why_us_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleRu: text("title_ru").notNull(),
  titleEn: text("title_en").notNull(),
  descriptionRu: text("description_ru").notNull(),
  descriptionEn: text("description_en").notNull(),
  icon: text("icon").notNull(),
  orderIndex: varchar("order_index").notNull(),
});

export const insertWhyUsItemSchema = createInsertSchema(whyUsItems).omit({
  id: true,
});

export type InsertWhyUsItem = z.infer<typeof insertWhyUsItemSchema>;
export type WhyUsItem = typeof whyUsItems.$inferSelect;

// Work steps
export const workSteps = pgTable("work_steps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleRu: text("title_ru").notNull(),
  titleEn: text("title_en").notNull(),
  descriptionRu: text("description_ru").notNull(),
  descriptionEn: text("description_en").notNull(),
  icon: text("icon").notNull(),
  orderIndex: varchar("order_index").notNull(),
});

export const insertWorkStepSchema = createInsertSchema(workSteps).omit({
  id: true,
});

export type InsertWorkStep = z.infer<typeof insertWorkStepSchema>;
export type WorkStep = typeof workSteps.$inferSelect;

// Site settings
export const siteSettings = pgTable("site_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  telegramBotToken: text("telegram_bot_token"),
  telegramChatId: text("telegram_chat_id"),
  phoneNumber: text("phone_number").notNull().default("+7 (XXX) XXX-XX-XX"),
  whatsappNumber: text("whatsapp_number").notNull().default("+7 (XXX) XXX-XX-XX"),
  telegramUsername: text("telegram_username").notNull().default("@batyr"),
  email: text("email").notNull().default("info@batyr.com"),
  address: text("address").notNull().default("Город, улица, дом"),
  companyName: text("company_name").notNull().default("Batyr"),
});

export const insertSiteSettingsSchema = createInsertSchema(siteSettings).omit({
  id: true,
});

export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettings.$inferSelect;

// Site content - unified content management
export const siteContent = pgTable("site_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(), // e.g., "hero.title", "about.subtitle"
  contentRu: text("content_ru"),
  contentEn: text("content_en"),
  // Text styling
  fontFamily: text("font_family"), // Inter, Montserrat, Playfair Display, inherit
  textColor: text("text_color"), // #000000
  // Background (only for section headers)
  backgroundType: text("background_type").default("none"), // none, color, image
  backgroundColor: text("background_color"),
  backgroundImage: text("background_image"),
  backgroundOpacity: varchar("background_opacity").default("100"), // 0-100
  backgroundBlur: varchar("background_blur").default("0"), // 0-10
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertSiteContentSchema = createInsertSchema(siteContent).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type SiteContent = typeof siteContent.$inferSelect;
