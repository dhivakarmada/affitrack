import { Request, Response } from "express";
import prisma from "../config/db";
import { hashPassword, comparePassword, signToken } from "../utils/auth.utils";
import { z } from "zod";

const RegisterSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["SELLER", "MARKETER"]),
});

const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const data = RegisterSchema.parse(req.body);

            const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
            if (existingUser) {
                return res.status(400).json({ error: "Email already registered" });
            }

            const hashedPassword = await hashPassword(data.password);
            const user = await prisma.user.create({
                data: {
                    ...data,
                    role: data.role.toLowerCase(),
                    password: hashedPassword,
                },
            });

            const token = signToken({ id: user.id, role: user.role, email: user.email });
            res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Registration failed" });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = LoginSchema.parse(req.body);

            const user = await prisma.user.findUnique({ where: { email } });
            if (!user || !(await comparePassword(password, user.password))) {
                return res.status(401).json({ error: "Invalid credentials" });
            }

            const token = signToken({ id: user.id, role: user.role, email: user.email });
            res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
        } catch (error: any) {
            res.status(400).json({ error: error.message || "Login failed" });
        }
    }
}
