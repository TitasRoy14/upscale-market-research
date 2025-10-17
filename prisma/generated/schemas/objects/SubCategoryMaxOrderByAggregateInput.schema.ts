import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  categoryId: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional()
}).strict();
export const SubCategoryMaxOrderByAggregateInputObjectSchema: z.ZodType<Prisma.SubCategoryMaxOrderByAggregateInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryMaxOrderByAggregateInput>;
export const SubCategoryMaxOrderByAggregateInputObjectZodSchema = makeSchema();
