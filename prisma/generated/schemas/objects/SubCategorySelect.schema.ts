import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryArgsObjectSchema } from './CategoryArgs.schema';
import { ReportFindManySchema } from '../findManyReport.schema';
import { SubCategoryCountOutputTypeArgsObjectSchema } from './SubCategoryCountOutputTypeArgs.schema'

const makeSchema = () => z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  slug: z.boolean().optional(),
  category: z.union([z.boolean(), z.lazy(() => CategoryArgsObjectSchema)]).optional(),
  categoryId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  report: z.union([z.boolean(), z.lazy(() => ReportFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => SubCategoryCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const SubCategorySelectObjectSchema: z.ZodType<Prisma.SubCategorySelect> = makeSchema() as unknown as z.ZodType<Prisma.SubCategorySelect>;
export const SubCategorySelectObjectZodSchema = makeSchema();
