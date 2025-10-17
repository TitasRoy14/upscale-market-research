import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { CategoryOrderByWithRelationInputObjectSchema } from './CategoryOrderByWithRelationInput.schema';
import { ReportOrderByRelationAggregateInputObjectSchema } from './ReportOrderByRelationAggregateInput.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  categoryId: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  category: z.lazy(() => CategoryOrderByWithRelationInputObjectSchema).optional(),
  report: z.lazy(() => ReportOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
export const SubCategoryOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.SubCategoryOrderByWithRelationInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryOrderByWithRelationInput>;
export const SubCategoryOrderByWithRelationInputObjectZodSchema = makeSchema();
