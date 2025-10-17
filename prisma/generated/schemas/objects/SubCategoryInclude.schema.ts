import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryArgsObjectSchema } from './CategoryArgs.schema';
import { ReportFindManySchema } from '../findManyReport.schema';
import { SubCategoryCountOutputTypeArgsObjectSchema } from './SubCategoryCountOutputTypeArgs.schema'

const makeSchema = () => z.object({
  category: z.union([z.boolean(), z.lazy(() => CategoryArgsObjectSchema)]).optional(),
  report: z.union([z.boolean(), z.lazy(() => ReportFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => SubCategoryCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const SubCategoryIncludeObjectSchema: z.ZodType<Prisma.SubCategoryInclude> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryInclude>;
export const SubCategoryIncludeObjectZodSchema = makeSchema();
