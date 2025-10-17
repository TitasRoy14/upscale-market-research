import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional()
}).strict();
export const ReportSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.ReportSumOrderByAggregateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportSumOrderByAggregateInput>;
export const ReportSumOrderByAggregateInputObjectZodSchema = makeSchema();
