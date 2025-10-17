import { z } from 'zod';
export const SubCategoryDeleteResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  category: z.unknown(),
  categoryId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  report: z.array(z.unknown())
}));