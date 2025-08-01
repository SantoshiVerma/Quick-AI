import express from "express";
import { neon } from "@neondatabase/serverless";
import multer from "multer";
import { clerkClient } from "@clerk/express";

import {
  generateArticle,
  generateBlogTitle,
  generateImage,
  removeImageBackground,
  removeImageObject,
  resumeReview,
} from "../controllers/aicontroller.js";

// 🔗 SQL connection (Neon database)
export const sql = neon(process.env.DATABASE_URL);

// 📦 Multer config for file uploads (no local disk storage needed)
const storage = multer.diskStorage({});
export const upload = multer({ storage });

// 🔐 Clerk + usage limit middleware
const auth = async (req, res, next) => {
  try {
    const { userId, has } = await req.auth();
    const hasPremiumPlan = await has({ plan: "premium" });

    const user = await clerkClient.users.getUser(userId);

    // If free user and has usage left
    if (!hasPremiumPlan && user.privateMetadata?.free_usage > 0) {
      req.free_usage = user.privateMetadata.free_usage;
    } else {
      // If premium or no usage left, set to 0
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: 0,
        },
      });
      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

// 🔀 Define router
const aiRouter = express.Router();

// ✍️ Routes
aiRouter.post("/generate-article", auth, generateArticle);
aiRouter.post("/generate-blog-title", auth, generateBlogTitle);
aiRouter.post("/generate-image", auth, generateImage);

aiRouter.post(
  "/remove-image-background",
  upload.single("image"),
  auth,
  removeImageBackground
);

aiRouter.post(
  "/remove-image-object",
  upload.single("image"),
  auth,
  removeImageObject
);

aiRouter.post(
  "/resume-review",
  upload.single("resume"),
  auth,
  resumeReview
);

// ✅ Default export for Express
export default aiRouter;
