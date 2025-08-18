import {signupModel}  from "@dev-buddyschemas/dev-buddyschemas";
import bcrypt from "bcryptjs";

class AuthRepository {
  async createUser(data: { name: string; email: string; password: string }) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = new signupModel({ ...data, password: hashedPassword });
    return user.save();
  }

  async findByEmail(email: string) {
    return signupModel.findOne({ email });
  }

  async updatePassword(email: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return signupModel.updateOne({ email }, { password: hashedPassword });
  }
}

export default new AuthRepository();
