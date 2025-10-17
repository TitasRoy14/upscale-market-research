import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryArgsObjectSchema } from './CategoryArgs.schema';
import { SubCategoryArgsObjectSchema } from './SubCategoryArgs.schema'

const makeSchema = () => z.object({
  category: z.union([z.boolean(), z.lazy(() => CategoryArgsObjectSchema)]).optional(),
  subCategory: z.union([z.boolean(), z.lazy(() => SubCategoryArgsObjectSchema)]).optional()
}).strict();
export const ReportIncludeObjectSchema: z.ZodType<Prisma.ReportInclude> = makeSchema() as unknown as z.ZodType<Prisma.ReportInclude>;
export const ReportIncludeObjectZodSchema = makeSchema();
