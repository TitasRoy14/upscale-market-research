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
  updatedAt: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const ReportCountAggregateInputObjectSchema: z.ZodType<Prisma.ReportCountAggregateInputType> = makeSchema() as unknown as z.ZodType<Prisma.ReportCountAggregateInputType>;
export const ReportCountAggregateInputObjectZodSchema = makeSchema();
