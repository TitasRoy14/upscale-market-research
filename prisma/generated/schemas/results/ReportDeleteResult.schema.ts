import { z } from 'zod';
export const ReportDeleteResultSchema = z.nullable(z.object({
  id: z.number().int(),
  reportId: z.string(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  categorySlug: z.string(),
  subCategorySlug: z.string(),
  category: z.unknown(),
  subCategory: z.unknown(),
  createdAt: z.date(),
  updatedAt: z.date()
}));