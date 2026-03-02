import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

// ===============================
// REGISTER
// ===============================
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    res.status(201).json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// LOGIN
// ===============================
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    const { password: _, ...safeUser } = user;

    res.json({ token, user: safeUser });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// ADMIN VERIFY ORGANIZER
// ===============================
export const verifyOrganizer = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = Number(req.params.id);

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.role !== "ORGANIZER") {
      return res.status(404).json({ message: "Organizer not found" });
    }

    // OPTIONAL: if you later add verified field to User
    // await prisma.user.update({
    //   where: { id: userId },
    //   data: { verified: true },
    // });

    res.json({ message: "Organizer verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to verify organizer" });
  }
};
