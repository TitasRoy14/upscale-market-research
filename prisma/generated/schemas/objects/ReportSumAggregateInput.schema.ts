import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.literal(true).optional()
}).strict();
export const ReportSumAggregateInputObjectSchema: z.ZodType<Prisma.ReportSumAggregateInputType> = makeSchema() as unknown as z.ZodType<Prisma.ReportSumAggregateInputType>;
export const ReportSumAggregateInputObjectZodSchema = makeSchema();
