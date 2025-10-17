import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { ReportCountOrderByAggregateInputObjectSchema } from './ReportCountOrderByAggregateInput.schema';
import { ReportAvgOrderByAggregateInputObjectSchema } from './ReportAvgOrderByAggregateInput.schema';
import { ReportMaxOrderByAggregateInputObjectSchema } from './ReportMaxOrderByAggregateInput.schema';
import { ReportMinOrderByAggregateInputObjectSchema } from './ReportMinOrderByAggregateInput.schema';
import { ReportSumOrderByAggregateInputObjectSchema } from './ReportSumOrderByAggregateInput.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  reportId: SortOrderSchema.optional(),
  title: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  content: SortOrderSchema.optional(),
  categorySlug: SortOrderSchema.optional(),
  subCategorySlug: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  _count: z.lazy(() => ReportCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => ReportAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => ReportMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => ReportMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => ReportSumOrderByAggregateInputObjectSchema).optional()
}).strict();
export const ReportOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.ReportOrderByWithAggregationInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportOrderByWithAggregationInput>;
export const ReportOrderByWithAggregationInputObjectZodSchema = makeSchema();
