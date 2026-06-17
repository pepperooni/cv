import { z } from 'zod';

// Zod Schemas
export const ContactInfoSchema = z.object({
  name: z.string(),
  title: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string(),
  website: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  twitter: z.string().url().optional(),
});

export const ExperienceSchema = z.object({
  title: z.string(),
  company: z.string(),
  location: z.string().optional(),
  startDate: z.date(),
  endDate: z.date().nullable(),
  description: z.string(),
  technologies: z.array(z.string()),
  highlights: z.array(z.string()),
});

export const EducationSchema = z.object({
  degree: z.string(),
  institution: z.string(),
  location: z.string().optional(),
  startDate: z.date(),
  endDate: z.date().nullable(),
  description: z.string().optional(),
  gpa: z.string().optional(),
  honors: z.array(z.string()).optional(),
});

export const SkillCategorySchema = z.object({
  category: z.string(),
  skills: z.array(z.string()),
});

export const ProjectSchema = z.object({
  name: z.string(),
  description: z.string(),
  technologies: z.array(z.string()),
  url: z.string().url().optional(),
  github: z.string().url().optional(),
  image: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  startDate: z.date().optional(),
  endDate: z.date().nullable().optional(),
});

export const CVDataSchema = z.object({
  contact: ContactInfoSchema,
  summary: z.string(),
  experience: z.array(ExperienceSchema),
  education: z.array(EducationSchema),
  skills: z.array(SkillCategorySchema),
  projects: z.array(ProjectSchema),
});

// TypeScript Types
export type ContactInfo = z.infer<typeof ContactInfoSchema>;

export type Experience = z.infer<typeof ExperienceSchema>;

export type Education = z.infer<typeof EducationSchema>;

export type SkillCategory = z.infer<typeof SkillCategorySchema>;

export type Project = z.infer<typeof ProjectSchema>;

export type CVData = z.infer<typeof CVDataSchema>;

// Validation helper
export function validateCVData(data: unknown): CVData {
  return CVDataSchema.parse(data);
}
