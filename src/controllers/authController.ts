import { Request,Response } from "express";
import User from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { username, password, role } = req.body;

    const userExists = await User.findOne({ username });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashed,
      role
    });

    await newUser.save();

    res.status(201).json({ message: "Registration successful" , newUser});
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


export const loginUser = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid username" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });
    
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "2d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      username: user.username,
      role: user.role
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};