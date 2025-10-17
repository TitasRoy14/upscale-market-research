import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.literal(true).optional(),
  reportId: z.literal(true).optional(),
  title: z.literal(true).optional(),
  slug: z.literal(true).optional(),
  content: z.literal(true).optional(),
  categorySlug: z.literal(true).optional(),
  subCategorySlug: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional()
}).strict();
export const ReportMaxAggregateInputObjectSchema: z.ZodType<Prisma.ReportMaxAggregateInputType> = makeSchema() as unknown as z.ZodType<Prisma.ReportMaxAggregateInputType>;
export const ReportMaxAggregateInputObjectZodSchema = makeSchema();
