import { z } from 'zod';
export const ReportGroupByResultSchema = z.array(z.object({
  id: z.number().int(),
  reportId: z.string(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  categorySlug: z.string(),
  subCategorySlug: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  _count: z.object({
    id: z.number(),
    reportId: z.number(),
    title: z.number(),
    slug: z.number(),
    content: z.number(),
    categorySlug: z.number(),
    subCategorySlug: z.number(),
    category: z.number(),
    subCategory: z.number(),
    createdAt: z.number(),
    updatedAt: z.number()
  }).optional(),
  _sum: z.object({
    id: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    id: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.number().int().nullable(),
    reportId: z.string().nullable(),
    title: z.string().nullable(),
    slug: z.string().nullable(),
    content: z.string().nullable(),
    categorySlug: z.string().nullable(),
    subCategorySlug: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.number().int().nullable(),
    reportId: z.string().nullable(),
    title: z.string().nullable(),
    slug: z.string().nullable(),
    content: z.string().nullable(),
    categorySlug: z.string().nullable(),
    subCategorySlug: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable()
  }).nullable().optional()
}));