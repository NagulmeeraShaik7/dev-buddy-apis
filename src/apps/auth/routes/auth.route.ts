import { Router } from "express";
import AuthController from "../controllers/auth.controller.js";
import AuthMiddleware from "../../../middlewares/auth.middleware.js";

const router = Router();

router.post("/signup", AuthController.signup);
router.post("/login", AuthController.login);
router.post("/forgot-password", AuthController.forgotPassword);
router.post("/reset-password", AuthController.resetPassword);

router.get("/protected", AuthMiddleware.verifyToken, (req, res) => {
  res.json({ message: "Protected route accessed", user: (req as any).user });
});

export default router;
