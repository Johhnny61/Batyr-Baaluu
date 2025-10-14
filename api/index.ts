// Vercel serverless function entry point
import { createApp } from '../server/index.js';

let app: any = null;

export default async function handler(req: any, res: any) {
  // Initialize app once and reuse
  if (!app) {
    app = await createApp();
  }
  
  return app(req, res);
}
