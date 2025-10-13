import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcryptjs";
import { storage } from "./storage";
import { db } from "./db";
import { requireAuth } from "./middleware/auth";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import multer from "multer";
import { randomUUID } from "crypto";
import { 
  insertCollectionSchema, 
  insertCatalogRequestSchema, 
  insertContactRequestSchema,
  insertHeroSectionSchema,
  insertAboutSectionSchema,
  insertWhyUsItemSchema,
  insertWorkStepSchema,
  insertSiteSettingsSchema,
  heroSection,
  aboutSection,
  siteSettings
} from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/init-admin", async (req, res) => {
    try {
      // Check if admin already exists
      const existingAdmin = await storage.getUserByUsername("admin");
      if (existingAdmin) {
        return res.status(400).json({ error: "Admin user already exists" });
      }

      // Create default admin user
      const hashedPassword = await bcrypt.hash("admin2025", 10);
      const admin = await storage.createUser({
        username: "admin",
        password: hashedPassword,
      });

      res.json({ message: "Admin user created successfully", username: admin.username });
    } catch (error) {
      console.error("Error creating admin user:", error);
      res.status(500).json({ error: "Failed to create admin user" });
    }
  });

  // Initialize singleton content tables (hero, about, settings)
  app.post("/api/auth/init-content", async (req, res) => {
    try {
      const results: any = {
        hero: null,
        about: null,
        settings: null,
      };

      // Initialize hero section if empty
      const existingHero = await storage.getHeroSection();
      if (!existingHero) {
        await db.insert(heroSection).values({
          titleRu: "Элегантные блузки от Batyr",
          titleEn: "Elegant Blouses by Batyr",
          subtitleRu: "От идеи до готового изделия — проверенный процесс создания премиальной одежды",
          subtitleEn: "From idea to finished product — a proven process of creating premium clothing",
          backgroundType: "image",
          backgroundImage: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1920",
          overlayColor: "#000000",
          overlayOpacity: "40",
          overlayBlur: "0",
        });
        results.hero = "created";
      } else {
        results.hero = "exists";
      }

      // Initialize about section if empty
      const existingAbout = await storage.getAboutSection();
      if (!existingAbout) {
        await db.insert(aboutSection).values({
          titleRu: "О нас",
          titleEn: "About Us",
          contentRu: "Швейная фабрика Batyr оснащена современным оборудованием и укомплектована опытными специалистами. Мы специализируемся на пошиве премиальных блузок с безупречным качеством исполнения.\n\nНаше производство позволяет выполнять заказы любого объема — от небольших партий до крупных промышленных заказов. Каждое изделие проходит многоступенчатый контроль качества.\n\nМы используем только качественные материалы и современные технологии пошива, что позволяет создавать изделия, соответствующие самым высоким стандартам.",
          contentEn: "Batyr sewing factory is equipped with modern equipment and staffed with experienced specialists. We specialize in sewing premium blouses with impeccable quality.\n\nOur production allows us to fulfill orders of any volume - from small batches to large industrial orders. Each product undergoes multi-stage quality control.\n\nWe use only quality materials and modern sewing technologies, which allows us to create products that meet the highest standards.",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
        });
        results.about = "created";
      } else {
        results.about = "exists";
      }

      // Initialize site settings if empty
      const existingSettings = await storage.getSiteSettings();
      if (!existingSettings) {
        await db.insert(siteSettings).values({
          phoneNumber: "+7 (777) 123-45-67",
          whatsappNumber: "+7 (777) 123-45-67",
          telegramUsername: "@batyr_official",
          email: "info@batyr.kz",
          address: "Казахстан, г. Алматы",
          companyName: "Batyr",
        });
        results.settings = "created";
      } else {
        results.settings = "exists";
      }

      res.json({ message: "Content initialized successfully", results });
    } catch (error) {
      console.error("Error initializing content:", error);
      res.status(500).json({ error: "Failed to initialize content" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      await new Promise<void>((resolve, reject) => {
        req.session.save((err) => (err ? reject(err) : resolve()));
      });

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username 
        } 
      });
    } catch (error) {
      console.error("Error during login:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    try {
      await new Promise<void>((resolve, reject) => {
        req.session.destroy((err) => (err ? reject(err) : resolve()));
      });
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Error during logout:", error);
      res.status(500).json({ error: "Logout failed" });
    }
  });

  app.get("/api/auth/check", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.json({ authenticated: false, user: null });
      }

      const user = await storage.getUser(req.session.userId);
      if (!user) {
        req.session.destroy(() => {});
        return res.json({ authenticated: false, user: null });
      }

      res.json({ 
        authenticated: true, 
        user: { 
          id: user.id, 
          username: user.username 
        } 
      });
    } catch (error) {
      console.error("Error checking auth:", error);
      res.status(500).json({ error: "Failed to check authentication" });
    }
  });

  // Public collection routes
  app.get("/api/collections", async (req, res) => {
    try {
      const collections = await storage.getActiveCollections();
      res.json(collections);
    } catch (error) {
      console.error("Error fetching collections:", error);
      res.status(500).json({ error: "Failed to fetch collections" });
    }
  });

  app.get("/api/collections/:id", async (req, res) => {
    try {
      const collection = await storage.getCollection(req.params.id);
      if (!collection) {
        return res.status(404).json({ error: "Collection not found" });
      }
      res.json(collection);
    } catch (error) {
      console.error("Error fetching collection:", error);
      res.status(500).json({ error: "Failed to fetch collection" });
    }
  });

  // Admin collection routes (protected)
  app.get("/api/admin/collections", requireAuth, async (req, res) => {
    try {
      const collections = await storage.getAllCollections();
      res.json(collections);
    } catch (error) {
      console.error("Error fetching collections:", error);
      res.status(500).json({ error: "Failed to fetch collections" });
    }
  });

  app.post("/api/admin/collections", requireAuth, async (req, res) => {
    try {
      const validation = insertCollectionSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const collection = await storage.createCollection(validation.data);
      res.status(201).json(collection);
    } catch (error) {
      console.error("Error creating collection:", error);
      res.status(500).json({ error: "Failed to create collection" });
    }
  });

  app.put("/api/admin/collections/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertCollectionSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const collection = await storage.updateCollection(req.params.id, validation.data);
      if (!collection) {
        return res.status(404).json({ error: "Collection not found" });
      }
      res.json(collection);
    } catch (error) {
      console.error("Error updating collection:", error);
      res.status(500).json({ error: "Failed to update collection" });
    }
  });

  app.patch("/api/admin/collections/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertCollectionSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const collection = await storage.updateCollection(req.params.id, validation.data);
      if (!collection) {
        return res.status(404).json({ error: "Collection not found" });
      }
      res.json(collection);
    } catch (error) {
      console.error("Error updating collection:", error);
      res.status(500).json({ error: "Failed to update collection" });
    }
  });

  app.delete("/api/admin/collections/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteCollection(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Collection not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting collection:", error);
      res.status(500).json({ error: "Failed to delete collection" });
    }
  });

  // Admin stats route
  app.get("/api/admin/stats", requireAuth, async (req, res) => {
    try {
      const collections = await storage.getAllCollections();
      const catalogRequests = await storage.getAllCatalogRequests();
      const contactRequests = await storage.getAllContactRequests();

      res.json({
        collectionsCount: collections.length,
        catalogRequestsCount: catalogRequests.length,
        contactRequestsCount: contactRequests.length,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Catalog request routes
  app.post("/api/catalog-requests", async (req, res) => {
    try {
      const validation = insertCatalogRequestSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const request = await storage.createCatalogRequest(validation.data);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating catalog request:", error);
      res.status(500).json({ error: "Failed to create catalog request" });
    }
  });

  app.get("/api/admin/catalog-requests", requireAuth, async (req, res) => {
    try {
      const requests = await storage.getAllCatalogRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching catalog requests:", error);
      res.status(500).json({ error: "Failed to fetch catalog requests" });
    }
  });

  // Contact request routes
  app.post("/api/contact-requests", async (req, res) => {
    try {
      const validation = insertContactRequestSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const request = await storage.createContactRequest(validation.data);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating contact request:", error);
      res.status(500).json({ error: "Failed to create contact request" });
    }
  });

  app.get("/api/admin/contact-requests", requireAuth, async (req, res) => {
    try {
      const requests = await storage.getAllContactRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching contact requests:", error);
      res.status(500).json({ error: "Failed to fetch contact requests" });
    }
  });

  // Public content endpoints
  app.get("/api/content/hero", async (req, res) => {
    try {
      const hero = await storage.getHeroSection();
      if (!hero) {
        return res.status(404).json({ error: "Hero section not found" });
      }
      res.json(hero);
    } catch (error) {
      console.error("Error fetching hero section:", error);
      res.status(500).json({ error: "Failed to fetch hero section" });
    }
  });

  app.get("/api/content/about", async (req, res) => {
    try {
      const about = await storage.getAboutSection();
      if (!about) {
        return res.status(404).json({ error: "About section not found" });
      }
      res.json(about);
    } catch (error) {
      console.error("Error fetching about section:", error);
      res.status(500).json({ error: "Failed to fetch about section" });
    }
  });

  app.get("/api/content/why-us", async (req, res) => {
    try {
      const items = await storage.getAllWhyUsItems();
      res.json(items);
    } catch (error) {
      console.error("Error fetching why us items:", error);
      res.status(500).json({ error: "Failed to fetch why us items" });
    }
  });

  app.get("/api/content/work-steps", async (req, res) => {
    try {
      const steps = await storage.getAllWorkSteps();
      res.json(steps);
    } catch (error) {
      console.error("Error fetching work steps:", error);
      res.status(500).json({ error: "Failed to fetch work steps" });
    }
  });

  app.get("/api/content/settings", async (req, res) => {
    try {
      const settings = await storage.getSiteSettings();
      if (!settings) {
        return res.status(404).json({ error: "Site settings not found" });
      }
      // Don't expose telegram bot token to public
      const { telegramBotToken, telegramChatId, ...publicSettings } = settings;
      res.json(publicSettings);
    } catch (error) {
      console.error("Error fetching site settings:", error);
      res.status(500).json({ error: "Failed to fetch site settings" });
    }
  });

  // Image upload endpoints
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/admin/upload-url", requireAuth, async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const { uploadURL, publicPath } = await objectStorageService.getUploadURL();
      res.json({ uploadURL, publicPath });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  // Simple image upload endpoint with multer
  const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { 
      fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed'));
      }
    }
  });

  app.post("/api/admin/upload-image", requireAuth, upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const objectStorageService = new ObjectStorageService();
      const paths = objectStorageService.getPublicObjectSearchPaths();
      
      if (paths.length === 0) {
        throw new Error("No public object search paths configured");
      }
      
      const uploadPath = paths[0];
      const fileExt = req.file.originalname.split('.').pop() || 'jpg';
      const objectId = `${randomUUID()}.${fileExt}`;
      const fullPath = `${uploadPath}/uploads/${objectId}`;
      
      // Parse bucket and object name
      const pathParts = fullPath.split("/");
      const bucketName = pathParts[1];
      const objectName = pathParts.slice(2).join("/");
      
      // Upload file to object storage
      const bucket = require('./objectStorage').objectStorageClient.bucket(bucketName);
      const file = bucket.file(objectName);
      
      await file.save(req.file.buffer, {
        metadata: {
          contentType: req.file.mimetype,
        },
      });
      
      // Return public path
      const publicPath = `/public-objects/uploads/${objectId}`;
      res.json({ publicPath });
    } catch (error) {
      console.error("Error uploading image:", error);
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  // Admin content management endpoints
  app.patch("/api/admin/content/hero/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertHeroSectionSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const hero = await storage.updateHeroSection(req.params.id, validation.data);
      if (!hero) {
        return res.status(404).json({ error: "Hero section not found" });
      }
      res.json(hero);
    } catch (error) {
      console.error("Error updating hero section:", error);
      res.status(500).json({ error: "Failed to update hero section" });
    }
  });

  app.patch("/api/admin/content/about/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertAboutSectionSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const about = await storage.updateAboutSection(req.params.id, validation.data);
      if (!about) {
        return res.status(404).json({ error: "About section not found" });
      }
      res.json(about);
    } catch (error) {
      console.error("Error updating about section:", error);
      res.status(500).json({ error: "Failed to update about section" });
    }
  });

  // Why Us items admin endpoints
  app.post("/api/admin/content/why-us", requireAuth, async (req, res) => {
    try {
      const validation = insertWhyUsItemSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const item = await storage.createWhyUsItem(validation.data);
      res.status(201).json(item);
    } catch (error) {
      console.error("Error creating why us item:", error);
      res.status(500).json({ error: "Failed to create why us item" });
    }
  });

  app.patch("/api/admin/content/why-us/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertWhyUsItemSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const item = await storage.updateWhyUsItem(req.params.id, validation.data);
      if (!item) {
        return res.status(404).json({ error: "Why us item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error updating why us item:", error);
      res.status(500).json({ error: "Failed to update why us item" });
    }
  });

  app.delete("/api/admin/content/why-us/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteWhyUsItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Why us item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting why us item:", error);
      res.status(500).json({ error: "Failed to delete why us item" });
    }
  });

  // Work steps admin endpoints
  app.post("/api/admin/content/work-steps", requireAuth, async (req, res) => {
    try {
      const validation = insertWorkStepSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const step = await storage.createWorkStep(validation.data);
      res.status(201).json(step);
    } catch (error) {
      console.error("Error creating work step:", error);
      res.status(500).json({ error: "Failed to create work step" });
    }
  });

  app.patch("/api/admin/content/work-steps/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertWorkStepSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const step = await storage.updateWorkStep(req.params.id, validation.data);
      if (!step) {
        return res.status(404).json({ error: "Work step not found" });
      }
      res.json(step);
    } catch (error) {
      console.error("Error updating work step:", error);
      res.status(500).json({ error: "Failed to update work step" });
    }
  });

  app.delete("/api/admin/content/work-steps/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteWorkStep(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Work step not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting work step:", error);
      res.status(500).json({ error: "Failed to delete work step" });
    }
  });

  // Site settings admin endpoints
  app.get("/api/admin/settings", requireAuth, async (req, res) => {
    try {
      const settings = await storage.getSiteSettings();
      if (!settings) {
        return res.status(404).json({ error: "Site settings not found" });
      }
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.patch("/api/admin/settings/:id", requireAuth, async (req, res) => {
    try {
      const validation = insertSiteSettingsSchema.partial().safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).message 
        });
      }

      const settings = await storage.updateSiteSettings(req.params.id, validation.data);
      if (!settings) {
        return res.status(404).json({ error: "Settings not found" });
      }
      res.json(settings);
    } catch (error) {
      console.error("Error updating settings:", error);
      res.status(500).json({ error: "Failed to update settings" });
    }
  });

  // Admin password update endpoint
  app.post("/api/admin/change-password", requireAuth, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Current and new passwords are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ error: "New password must be at least 6 characters" });
      }

      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const validPassword = await bcrypt.compare(currentPassword, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Current password is incorrect" });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await storage.updateUserPassword(user.id, hashedPassword);

      res.json({ message: "Password updated successfully" });
    } catch (error) {
      console.error("Error changing password:", error);
      res.status(500).json({ error: "Failed to change password" });
    }
  });

  // Site content endpoints (unified CMS)
  app.get("/api/site-content", async (req, res) => {
    try {
      let content = await storage.getAllSiteContent();
      
      // Initialize default content if empty
      if (content.length === 0) {
        const defaultContent = [
          { 
            key: 'hero.title', 
            contentRu: 'Элегантные блузки от Batyr', 
            contentEn: 'Elegant Blouses by Batyr',
            textColor: '#ffffff',
            fontFamily: 'inherit',
            backgroundType: 'color',
            backgroundColor: '#7C3AED',
            backgroundOpacity: '100',
            backgroundBlur: '0'
          },
          { 
            key: 'hero.subtitle', 
            contentRu: 'От идеи до готового изделия — проверенный процесс создания премиальной одежды', 
            contentEn: 'From idea to finished product — a proven process of creating premium clothing',
            textColor: '#ffffff',
            fontFamily: 'inherit'
          },
        ];
        
        for (const item of defaultContent) {
          await storage.createSiteContent(item as any);
        }
        
        content = await storage.getAllSiteContent();
      }
      
      res.json(content);
    } catch (error) {
      console.error("Error fetching site content:", error);
      res.status(500).json({ error: "Failed to fetch site content" });
    }
  });

  app.post("/api/admin/site-content", requireAuth, async (req, res) => {
    try {
      const { key, ...contentData } = req.body;
      const content = await storage.upsertSiteContent(key, contentData);
      res.json(content);
    } catch (error) {
      console.error("Error upserting site content:", error);
      res.status(500).json({ error: "Failed to update site content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
