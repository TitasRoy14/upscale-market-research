import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SubCategoryCountOrderByAggregateInputObjectSchema } from './SubCategoryCountOrderByAggregateInput.schema';
import { SubCategoryMaxOrderByAggregateInputObjectSchema } from './SubCategoryMaxOrderByAggregateInput.schema';
import { SubCategoryMinOrderByAggregateInputObjectSchema } from './SubCategoryMinOrderByAggregateInput.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  categoryId: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  _count: z.lazy(() => SubCategoryCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => SubCategoryMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => SubCategoryMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const SubCategoryOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.SubCategoryOrderByWithAggregationInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryOrderByWithAggregationInput>;
export const SubCategoryOrderByWithAggregationInputObjectZodSchema = makeSchema();
