import { Router } from "express";
import {
  signup,
  login,
  upload,
  uploadProfilePic,
  refreshToken,   // ✅ import refresh controller
} from "../controllers/authControllers";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);

// 🔄 Refresh access token
router.post("/refresh", refreshToken);

router.post(
  "/upload-profile",
  authMiddleware,
  upload.single("profile"),
  uploadProfilePic
);

export default router;

