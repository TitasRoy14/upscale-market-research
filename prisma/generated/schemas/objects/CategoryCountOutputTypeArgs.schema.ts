import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCountOutputTypeSelectObjectSchema } from './CategoryCountOutputTypeSelect.schema'

const makeSchema = () => z.object({
  select: z.lazy(() => CategoryCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const CategoryCountOutputTypeArgsObjectSchema = makeSchema();
export const CategoryCountOutputTypeArgsObjectZodSchema = makeSchema();
