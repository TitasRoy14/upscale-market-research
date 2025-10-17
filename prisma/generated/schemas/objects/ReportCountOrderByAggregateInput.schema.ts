import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  reportId: SortOrderSchema.optional(),
  title: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  content: SortOrderSchema.optional(),
  categorySlug: SortOrderSchema.optional(),
  subCategorySlug: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional()
}).strict();
export const ReportCountOrderByAggregateInputObjectSchema: z.ZodType<Prisma.ReportCountOrderByAggregateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCountOrderByAggregateInput>;
export const ReportCountOrderByAggregateInputObjectZodSchema = makeSchema();
