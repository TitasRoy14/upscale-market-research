import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategorySelectObjectSchema } from './SubCategorySelect.schema';
import { SubCategoryIncludeObjectSchema } from './SubCategoryInclude.schema'

const makeSchema = () => z.object({
  select: z.lazy(() => SubCategorySelectObjectSchema).optional(),
  include: z.lazy(() => SubCategoryIncludeObjectSchema).optional()
}).strict();
export const SubCategoryArgsObjectSchema = makeSchema();
export const SubCategoryArgsObjectZodSchema = makeSchema();
