import AuthRepository from "../repositories/auth.repository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import sendEmail from "../../../infrastructures/send-email.js";

class AuthUsecase {
  async signup(name: string, email: string, password: string) {
    const existingUser = await AuthRepository.findByEmail(email);
    if (existingUser) throw new Error("Email already registered");
    return AuthRepository.createUser({ name, email, password });
  }

  async login(email: string, password: string) {
    const user = await AuthRepository.findByEmail(email);
    if (!user) throw new Error("Invalid email or password");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid email or password");

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET!, { expiresIn: "1h" });
    return { token, user };
  }

  async forgotPassword(email: string) {
    const user = await AuthRepository.findByEmail(email);
    if (!user) throw new Error("User not found");

    const token = jwt.sign({ email }, process.env.JWT_SECRET!, { expiresIn: "15m" });
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;

    await sendEmail(email, "Password Reset", `Click here to reset your password: ${resetLink}`);
    return { message: "Password reset email sent" };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { email: string };
      return AuthRepository.updatePassword(decoded.email, newPassword);
    } catch (err) {
      throw new Error("Invalid or expired token");
    }
  }
}

export default new AuthUsecase();
