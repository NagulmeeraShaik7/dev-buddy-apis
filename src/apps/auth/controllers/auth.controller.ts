import { Request, Response, NextFunction } from "express";
import AuthUsecase from "../usecases/auth.usecase.js";

class AuthController {
  async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password } = req.body;
      const user = await AuthUsecase.signup(name, email, password);
      res.status(201).json({ message: "Signup successful", user });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await AuthUsecase.login(email, password);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { email } = req.body;
      const result = await AuthUsecase.forgotPassword(email);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { token, newPassword } = req.body;
      const result = await AuthUsecase.resetPassword(token, newPassword);
      res.json({ message: "Password updated successfully", result });
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
