import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcryptjs";
import connectDB from "./db.js";
import User from "../models/user.model.js";

const seedSuperUser = async (): Promise<void> => {
  try {
    const superEmail = process.env.SUPER_EMAIL;
    const superUsername = process.env.SUPER_USERNAME;
    const superPassword = process.env.SUPER_PASSWORD;

    if (!superEmail || !superUsername || !superPassword) {
      throw new Error("SUPER_EMAIL, SUPER_USERNAME, and SUPER_PASSWORD must be set");
    }

    await connectDB();
    const existingSuperUser = await User.findOne({
      email: superEmail,
    });

    if (existingSuperUser) {
      console.log("Super user already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(superPassword, 10);

    const newSuperUser = new User({
      username: superUsername,
      email: superEmail,
      password: hashedPassword,
      role: "super",
    });

    await newSuperUser.save();
    console.log("Super user created successfully");
  } catch (error) {
    console.error("Error occurred while seeding super user:", error);
  }
};

void seedSuperUser();