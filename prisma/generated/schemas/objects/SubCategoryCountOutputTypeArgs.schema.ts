import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCountOutputTypeSelectObjectSchema } from './SubCategoryCountOutputTypeSelect.schema'

const makeSchema = () => z.object({
  select: z.lazy(() => SubCategoryCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const SubCategoryCountOutputTypeArgsObjectSchema = makeSchema();
export const SubCategoryCountOutputTypeArgsObjectZodSchema = makeSchema();
