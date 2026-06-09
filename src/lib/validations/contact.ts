import { z } from "zod";

export const contactMessageSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email must be at most 255 characters")
    .trim()
    .toLowerCase(),
  subject: z
    .string()
    .max(200, "Subject must be at most 200 characters")
    .trim()
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be at most 5000 characters")
    .trim(),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255)
    .trim()
    .toLowerCase(),
  phone: z
    .string()
    .max(30, "Phone must be at most 30 characters")
    .trim()
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .max(150, "Company must be at most 150 characters")
    .trim()
    .optional()
    .or(z.literal("")),
  serviceInterest: z
    .string()
    .max(150)
    .trim()
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .max(5000, "Message must be at most 5000 characters")
    .trim()
    .optional()
    .or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const ticketSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title must be at most 200 characters")
    .trim(),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description must be at most 5000 characters")
    .trim(),
  submitterName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .trim(),
  submitterEmail: z
    .string()
    .email("Please enter a valid email address")
    .max(255)
    .trim()
    .toLowerCase(),
  submitterPhone: z
    .string()
    .max(30)
    .trim()
    .optional()
    .or(z.literal("")),
  departmentId: z.string().min(1, "Please choose a department"),
});

export type TicketInput = z.infer<typeof ticketSchema>;
