import { z } from 'zod';
export const CategoryFindFirstResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  subCategory: z.array(z.unknown()),
  createdAt: z.date(),
  updatedAt: z.date(),
  report: z.array(z.unknown())
}));