// Server-side authentication utilities (bcrypt, JWT)
// This file should only be imported in API routes and server-side code

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Password hashing utilities
export const passwordUtils = {
  // Hash password with bcrypt
  hashPassword: async (password: string): Promise<string> => {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  },

  // Verify password against hash
  verifyPassword: async (password: string, hash: string): Promise<boolean> => {
    try {
      return await bcrypt.compare(password, hash);
    } catch (error) {
      console.error("Password verification error:", error);
      return false;
    }
  },
};

// JWT utilities
export const jwtUtils = {
  // Generate JWT token
  generateToken: (payload: Record<string, any>, expiresIn: string | number = '2h'): string => {
    const secret = process.env.JWT_SECRET || 'fallback-secret-key';
    return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);
  },

  // Verify JWT token
  verifyToken: (token: string): any => {
    try {
      const secret = process.env.JWT_SECRET || 'fallback-secret-key';
      return jwt.verify(token, secret);
    } catch (error) {
      console.error("JWT verification error:", error);
      return null;
    }
  },
};
