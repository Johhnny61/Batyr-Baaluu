import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcryptjs";
import { storage } from "./storage";
import { requireAuth } from "./middleware/auth";
import { 
  insertCollectionSchema, 
  insertCatalogRequestSchema, 
  insertContactRequestSchema 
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

  const httpServer = createServer(app);
  return httpServer;
}
