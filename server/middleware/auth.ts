import type { Request, Response, NextFunction } from "express";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  // This middleware just passes through, useful for routes that optionally use auth
  next();
}
