import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(100),
});

export const productSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(140).regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  description: z.string().min(10).max(1200),
  price: z.coerce.number().positive(),
  imageUrl: z.string().url(),
  stock: z.coerce.number().int().min(0),
  categoryId: z.string().min(1),
  isActive: z.coerce.boolean().default(true),
});

export const orderItemSchema = z.object({
  id: z.string().min(1),
  qty: z.coerce.number().int().min(1).max(100),
});

export const orderCreateSchema = z.object({
  address: z.string().min(5).max(200),
  city: z.string().min(2).max(80),
  phone: z.string().min(6).max(30),
  paymentMethod: z.enum(["COD"]).default("COD"),
  items: z.array(orderItemSchema).min(1),
});
