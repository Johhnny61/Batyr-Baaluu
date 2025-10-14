import express, { type Request, Response, NextFunction } from "express";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { registerRoutes } from "../server/routes";

const app = express();

// Trust Vercel proxy
app.set('trust proxy', 1);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session configuration for Vercel
const PgSession = connectPgSimple(session);
app.use(
  session({
    store: new PgSession({
      conString: process.env.DATABASE_URL,
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET || "batyr-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      httpOnly: true,
      secure: true, // Always true for Vercel (HTTPS)
      sameSite: "lax",
    },
  })
);

// Extend express session type
declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

// Initialize routes
let isInitialized = false;
async function initializeApp() {
  if (!isInitialized) {
    await registerRoutes(app);
    
    // Error handler
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
    });
    
    isInitialized = true;
  }
  return app;
}

// Export for Vercel serverless
export default async (req: Request, res: Response) => {
  const app = await initializeApp();
  return app(req, res);
};
