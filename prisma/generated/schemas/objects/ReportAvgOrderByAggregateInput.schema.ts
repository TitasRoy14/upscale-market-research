import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional()
}).strict();
export const ReportAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.ReportAvgOrderByAggregateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportAvgOrderByAggregateInput>;
export const ReportAvgOrderByAggregateInputObjectZodSchema = makeSchema();
